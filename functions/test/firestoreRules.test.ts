import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import * as fs from 'fs';
import * as path from 'path';
import { describe, it, before, after, beforeEach, afterEach } from 'node:test';

describe('Firestore Security Rules Hardening Suite', () => {
  let testEnv: RulesTestEnvironment;
  const PROJECT_ID = 'demo-kindred-rules-test';

  before(async () => {
    // Read the project's root firestore.rules
    const rulesPath = path.resolve(__dirname, '../../firestore.rules');
    const rules = fs.readFileSync(rulesPath, 'utf8');

    testEnv = await initializeTestEnvironment({
      projectId: PROJECT_ID,
      firestore: {
        rules,
        host: '127.0.0.1',
        port: 8080,
      },
    });
  });

  after(async () => {
    if (testEnv) {
      await testEnv.cleanup();
    }
  });

  afterEach(async () => {
    if (testEnv) {
      await testEnv.clearFirestore();
    }
  });

  // =========================================================================
  // 1. User Creation Security
  // =========================================================================
  describe('User Document Creation (/users/{uid})', () => {
    it('allows a user to initialize their own profile with zero wallet and unverified status', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const userRef = alice.firestore().collection('users').doc('alice');

      await assertSucceeds(
        userRef.set({
          uid: 'alice',
          displayName: 'Alice Green',
          email: 'alice@example.com',
          wallet: {
            balanceCents: 0,
            totalEarnedCents: 0,
          },
          corporate: {
            isVerified: false,
          },
          sdg: {
            esg: {
              total: 0,
            },
          },
        }),
      );
    });

    it('denies unauthenticated visitors from creating a user profile', async () => {
      const unauthed = testEnv.unauthenticatedContext();
      const userRef = unauthed.firestore().collection('users').doc('alice');

      await assertFails(
        userRef.set({
          displayName: 'Hacker',
        }),
      );
    });

    it('denies Alice from creating a profile under Bob ID', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const userRef = alice.firestore().collection('users').doc('bob');

      await assertFails(
        userRef.set({
          displayName: 'Bob Impersonator',
        }),
      );
    });

    it('TAMPER BLOCKED: denies Alice from initializing non-zero wallet balanceCents', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const userRef = alice.firestore().collection('users').doc('alice');

      await assertFails(
        userRef.set({
          uid: 'alice',
          displayName: 'Alice',
          wallet: {
            balanceCents: 100000, // Attempt to inject $1,000
            totalEarnedCents: 0,
          },
        }),
      );
    });

    it('TAMPER BLOCKED: denies Alice from initializing corporate.isVerified == true', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const userRef = alice.firestore().collection('users').doc('alice');

      await assertFails(
        userRef.set({
          uid: 'alice',
          displayName: 'Alice',
          corporate: {
            isVerified: true, // Attempt to bypass employer verification
            linkedCompany: 'Google',
          },
        }),
      );
    });

    it('TAMPER BLOCKED: denies Alice from initializing non-zero ESG total score', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const userRef = alice.firestore().collection('users').doc('alice');

      await assertFails(
        userRef.set({
          uid: 'alice',
          displayName: 'Alice',
          sdg: {
            esg: {
              total: 9999, // Attempt to forge ESG score
            },
          },
        }),
      );
    });
  });

  // =========================================================================
  // 2. User Update Security
  // =========================================================================
  describe('User Document Updates (/users/{uid})', () => {
    beforeEach(async () => {
      // Seed Alice's existing profile using admin security context
      await testEnv.withSecurityRulesDisabled(async context => {
        await context
          .firestore()
          .collection('users')
          .doc('alice')
          .set({
            uid: 'alice',
            displayName: 'Alice Original',
            bio: 'Eco Enthusiast',
            wallet: {
              balanceCents: 500,
              totalEarnedCents: 1000,
            },
            corporate: {
              isVerified: false,
              linkedCompany: 'Acme Corp',
            },
            sdg: {
              esg: {
                total: 250,
              },
            },
          });
      });
    });

    it('allows Alice to update non-financial fields like bio and displayName', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const userRef = alice.firestore().collection('users').doc('alice');

      await assertSucceeds(
        userRef.update({
          displayName: 'Alice Updated',
          bio: 'Updated bio statement',
        }),
      );
    });

    it('denies Bob from updating Alice profile', async () => {
      const bob = testEnv.authenticatedContext('bob');
      const userRef = bob.firestore().collection('users').doc('alice');

      await assertFails(
        userRef.update({
          displayName: 'Hacked by Bob',
        }),
      );
    });

    it('TAMPER BLOCKED: denies client update to wallet field', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const userRef = alice.firestore().collection('users').doc('alice');

      await assertFails(
        userRef.update({
          'wallet.balanceCents': 999999,
        }),
      );
    });

    it('TAMPER BLOCKED: denies client update to corporate field', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const userRef = alice.firestore().collection('users').doc('alice');

      await assertFails(
        userRef.update({
          'corporate.isVerified': true,
        }),
      );
    });

    it('TAMPER BLOCKED: denies client update to sdg field', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const userRef = alice.firestore().collection('users').doc('alice');

      await assertFails(
        userRef.update({
          'sdg.esg.total': 50000,
        }),
      );
    });

    it('denies client from deleting their user document', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const userRef = alice.firestore().collection('users').doc('alice');

      await assertFails(userRef.delete());
    });
  });

  // =========================================================================
  // 3. Transactions Subcollection (/users/{uid}/transactions/{txId})
  // =========================================================================
  describe('Transactions Subcollection (Financial Integrity)', () => {
    it('TAMPER BLOCKED: strictly denies clients from creating transactions directly', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const txRef = alice
        .firestore()
        .collection('users')
        .doc('alice')
        .collection('transactions')
        .doc('fake_tx');

      await assertFails(
        txRef.set({
          amountCents: 10000,
          type: 'EARN',
          description: 'Forged Reward',
          createdAt: Date.now(),
        }),
      );
    });

    it('allows Alice to read her own transaction records created by server', async () => {
      // Seed a server-created transaction
      await testEnv.withSecurityRulesDisabled(async context => {
        await context
          .firestore()
          .collection('users')
          .doc('alice')
          .collection('transactions')
          .doc('tx_123')
          .set({
            amountCents: 200,
            type: 'EARN',
            description: 'Ad Reward',
          });
      });

      const alice = testEnv.authenticatedContext('alice');
      const txRef = alice
        .firestore()
        .collection('users')
        .doc('alice')
        .collection('transactions')
        .doc('tx_123');

      await assertSucceeds(txRef.get());
    });

    it('denies Bob from reading Alice transactions', async () => {
      await testEnv.withSecurityRulesDisabled(async context => {
        await context
          .firestore()
          .collection('users')
          .doc('alice')
          .collection('transactions')
          .doc('tx_123')
          .set({
            amountCents: 200,
            type: 'EARN',
          });
      });

      const bob = testEnv.authenticatedContext('bob');
      const txRef = bob
        .firestore()
        .collection('users')
        .doc('alice')
        .collection('transactions')
        .doc('tx_123');

      await assertFails(txRef.get());
    });
  });

  // =========================================================================
  // 4. Activity History Subcollection (/users/{uid}/history/{historyId})
  // =========================================================================
  describe('Activity History Logging', () => {
    it('allows Alice to log a valid activity event within bounded points', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const histRef = alice
        .firestore()
        .collection('users')
        .doc('alice')
        .collection('history')
        .doc('act_1');

      await assertSucceeds(
        histRef.set({
          title: 'Walked to Work',
          type: 'TRANSPORT',
          points: 50,
          description: 'Saved 1.2kg CO2',
        }),
      );
    });

    it('DOS/EXPLOIT BLOCKED: denies activity log with exorbitant points (>10000)', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const histRef = alice
        .firestore()
        .collection('users')
        .doc('alice')
        .collection('history')
        .doc('act_exploit');

      await assertFails(
        histRef.set({
          title: 'Fake Huge Activity',
          type: 'TRANSPORT',
          points: 500000, // Exceeds rule bound (10000)
        }),
      );
    });

    it('denies client from updating or deleting past activity logs', async () => {
      await testEnv.withSecurityRulesDisabled(async context => {
        await context
          .firestore()
          .collection('users')
          .doc('alice')
          .collection('history')
          .doc('act_1')
          .set({
            title: 'Seeded Activity',
            points: 10,
          });
      });

      const alice = testEnv.authenticatedContext('alice');
      const histRef = alice
        .firestore()
        .collection('users')
        .doc('alice')
        .collection('history')
        .doc('act_1');

      await assertFails(histRef.update({ points: 20 }));
      await assertFails(histRef.delete());
    });
  });

  // =========================================================================
  // 5. Server-Only & System Collections
  // =========================================================================
  describe('Protected & Server-Only Collections', () => {
    it('strictly denies client read and write to internal _rateLimits', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const rateLimitRef = alice
        .firestore()
        .collection('users')
        .doc('alice')
        .collection('_rateLimits')
        .doc('payoutToUPI');

      await assertFails(rateLimitRef.get());
      await assertFails(rateLimitRef.set({ count: 0 }));
    });

    it('strictly denies client read and write to email verifications collection', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const verifRef = alice.firestore().collection('verifications').doc('alice');

      await assertFails(verifRef.get());
      await assertFails(verifRef.set({ code: '123456' }));
    });

    it('allows authenticated users to read corporate leaderboard but denies writes', async () => {
      await testEnv.withSecurityRulesDisabled(async context => {
        await context.firestore().collection('companies').doc('google.com').set({
          name: 'Google LLC',
          totalCO2SavedKg: 15400,
        });
      });

      const alice = testEnv.authenticatedContext('alice');
      const companyRef = alice.firestore().collection('companies').doc('google.com');

      await assertSucceeds(companyRef.get());
      await assertFails(companyRef.update({ totalCO2SavedKg: 999999 }));
    });

    it('denies access to arbitrary unmapped root collections', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const rootRef = alice.firestore().collection('admin_secrets').doc('config');

      await assertFails(rootRef.get());
      await assertFails(rootRef.set({ secret: 'hacked' }));
    });
  });

  // =========================================================================
  // 6. Ethical Cards (/ethicalCards/{username})
  // =========================================================================
  describe('Ethical Cards (/ethicalCards/{username})', () => {
    const validCard = (uid = 'alice', username = 'alex-rivers') => ({
      id: `card-${username}`,
      uid,
      username,
      name: 'Alex Rivers',
      pronouns: 'they/them',
      title: 'Founder & Climate Architect',
      organization: 'Kindred Ecosystem Labs',
      bio: 'Building circular biomaterials and ethical decentralized consumer tech.',
      avatarEmoji: '🌱',
      location: 'San Francisco, CA',
      email: 'alex@kindred.earth',
      phone: '+1 415 890 3421',
      website: `https://kindred.earth/u/${username}`,
      theme: 'midnight-emerald',
      impact: {
        yearsPlantBased: 4.5,
        co2AvoidedKg: 2480,
        animalLivesProtected: 490,
        karmaScore: 1850,
      },
      endorsedSanctuary: {
        id: 'shelter-catskill',
        name: 'Catskill Animal Sanctuary',
        emoji: '🐮',
        location: 'Saugerties, NY, USA',
        tagline: 'Direct sponsorship of pediatric calf milk.',
      },
      links: [
        {
          id: 'link-1',
          title: 'Kindred Launchpad',
          url: 'https://kindred.earth/launchpad',
          icon: 'launchpad',
          category: 'Portfolio',
        },
      ],
      tags: ['Alt-Protein', 'Circular Tech'],
    });

    it('allows public unauthenticated read of published ethical cards', async () => {
      await testEnv.withSecurityRulesDisabled(async context => {
        await context.firestore().collection('ethicalCards').doc('alex-rivers').set(validCard());
      });

      const unauthed = testEnv.unauthenticatedContext();
      await assertSucceeds(
        unauthed.firestore().collection('ethicalCards').doc('alex-rivers').get(),
      );
      await assertSucceeds(unauthed.firestore().collection('ethicalCards').limit(10).get());
    });

    it('allows authenticated owner to create a valid ethical card with valid username slug', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const cardRef = alice.firestore().collection('ethicalCards').doc('alex-rivers');

      await assertSucceeds(cardRef.set(validCard('alice', 'alex-rivers')));
    });

    it('denies unauthenticated visitors from creating an ethical card', async () => {
      const unauthed = testEnv.unauthenticatedContext();
      await assertFails(
        unauthed.firestore().collection('ethicalCards').doc('alex-rivers').set(validCard()),
      );
    });

    it('denies invalid username slugs (too short, leading hyphen, uppercase, underscore)', async () => {
      const alice = testEnv.authenticatedContext('alice');

      await assertFails(
        alice.firestore().collection('ethicalCards').doc('ab').set(validCard('alice', 'ab')),
      );
      await assertFails(
        alice.firestore().collection('ethicalCards').doc('-alex').set(validCard('alice', '-alex')),
      );
      await assertFails(
        alice.firestore().collection('ethicalCards').doc('Alex').set(validCard('alice', 'Alex')),
      );
      await assertFails(
        alice
          .firestore()
          .collection('ethicalCards')
          .doc('alex_r')
          .set(validCard('alice', 'alex_r')),
      );
    });

    it('TAMPER BLOCKED: denies mismatched username field or spoofed uid on create', async () => {
      const alice = testEnv.authenticatedContext('alice');

      await assertFails(
        alice
          .firestore()
          .collection('ethicalCards')
          .doc('alex-rivers')
          .set(validCard('alice', 'different-slug')),
      );

      await assertFails(
        alice
          .firestore()
          .collection('ethicalCards')
          .doc('alex-rivers')
          .set(validCard('bob', 'alex-rivers')),
      );
    });

    it('DOS/SCHEMA BLOCKED: denies oversized strings, oversized lists, or extraneous fields on create', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const cardRef = alice.firestore().collection('ethicalCards').doc('alex-rivers');

      await assertFails(
        cardRef.set({
          ...validCard('alice', 'alex-rivers'),
          bio: 'a'.repeat(601),
        }),
      );

      await assertFails(
        cardRef.set({
          ...validCard('alice', 'alex-rivers'),
          tags: Array.from({ length: 21 }, (_, i) => `tag-${i}`),
        }),
      );

      await assertFails(
        cardRef.set({
          ...validCard('alice', 'alex-rivers'),
          links: Array.from({ length: 21 }, (_, i) => ({ id: `l-${i}`, title: 'Link' })),
        }),
      );

      await assertFails(
        cardRef.set({
          ...validCard('alice', 'alex-rivers'),
          isAdmin: true,
        }),
      );
    });

    it('allows owner to update their own card and blocks another user from overwriting or deleting it', async () => {
      await testEnv.withSecurityRulesDisabled(async context => {
        await context.firestore().collection('ethicalCards').doc('alex-rivers').set(validCard());
      });

      const alice = testEnv.authenticatedContext('alice');
      const bob = testEnv.authenticatedContext('bob');
      const aliceRef = alice.firestore().collection('ethicalCards').doc('alex-rivers');
      const bobRef = bob.firestore().collection('ethicalCards').doc('alex-rivers');

      await assertSucceeds(
        aliceRef.update({
          title: 'Chief Climate Architect',
          bio: 'Updated bio within 600 chars.',
        }),
      );

      // Update Bypass protection: owner cannot inject oversized bio or mutate uid
      await assertFails(aliceRef.update({ bio: 'x'.repeat(601) }));
      await assertFails(aliceRef.update({ uid: 'bob' }));

      // Other user cannot overwrite, update, or delete Alice's claimed username
      await assertFails(bobRef.set(validCard('bob', 'alex-rivers')));
      await assertFails(bobRef.update({ title: 'Hijacked' }));
      await assertFails(bobRef.delete());

      // Owner can delete their own card
      await assertSucceeds(aliceRef.delete());
    });
  });

  // =========================================================================
  // 7. Ethical Rolodex Subcollection (/users/{uid}/rolodex/{contactId})
  // =========================================================================
  describe('Ethical Rolodex Subcollection (/users/{uid}/rolodex/{contactId})', () => {
    const validContact = {
      id: 'card-elena-rostova',
      username: 'elena-rostova',
      name: 'Dr. Elena Rostova',
      pronouns: 'she/her',
      title: 'Lead Mycologist',
      organization: 'MycoStrides Labs',
      email: 'elena@mycostrides.de',
      links: [{ id: 'l1', title: 'Site', url: 'https://mycostrides.de' }],
      tags: ['Mycelium', 'Biomaterials'],
    };

    it('allows owner to create, read, update, and delete rolodex contacts', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const contactRef = alice
        .firestore()
        .collection('users')
        .doc('alice')
        .collection('rolodex')
        .doc('card-elena-rostova');

      await assertSucceeds(contactRef.set(validContact));
      await assertSucceeds(contactRef.get());
      await assertSucceeds(
        alice.firestore().collection('users').doc('alice').collection('rolodex').limit(100).get(),
      );
      await assertSucceeds(contactRef.update({ title: 'Principal Mycologist' }));
      await assertSucceeds(contactRef.delete());
    });

    it('denies another user or unauthenticated user from reading or writing Alice rolodex', async () => {
      await testEnv.withSecurityRulesDisabled(async context => {
        await context
          .firestore()
          .collection('users')
          .doc('alice')
          .collection('rolodex')
          .doc('card-elena-rostova')
          .set(validContact);
      });

      const bob = testEnv.authenticatedContext('bob');
      const unauthed = testEnv.unauthenticatedContext();

      const bobRef = bob
        .firestore()
        .collection('users')
        .doc('alice')
        .collection('rolodex')
        .doc('card-elena-rostova');

      await assertFails(bobRef.get());
      await assertFails(bobRef.set(validContact));
      await assertFails(bobRef.update({ title: 'Tampered' }));
      await assertFails(bobRef.delete());
      await assertFails(
        unauthed
          .firestore()
          .collection('users')
          .doc('alice')
          .collection('rolodex')
          .doc('card-elena-rostova')
          .get(),
      );
    });

    it('DOS/SCHEMA BLOCKED: denies oversized fields or extraneous keys in rolodex', async () => {
      const alice = testEnv.authenticatedContext('alice');
      const contactRef = alice
        .firestore()
        .collection('users')
        .doc('alice')
        .collection('rolodex')
        .doc('card-bad');

      await assertFails(
        contactRef.set({
          ...validContact,
          name: 'n'.repeat(121),
        }),
      );

      await assertFails(
        contactRef.set({
          ...validContact,
          username: 'u'.repeat(61),
        }),
      );

      await assertFails(
        contactRef.set({
          ...validContact,
          tags: Array.from({ length: 21 }, (_, i) => `t-${i}`),
        }),
      );

      await assertFails(
        contactRef.set({
          ...validContact,
          injectedField: 'evil',
        }),
      );
    });
  });

  // =========================================================================
  // 8. Rescue Bills (/rescueBills/{billId}) & Pledges (/rescuePledges/{pledgeId})
  // =========================================================================
  describe('Rescue Bills & Rescue Pledges', () => {
    it('allows public read of rescueBills but strictly denies all client writes', async () => {
      await testEnv.withSecurityRulesDisabled(async context => {
        await context.firestore().collection('rescueBills').doc('bill-barnaby-calf').set({
          animalName: 'Barnaby',
          sanctuaryName: 'Catskill Animal Sanctuary',
          totalBillAmount: 8.5,
          fundedPercent: 20,
        });
      });

      const unauthed = testEnv.unauthenticatedContext();
      const alice = testEnv.authenticatedContext('alice');

      await assertSucceeds(
        unauthed.firestore().collection('rescueBills').doc('bill-barnaby-calf').get(),
      );
      await assertSucceeds(unauthed.firestore().collection('rescueBills').limit(25).get());
      await assertSucceeds(
        alice.firestore().collection('rescueBills').doc('bill-barnaby-calf').get(),
      );

      // Clients cannot forge bills or tamper with fundedPercent
      await assertFails(
        alice.firestore().collection('rescueBills').doc('bill-fake').set({
          animalName: 'Fake',
          totalBillAmount: 100,
        }),
      );
      await assertFails(
        alice.firestore().collection('rescueBills').doc('bill-barnaby-calf').update({
          fundedPercent: 100,
        }),
      );
      await assertFails(
        alice.firestore().collection('rescueBills').doc('bill-barnaby-calf').delete(),
      );
    });

    it('allows owner-only read of rescuePledges and strictly denies all client writes', async () => {
      await testEnv.withSecurityRulesDisabled(async context => {
        await context.firestore().collection('rescuePledges').doc('pledge-1').set({
          uid: 'alice',
          billId: 'bill-barnaby-calf',
          amountCents: 850,
          stripePaymentIntentId: 'pi_test_123',
          status: 'succeeded',
        });
      });

      const unauthed = testEnv.unauthenticatedContext();
      const alice = testEnv.authenticatedContext('alice');
      const bob = testEnv.authenticatedContext('bob');

      // Owner can read own pledge (get and owner-scoped query)
      await assertSucceeds(alice.firestore().collection('rescuePledges').doc('pledge-1').get());
      await assertSucceeds(
        alice.firestore().collection('rescuePledges').where('uid', '==', 'alice').get(),
      );

      // Unauthenticated and other users cannot read Alice's pledge
      await assertFails(unauthed.firestore().collection('rescuePledges').doc('pledge-1').get());
      await assertFails(bob.firestore().collection('rescuePledges').doc('pledge-1').get());
      await assertFails(bob.firestore().collection('rescuePledges').limit(10).get());

      // All client writes are strictly denied
      await assertFails(
        alice.firestore().collection('rescuePledges').doc('pledge-forged').set({
          uid: 'alice',
          billId: 'bill-barnaby-calf',
          amountCents: 850,
          status: 'succeeded',
        }),
      );
      await assertFails(
        alice.firestore().collection('rescuePledges').doc('pledge-1').update({
          amountCents: 999999,
        }),
      );
      await assertFails(alice.firestore().collection('rescuePledges').doc('pledge-1').delete());
    });
  });
});

import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { TravelExplorer, type TravelCountry } from '../../components/TravelExplorer';

export const metadata: Metadata = {
  title: 'Global Vegan Travel & Dining Flashcards — Kindred',
  description:
    'Travel the world 100% plant-based without language barriers. Native script dining flashcards, hidden trap alerts, and street food guides across featured destinations.',
};

const COUNTRIES: TravelCountry[] = [
  {
    id: 'japan',
    name: 'Japan',
    flag: '🇯🇵',
    difficulty: 'Challenging',
    trap: 'Fish broth (Dashi) & Bonito flakes',
    tip: 'Look for Shojin Ryori temple spots and Shio Onigiri.',
    language: 'Japanese',
    waiterCard: '私はヴィーガンです。肉、魚、出汁、卵、乳製品を使わない料理をお願いできますか？',
    pronunciation: 'Watashi wa vīgan desu. Niku, sakana, dashi, tamago, nyūseihin o tsukawanai ryōri o onegai dekimasu ka?',
  },
  {
    id: 'thailand',
    name: 'Thailand',
    flag: '🇹🇭',
    difficulty: 'Moderate',
    trap: 'Fish sauce (Nam Pla) & Oyster sauce',
    tip: 'Spot the red-on-yellow "Jay" (เจ) flag for 100% vegan stalls.',
    language: 'Thai',
    waiterCard: 'ฉันทานมังสวิรัติแบบเจ ไม่ใส่น้ำปลา ซอสหอยนางรม ไข่ หรือนมครับ/ค่ะ',
    pronunciation: 'Chan thaan mang-sa-wi-rat baep jay. Mai sai nam pla, sot hoi nang rom, khai rue nom.',
  },
  {
    id: 'italy',
    name: 'Italy',
    flag: '🇮🇹',
    difficulty: 'Easy',
    trap: 'Fresh egg pasta (uova) & lard (strutto)',
    tip: 'Pizza Marinara is ancient, authentic, and naturally 100% vegan.',
    language: 'Italian',
    waiterCard: 'Sono vegano/a. Non mangio carne, pesce, latticini, uova né miele. Grazie!',
    pronunciation: 'Soh-noh veh-gah-noh/nah. Non mahn-joh kahr-neh, peh-sheh, lah-tee-chee-nee, woh-vah nay myeh-leh.',
  },
  {
    id: 'mexico',
    name: 'Mexico',
    flag: '🇲🇽',
    difficulty: 'Moderate',
    trap: 'Pork lard (Manteca) in beans & tamales',
    tip: 'Grilled nopal cactus and avocado tacos with fresh salsa.',
    language: 'Spanish',
    waiterCard: 'Soy vegano/a. Sin carne, queso, crema ni manteca de cerdo, por favor.',
    pronunciation: 'Soy veh-gah-noh/nah. Seen kahr-neh, keh-soh, kreh-mah nee mahn-teh-kah deh sehr-doh.',
  },
  {
    id: 'india',
    name: 'India',
    flag: '🇮🇳',
    difficulty: 'Easy',
    trap: 'Clarified butter (Ghee) & cream (Malai)',
    tip: 'South Indian dosas and idlis are naturally plant fermented.',
    language: 'Hindi',
    waiterCard: 'मैं वीगन हूँ। कृपया बिना घी, मक्खन, दूध, दही और पनीर का खाना बनाइए।',
    pronunciation: 'Main vegan hoon. Kripya bina ghee, makkhan, doodh, dahi aur paneer ka khana banaiye.',
  },
  {
    id: 'france',
    name: 'France',
    flag: '🇫🇷',
    difficulty: 'Moderate',
    trap: 'Butter (Beurre) & duck fat in bistro cooking',
    tip: 'Traditional French baguettes are water, flour, salt & yeast by law.',
    language: 'French',
    waiterCard: 'Je suis végan(e). Sans viande, poisson, beurre, lait, œufs ni miel, s’il vous plaît.',
    pronunciation: 'Zhuh swee vay-gahn. Sahn vyahnd, pwah-sohn, buhr, leh, uh, nee myel.',
  },
];

export default function TravelPage() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <span
          style={{
            background: 'rgba(56, 239, 125, 0.15)',
            color: '#38EF7D',
            fontSize: '12px',
            fontWeight: 800,
            padding: '4px 12px',
            borderRadius: '12px',
            border: '1px solid #38EF7D',
          }}
        >
          6 FEATURED DESTINATIONS · 12 IN MOBILE APP
        </span>
        <h1 style={{ fontSize: '40px', fontWeight: 900, marginTop: '12px', marginBottom: '8px' }}>
          Vegan World Travel
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '16px' }}>
          Travel confidently without language barriers. High-contrast waiter flashcards and local street food guides.
        </p>
      </div>

      <Suspense fallback={null}>
        <TravelExplorer countries={COUNTRIES} />
      </Suspense>
    </div>
  );
}

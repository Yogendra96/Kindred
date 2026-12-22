/* eslint-disable */
import auth from '@react-native-firebase/auth';
import type { NavigationProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { AuthStackParamList } from '../../navigation/types';
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Platform,
  AccessibilityInfo,
  Linking,
  ScrollView,
} from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { Eye, EyeSlash, X } from 'phosphor-react-native';
import { SpaceBackground } from '../../components/common/SpaceBackground';
import { GlassCard } from '../../components/common/GlassCard';
import { useAppStore } from '../../store/useAppStore';

const RegisterScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const confirmRef = useRef<TextInput>(null);
  const navigation = useNavigation<NavigationProp<AuthStackParamList>>();

  const handleRegister = async () => {
    const errors: string[] = [];

    if (!name) errors.push('Full name is required');
    if (!email) errors.push('Email is required');
    if (!password) errors.push('Password is required');
    if (!confirmPassword) errors.push('Password confirmation is required');
    if (password !== confirmPassword) errors.push('Passwords do not match');
    if (!agreedToTerms) {
      errors.push(
        'You must confirm you are at least 13 years old and agree to the Terms of Service & Privacy Policy',
      );
    }

    if (errors.length > 0) {
      setFormErrors(errors);
      AccessibilityInfo.announceForAccessibility(
        `Form has ${errors.length} error${errors.length > 1 ? 's' : ''}: ${errors.join(', ')}`,
      );
      return;
    }

    setFormErrors([]);

    try {
      setLoading(true);
      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      await userCredential.user.updateProfile({ displayName: name });
      useAppStore.getState().updatePreferences({ consentAccepted: true });
      if (navigation.canGoBack()) {
        navigation.goBack();
      }
    } catch (error) {
      console.error('Error during registration:', error);
      const errorMessage =
        error instanceof Error ? error.message : 'An error occurred during registration';
      setFormErrors([errorMessage]);
      AccessibilityInfo.announceForAccessibility(`Registration failed: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SpaceBackground earthPosition='top-right' enableComets={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        {navigation.canGoBack() && (
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.goBack()}
            accessible={true}
            accessibilityLabel='Close'
            accessibilityHint='Dismiss registration screen'
            accessibilityRole='button'
          >
            <X size={18} color='#FFFFFF' weight='bold' />
          </TouchableOpacity>
        )}

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps='handled'
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoContainer}>
            <Image
              source={require('../../../assets/logo.png')}
              style={styles.logo}
              resizeMode='contain'
              accessibilityLabel='Kindred app logo'
              accessibilityRole='image'
            />
            <Text style={styles.title} accessibilityRole='header'>
              Create Account
            </Text>
            <Text style={styles.subtitle}>
              Join Kindred for carbon tracking &amp; sanctuary impact
            </Text>
          </View>

          <GlassCard style={styles.formContainer}>
            {formErrors.length > 0 && (
              <View style={styles.errorContainer} accessibilityLiveRegion='polite'>
                {formErrors.map((error, index) => (
                  <Text key={index} style={styles.errorText} accessibilityRole='text'>
                    {error}
                  </Text>
                ))}
              </View>
            )}

            <TextInput
              style={[styles.input, formErrors.some(e => e.includes('name')) && styles.inputError]}
              placeholder='Full Name'
              placeholderTextColor='rgba(255,255,255,0.42)'
              value={name}
              onChangeText={setName}
              returnKeyType='next'
              onSubmitEditing={() => emailRef.current?.focus()}
              accessibilityLabel='Full name'
              accessibilityHint='Enter your full name for account registration'
            />
            <TextInput
              ref={emailRef}
              style={[styles.input, formErrors.some(e => e.includes('Email')) && styles.inputError]}
              placeholder='Email'
              placeholderTextColor='rgba(255,255,255,0.42)'
              value={email}
              onChangeText={setEmail}
              autoCapitalize='none'
              keyboardType='email-address'
              returnKeyType='next'
              onSubmitEditing={() => passwordRef.current?.focus()}
              accessibilityLabel='Email address'
              accessibilityHint='Enter your email address for account registration'
            />
            <View
              style={[
                styles.passwordRow,
                formErrors.some(e => e.includes('Password')) && styles.inputError,
              ]}
            >
              <TextInput
                ref={passwordRef}
                style={styles.passwordInput}
                placeholder='Password'
                placeholderTextColor='rgba(255,255,255,0.42)'
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                returnKeyType='next'
                onSubmitEditing={() => confirmRef.current?.focus()}
                accessibilityLabel='Password'
                accessibilityHint='Enter a secure password for your account'
              />
              <TouchableOpacity
                onPress={() => setShowPassword(prev => !prev)}
                style={styles.eyeButton}
                accessibilityRole='button'
                accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeSlash size={20} color='rgba(255,255,255,0.65)' />
                ) : (
                  <Eye size={20} color='rgba(255,255,255,0.65)' />
                )}
              </TouchableOpacity>
            </View>
            <TextInput
              ref={confirmRef}
              style={[
                styles.input,
                formErrors.some(e => e.includes('confirmation')) && styles.inputError,
              ]}
              placeholder='Confirm Password'
              placeholderTextColor='rgba(255,255,255,0.42)'
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showPassword}
              returnKeyType='done'
              onSubmitEditing={handleRegister}
              accessibilityLabel='Confirm password'
              accessibilityHint='Re-enter your password to confirm'
            />

            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => setAgreedToTerms(!agreedToTerms)}
              accessible={true}
              accessibilityRole='checkbox'
              accessibilityState={{ checked: agreedToTerms }}
              accessibilityLabel='I confirm I am at least 13 years old and agree to the Terms of Service and Privacy Policy'
            >
              <View style={[styles.checkbox, agreedToTerms && styles.checkboxChecked]}>
                {agreedToTerms && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.checkboxLabel}>
                I confirm I am at least 13 years old and agree to the{' '}
                <Text
                  style={styles.linkText}
                  onPress={() => Linking.openURL('https://kindred.earth/terms')}
                >
                  Terms of Service
                </Text>{' '}
                and{' '}
                <Text
                  style={styles.linkText}
                  onPress={() => Linking.openURL('https://kindred.earth/privacy')}
                >
                  Privacy Policy
                </Text>
                .
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.registerButton}
              onPress={handleRegister}
              disabled={loading}
              accessible={true}
              accessibilityLabel='Register'
              accessibilityHint='Creates a new account'
              accessibilityRole='button'
            >
              <Text style={styles.buttonText}>{loading ? 'Creating Account...' : 'Register'}</Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Login')}
                accessible={true}
                accessibilityLabel='Go to Login'
                accessibilityHint='Navigate to login screen'
                accessibilityRole='button'
              >
                <Text style={styles.footerLink}>Sign in</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
        </ScrollView>
      </KeyboardAvoidingView>
    </SpaceBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 76 : 48,
    paddingBottom: 36,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 22,
  },
  logo: {
    width: 88,
    height: 88,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 13.5,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 6,
    textAlign: 'center',
  },
  formContainer: {
    padding: 20,
    borderRadius: 22,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: 'rgba(8,12,16,0.55)',
    color: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 14,
    fontSize: 15.5,
  },
  passwordRow: {
    height: 50,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: 'rgba(8,12,16,0.55)',
    borderRadius: 12,
    paddingLeft: 15,
    paddingRight: 8,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    color: '#FFFFFF',
    fontSize: 15.5,
  },
  eyeButton: {
    padding: 8,
  },
  inputError: {
    borderColor: '#FF6B6B',
    borderWidth: 1.5,
  },
  errorContainer: {
    marginBottom: 14,
    padding: 12,
    backgroundColor: 'rgba(255,107,107,0.12)',
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#FF6B6B',
  },
  errorText: {
    color: '#FFB4B4',
    fontSize: 13.5,
    marginBottom: 2,
  },
  registerButton: {
    backgroundColor: '#38EF7D',
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#061014',
    fontSize: 16,
    fontWeight: '800',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  footerText: {
    color: 'rgba(255,255,255,0.62)',
  },
  footerLink: {
    color: '#38EF7D',
    fontWeight: '700',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
    marginTop: 4,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#38EF7D',
    marginRight: 10,
    marginTop: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(8,12,16,0.55)',
  },
  checkboxChecked: {
    backgroundColor: '#38EF7D',
  },
  checkmark: {
    color: '#061014',
    fontSize: 13,
    fontWeight: '900',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 12.5,
    color: 'rgba(255,255,255,0.68)',
    lineHeight: 18,
  },
  linkText: {
    color: '#38EF7D',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  closeButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 54 : 20,
    right: 20,
    zIndex: 10,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default RegisterScreen;

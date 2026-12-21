/* eslint-disable */
import type { AuthStackParamList } from '../../navigation/types';
import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import type { NavigationProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { useState, useRef } from 'react';
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Platform,
  AccessibilityInfo,
  Alert,
  ScrollView,
} from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { Eye, EyeSlash, X } from 'phosphor-react-native';
import { SpaceBackground } from '../../components/common/SpaceBackground';
import { GlassCard } from '../../components/common/GlassCard';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const passwordRef = useRef<TextInput>(null);
  const navigation = useNavigation<NavigationProp<AuthStackParamList>>();

  const handleLogin = async () => {
    const errors: string[] = [];

    if (!email) errors.push('Email is required');
    if (!password) errors.push('Password is required');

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
      await auth().signInWithEmailAndPassword(email, password);
      if (navigation.canGoBack()) {
        navigation.goBack();
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      setFormErrors([errorMessage]);
      AccessibilityInfo.announceForAccessibility(`Login failed: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setFormErrors(['Please enter your email address to receive a password reset link.']);
      AccessibilityInfo.announceForAccessibility(
        'Please enter your email address to reset your password',
      );
      return;
    }

    Alert.alert('Reset Password', `Send a password reset email to ${trimmedEmail}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Send Reset Link',
        onPress: async () => {
          try {
            setLoading(true);
            await auth().sendPasswordResetEmail(trimmedEmail);
            setFormErrors([]);
            Alert.alert(
              'Email Sent',
              `A password reset link has been dispatched to ${trimmedEmail}. Please check your inbox and follow the instructions.`,
              [{ text: 'OK' }],
            );
            AccessibilityInfo.announceForAccessibility(
              'Password reset email dispatched successfully',
            );
          } catch (error) {
            const errorMessage =
              error instanceof Error ? error.message : 'Failed to send password reset email';
            setFormErrors([errorMessage]);
            AccessibilityInfo.announceForAccessibility(`Password reset failed: ${errorMessage}`);
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      const signInResponse = await GoogleSignin.signIn();
      if (signInResponse.type !== 'success') {
        throw new Error('Google sign in was cancelled');
      }
      const { idToken } = signInResponse.data;
      if (!idToken) {
        throw new Error('Google sign in failed: no id token returned');
      }
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      await auth().signInWithCredential(googleCredential);
      if (navigation.canGoBack()) {
        navigation.goBack();
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Google sign in failed';
      setFormErrors([errorMessage]);
      AccessibilityInfo.announceForAccessibility(`Google sign in failed: ${errorMessage}`);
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
            accessibilityHint='Dismiss login screen'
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
              Welcome to Kindred
            </Text>
            <Text style={styles.subtitle}>
              Sign in to sync your impact, wallet &amp; sanctuaries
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
              accessibilityHint='Enter your email address to log in'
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
                returnKeyType='done'
                onSubmitEditing={handleLogin}
                accessibilityLabel='Password'
                accessibilityHint='Enter your password to log in'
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

            <TouchableOpacity
              style={styles.forgotPasswordButton}
              onPress={handleForgotPassword}
              disabled={loading}
              accessible={true}
              accessibilityLabel='Forgot Password?'
              accessibilityHint='Send a password reset email'
              accessibilityRole='button'
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              disabled={loading}
              accessible={true}
              accessibilityLabel='Login'
              accessibilityHint='Log in to your account'
              accessibilityRole='button'
            >
              <Text style={styles.primaryButtonText}>{loading ? 'Logging in...' : 'Login'}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.googleButton}
              onPress={handleGoogleSignIn}
              disabled={loading}
              accessible={true}
              accessibilityLabel='Sign in with Google'
              accessibilityHint='Sign in using your Google account'
              accessibilityRole='button'
            >
              <Text style={styles.buttonText}>Sign in with Google</Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Don&apos;t have an account? </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Register')}
                accessible={true}
                accessibilityLabel='Go to Register'
                accessibilityHint='Navigate to registration screen'
                accessibilityRole='button'
              >
                <Text style={styles.footerLink}>Sign up</Text>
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
    marginBottom: 24,
  },
  logo: {
    width: 96,
    height: 96,
  },
  title: {
    fontSize: 26,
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
  loginButton: {
    backgroundColor: '#38EF7D',
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#061014',
    fontSize: 16,
    fontWeight: '800',
  },
  googleButton: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '700',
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
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    marginBottom: 18,
    marginTop: -2,
  },
  forgotPasswordText: {
    color: '#38EF7D',
    fontSize: 13.5,
    fontWeight: '600',
  },
});

export default LoginScreen;

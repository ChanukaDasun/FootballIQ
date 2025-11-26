import { Link, useRouter } from 'expo-router';
import { Formik } from 'formik';
import React from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSelector } from 'react-redux';
import * as Yup from 'yup';
import { getTheme } from '../../src/utils/theme';

const validationSchema = Yup.object().shape({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(4, 'Too short').required('Required'),
});

export default function RegisterScreen() {
  const router = useRouter();
  const isDarkMode = useSelector((s: any) => s.theme.isDarkMode);
  const theme = getTheme(isDarkMode);

  function handleRegister(values: { name: string; email: string; password: string }) {
    Alert.alert('Registered', 'Account created (mock). Please login.');
    router.replace('/(auth)/login');
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Register</Text>
      <Formik initialValues={{ name: '', email: '', password: '' }} validationSchema={validationSchema} onSubmit={handleRegister}>
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <TextInput 
              placeholder="Name" 
              placeholderTextColor={theme.textSecondary}
              style={[styles.input, { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }]} 
              onChangeText={handleChange('name')} 
              onBlur={handleBlur('name')} 
              value={values.name} 
            />
            {touched.name && errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}
            <TextInput 
              placeholder="Email" 
              placeholderTextColor={theme.textSecondary}
              style={[styles.input, { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }]} 
              autoCapitalize="none" 
              onChangeText={handleChange('email')} 
              onBlur={handleBlur('email')} 
              value={values.email} 
            />
            {touched.email && errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}
            <TextInput 
              placeholder="Password" 
              placeholderTextColor={theme.textSecondary}
              style={[styles.input, { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }]} 
              secureTextEntry 
              onChangeText={handleChange('password')} 
              onBlur={handleBlur('password')} 
              value={values.password} 
            />
            {touched.password && errors.password ? <Text style={styles.error}>{errors.password}</Text> : null}
            <Button title="Create account" onPress={() => handleSubmit()} color={isDarkMode ? '#4a9eff' : undefined} />
          </>
        )}
      </Formik>
      <View style={{ height: 12 }} />
      <Link href="/(auth)/login">
        <Text style={[{ color: isDarkMode ? '#4a9eff' : '#007AFF' }]}>Back to login</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 22, marginBottom: 12 },
  input: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 12 },
  error: { color: 'red', marginBottom: 8 },
});

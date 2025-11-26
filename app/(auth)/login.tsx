import { Link, useRouter } from 'expo-router';
import { Formik } from 'formik';
import React from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import { loginSuccess } from '../../src/features/authSlice';
import { getTheme } from '../../src/utils/theme';

// DummyJSON expects username + password
const validationSchema = Yup.object().shape({
  username: Yup.string().required('Required'),
  password: Yup.string().min(4, 'Too short').required('Required'),
});

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const isDarkMode = useSelector((s: any) => s.theme.isDarkMode);
  const theme = getTheme(isDarkMode);

  async function handleSubmit(values: { username: string; password: string }) {
    // Local hardcoded authentication (no external calls)
    const hardUsername = 'chanuka';
    const hardPassword = 'chanuka@#';

    if (values.username === hardUsername && values.password === hardPassword) {
      const token = 'local-token-chanuka';
      const user = { username: hardUsername, name: 'Chanuka', email: '' };
      dispatch(loginSuccess({ user, token } as any));
      router.replace('/(tabs)/home');
    } else {
      Alert.alert('Login failed', 'Invalid username or password');
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Login</Text>
      <Formik
        initialValues={{ username: 'chanuka', password: 'chanuka@#' }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <TextInput
              placeholder="Username"
              placeholderTextColor={theme.textSecondary}
              style={[styles.input, { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }]}
              autoCapitalize="none"
              onChangeText={handleChange('username')}
              onBlur={handleBlur('username')}
              value={values.username}
            />
            {touched.username && errors.username ? <Text style={styles.error}>{errors.username}</Text> : null}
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
            <Button title="Sign in" onPress={() => handleSubmit()} color={isDarkMode ? '#4a9eff' : undefined} />
          </>
        )}
      </Formik>
      <View style={{ height: 12 }} />
      <Link href="/(auth)/register">
        <Text style={[{ color: isDarkMode ? '#4a9eff' : '#007AFF' }]}>Create account</Text>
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


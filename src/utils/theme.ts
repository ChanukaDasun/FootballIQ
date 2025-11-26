// Light theme colors
export const lightTheme = {
  background: '#fff',
  surface: '#f5f5f5',
  text: '#000',
  textSecondary: '#666',
  border: '#eee',
  headerBackground: '#fff',
  tableHeaderBg: '#f0f0f0',
  cardBackground: '#fff',
  cardBorder: '#e0e0e0',
};

// Dark theme colors
export const darkTheme = {
  background: '#1a1a1a',
  surface: '#2a2a2a',
  text: '#ffffff',
  textSecondary: '#aaa',
  border: '#444',
  headerBackground: '#1f1f1f',
  tableHeaderBg: '#2a2a2a',
  cardBackground: '#262626',
  cardBorder: '#444',
};

export const getTheme = (isDarkMode: boolean) => (isDarkMode ? darkTheme : lightTheme);

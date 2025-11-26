import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getTheme } from '../utils/theme';

type Props = {
  league: any;
  onPress?: () => void;
  onToggleFavourite?: () => void;
  isFavourite?: boolean;
  isDarkMode?: boolean;
};

export default function LeagueCard({ league, onPress, onToggleFavourite, isFavourite, isDarkMode = false }: Props) {
  const theme = getTheme(isDarkMode);
  
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.content}>
        <Text numberOfLines={1} style={[styles.title, { color: theme.text }]}>{league.strLeague || league.name}</Text>
        <Text numberOfLines={1} style={[styles.subtitle, { color: theme.textSecondary }]}>{league.strCountry || league.country || ''}</Text>
      </View>
      <TouchableOpacity onPress={onToggleFavourite} style={styles.icon}>
        <Feather name={isFavourite ? 'heart' : 'heart'} size={20} color={isFavourite ? 'tomato' : theme.textSecondary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  image: { width: 64, height: 64, borderRadius: 8, marginRight: 12 },
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  subtitle: { fontSize: 12, marginTop: 4 },
  icon: { padding: 8 },
});


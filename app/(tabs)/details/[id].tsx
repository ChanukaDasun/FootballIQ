import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLeagueDetails, fetchLeagueEvents, fetchLeagueStandings, fetchLeagueTeams } from '../../../src/api/leaguesService';
import { addFavourite, removeFavourite } from '../../../src/features/favouritesSlice';
import { getTheme } from '../../../src/utils/theme';

export default function DetailsScreen() {
  const params = useLocalSearchParams();
  const idParam = params.id as string | undefined;
  const id = idParam ?? '';
  console.log('DetailsScreen for id:', id);

  const isDarkMode = useSelector((s: any) => s.theme.isDarkMode);
  const theme = getTheme(isDarkMode);

  const [loading, setLoading] = useState(true);
  const [league, setLeague] = useState<any>(null);
  const [teams, setTeams] = useState<any[]>([]);
  const [events, setEvents] = useState<any>({ past: [], next: [] });
  const [standings, setStandings] = useState<any[]>([]);

  const favourites = useSelector((s: any) => s.favourites.items as Array<string | number>);
  const dispatch = useDispatch();

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      const l = await fetchLeagueDetails(id);
      const t = await fetchLeagueTeams(id);
      const e = await fetchLeagueEvents(id);
      const s = await fetchLeagueStandings(id);
      if (mounted) {
        setLeague(l);
        setTeams(t || []);
        setEvents(e || { past: [], next: [] });
        setStandings(s || []);
        setLoading(false);
      }
    }
    if (id) load();
    return () => {
      mounted = false;
    };
  }, [id]);

  function toggleFav() {
    const lid = id as any;
    if (favourites.includes(lid)) dispatch(removeFavourite(lid) as any);
    else dispatch(addFavourite(lid) as any);
  }

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <SafeAreaView style={[{ flex: 1 }, { backgroundColor: theme.background }]}>
      {league?.strBadge || league?.strLogo ? (
        <Image source={{ uri: league.strBadge || league.strLogo }} style={[styles.headerImage, { backgroundColor: theme.surface }]} resizeMode="contain" />
      ) : null}
      <View style={{ padding: 16 }}>
        <Text style={[{ fontSize: 20, fontWeight: '700' }, { color: theme.text }]}>{league?.strLeague || league?.name}</Text>
        <Text style={[{ color: theme.textSecondary, marginTop: 6 }]}>{league?.strCountry}</Text>
        <View style={{ height: 12 }} />
        <Button title={favourites.includes(id) ? 'Remove favourite' : 'Add to favourites'} onPress={toggleFav} color={isDarkMode ? '#4a9eff' : undefined} />
      </View>

      <View style={{ paddingHorizontal: 16 }}>
        <FlatList
          data={teams}
          keyExtractor={(t) => t.idTeam}
          horizontal
          renderItem={({ item }) => (
            <View style={[{ width: 120, alignItems: 'center', marginRight: 12, padding: 8, borderRadius: 8, backgroundColor: theme.surface }]}>
              <Image source={{ uri: item.strTeamBadge || item.strTeamLogo || 'https://via.placeholder.com/80' }} style={{ width: 80, height: 80 }} />
              <Text numberOfLines={1} style={[{ marginTop: 6 }, { color: theme.text }]}>{item.strTeam}</Text>
            </View>
          )}
        />
      </View>

      <View style={{ padding: 16, flex: 1 }}>
        <Text style={[{ fontSize: 16, fontWeight: '600', marginBottom: 12 }, { color: theme.text }]}>League Standings</Text>
        {standings && standings.length > 0 ? (
          <>
            <View style={[styles.tableHeader, { backgroundColor: theme.tableHeaderBg, borderColor: theme.border }]}>
              <Text style={[styles.rankCol, { color: theme.text }]}>Rank</Text>
              <Text style={[styles.teamCol, { color: theme.text }]}>Team</Text>
              <Text style={[styles.pointsCol, { color: theme.text }]}>Pts</Text>
            </View>
            <FlatList
              data={standings}
              keyExtractor={(s) => s.idStanding}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View style={[styles.tableRow, { borderBottomColor: theme.border }]}>
                  <Text style={[styles.rankCol, { color: theme.text }]}>{item.intRank}</Text>
                  <View style={styles.teamCell}>
                    {item.strBadge ? (
                      <Image source={{ uri: item.strBadge }} style={styles.smallBadge} />
                    ) : null}
                    <Text numberOfLines={1} style={[styles.teamName, { color: theme.text }]}>{item.strTeam}</Text>
                  </View>
                  <Text style={[styles.pointsCol, { color: theme.text }]}>{item.intPoints}</Text>
                </View>
              )}
            />
          </>
        ) : (
          <Text style={[{ color: theme.textSecondary }]}>No standings available.</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerImage: { width: '100%', height: 140, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    paddingVertical: 8,
    paddingHorizontal: 8,
    marginBottom: 4,
    borderRadius: 6,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  rankCol: {
    width: 40,
    fontWeight: '600',
    fontSize: 14,
  },
  teamCol: {
    flex: 1,
    fontSize: 14,
  },
  pointsCol: {
    width: 50,
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'right',
  },
  teamCell: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  smallBadge: {
    width: 24,
    height: 24,
    marginRight: 8,
    borderRadius: 2,
  },
  teamName: {
    fontSize: 14,
    flex: 1,
  },
});

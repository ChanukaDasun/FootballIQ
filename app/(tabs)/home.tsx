import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import LeagueCard from '../../src/components/LeagueCard';
import { addFavourite, removeFavourite } from '../../src/features/favouritesSlice';
import { loadLeagues } from '../../src/features/leaguesSlice';
import { getTheme } from '../../src/utils/theme';

export default function HomeScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { items, loading } = useSelector((s: any) => s.leagues as any);
  const favourites = useSelector((s: any) => s.favourites.items as Array<string | number>);
  const isDarkMode = useSelector((s: any) => s.theme.isDarkMode);
  const theme = getTheme(isDarkMode);

  useEffect(() => {
    dispatch(loadLeagues() as any);
  }, [dispatch]);

  function toggleFavourite(id: string | number) {
    if (favourites.includes(id)) {
      dispatch(removeFavourite(id) as any);
    } else {
      dispatch(addFavourite(id) as any);
    }
  }

  function openDetails(item: any) {
    console.log('Navigating to details of', item);
    const id = item.idLeague || item.id;
    router.push(`/details/${Number(item.idLeague)}`);
  }

  if (loading) {
    return (
      <View style={[{ flex: 1, justifyContent: 'center', alignItems: 'center' }, { backgroundColor: theme.background }]}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <SafeAreaView style={[{ flex: 1 }, { backgroundColor: theme.background }]}>
      <FlatList
        data={items}
        keyExtractor={(item: any) => item.idLeague || item.id}
        renderItem={({ item }) => (
          <LeagueCard
            league={item}
            onPress={() => openDetails(item)}
            onToggleFavourite={() => toggleFavourite(item.idLeague || item.id)}
            isFavourite={favourites.includes(item.idLeague || item.id)}
            isDarkMode={isDarkMode}
          />
        )}
      />
    </SafeAreaView>
  );
}


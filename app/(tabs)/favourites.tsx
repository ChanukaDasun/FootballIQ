import { useRouter } from 'expo-router';
import { FlatList, SafeAreaView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import LeagueCard from '../../src/components/LeagueCard';
import { removeFavourite } from '../../src/features/favouritesSlice';
import { getTheme } from '../../src/utils/theme';

export default function FavouritesScreen() {
  const router = useRouter();
  const dispatch = useDispatch();

  const favourites = useSelector((state: any) => state.favourites.items as Array<string | number>);
  const leagues = useSelector((state: any) => state.leagues.items as any[] || []);
  const isDarkMode = useSelector((state: any) => state.theme.isDarkMode);
  const theme = getTheme(isDarkMode);

  const favItems = favourites
    .map((id) => leagues.find((l) => (l.idLeague || l.id) == id))
    .filter(Boolean as any);

  function openDetails(item: any) {
    const id = item.idLeague || item.id;
    router.push(`/details/${id}`);
  }

  function unfavourite(id: string | number) {
    dispatch(removeFavourite(id) as any);
  }

  return (
    <SafeAreaView style={[{ flex: 1 }, { backgroundColor: theme.background }]}>
      <Text style={[{ fontSize: 20, fontWeight: '600', padding: 16 }, { color: theme.text }]}>Favourites</Text>
      {favItems.length === 0 ? (
        <View style={{ padding: 16 }}>
          <Text style={{ color: theme.textSecondary }}>No favourites yet. Add some from Home.</Text>
        </View>
      ) : (
        <FlatList
          data={favItems}
          keyExtractor={(item: any) => item.idLeague || item.id}
          renderItem={({ item }) => (
            <LeagueCard
              league={item}
              onPress={() => openDetails(item)}
              onToggleFavourite={() => unfavourite(item.idLeague || item.id)}
              isFavourite={true}
              isDarkMode={isDarkMode}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

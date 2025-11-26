import apiClient from './apiClient';

export async function fetchLeagues() {
  try {
    // TheSportsDB public endpoint for all leagues
    const res = await apiClient.get('https://www.thesportsdb.com/api/v1/json/123/all_leagues.php');
    // The response shape: { leagues: [...] }
    return res.data?.leagues || [];
  } catch (err) {
    console.warn('fetchLeagues error', err);
    return [];
  }
}

export async function fetchLeagueDetails(id: string | number) {
  try {
    const res = await apiClient.get(
      `https://www.thesportsdb.com/api/v1/json/1/lookupleague.php?id=${id}`
    );
    // shape: { leagues: [ { ... } ] }
    return res.data?.leagues?.[0] || null;
  } catch (err) {
    console.warn('fetchLeagueDetails error', err);
    return null;
  }
}

export async function fetchLeagueTeams(id: string | number) {
  try {
    const res = await apiClient.get(
      `https://www.thesportsdb.com/api/v1/json/1/lookup_all_teams.php?id=${id}`
    );
    return res.data?.teams || [];
  } catch (err) {
    console.warn('fetchLeagueTeams error', err);
    return [];
  }
}

export async function fetchLeagueEvents(id: string | number) {
  try {
    const past = await apiClient.get(
      `https://www.thesportsdb.com/api/v1/json/1/eventspastleague.php?id=${id}`
    );
    const next = await apiClient.get(
      `https://www.thesportsdb.com/api/v1/json/1/eventsnextleague.php?id=${id}`
    );
    return {
      past: past.data?.results || past.data?.events || [],
      next: next.data?.events || [],
    };
  } catch (err) {
    console.warn('fetchLeagueEvents error', err);
    return { past: [], next: [] };
  }
}

export async function fetchLeagueStandings(id: string | number) {
  try {
    const res = await apiClient.get(
      `https://www.thesportsdb.com/api/v1/json/123/lookuptable.php?l=${id}`
    );
    return res.data?.table || [];
  } catch (err) {
    console.warn('fetchLeagueStandings error', err);
    return [];
  }
}

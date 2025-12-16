const STORAGE_KEY = 'arena_stats_games';

export function getGames() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveGame(game) {
  const games = getGames();
  // Add ID and Timestamp if not present
  game.id = crypto.randomUUID();
  game.date = new Date().toISOString();
  
  games.unshift(game); // Add to beginning of array
  localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
  return game;
}

export function getStats() {
  const games = getGames();
  const totalGames = games.length;
  if (totalGames === 0) {
    return {
      totalGames: 0,
      survivalRate: 0,
      kd: 0,
      totalLoot: 0
    };
  }

  const extracted = games.filter(g => g.result === 'extracted').length;
  const survivalRate = Math.round((extracted / totalGames) * 100);

  const totalKillsOps = games.reduce((acc, g) => acc + (parseInt(g.kills_operators) || 0), 0);
  const deaths = games.filter(g => g.result === 'kia').length;
  // If 0 deaths, KD is total kills (or could be Infinity, but usually shown as total)
  const kd = deaths === 0 ? totalKillsOps : (totalKillsOps / deaths).toFixed(2);

  const totalLoot = games.reduce((acc, g) => acc + (parseInt(g.loot) || 0), 0);

  return {
    totalGames,
    survivalRate,
    kd,
    totalLoot
  };
}

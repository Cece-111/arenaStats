import { getGames, getStats } from './storage.js';

export function renderHistory() {
  const list = document.getElementById('history-list');
  const games = getGames();

  if (games.length === 0) {
    list.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Aucune partie enregistrée.</p>';
    return;
  }

  list.innerHTML = '';
  games.forEach(game => {
    const item = document.createElement('div');
    item.className = 'history-item';
    
    const date = new Date(game.date).toLocaleDateString() + ' ' + new Date(game.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    // Determine class for result
    let resultClass = '';
    if (game.result === 'extracted') resultClass = 'result-extracted';
    else if (game.result === 'mia') resultClass = 'result-mia';
    else resultClass = 'result-kia';

    item.innerHTML = `
      <div>
        <div style="font-weight: bold; margin-bottom: 0.25rem;">${game.map} <span style="font-weight: normal; font-size: 0.8em; color: var(--text-secondary);">(${game.mode})</span></div>
        <div style="font-size: 0.9em; color: var(--text-secondary);">${date} - Loot: ${parseInt(game.loot).toLocaleString()}</div>
      </div>
      <div style="text-align: right;">
        <span class="history-result ${resultClass}">${game.result.toUpperCase()}</span>
        <div style="font-size: 0.8em; margin-top: 0.25rem;">Kills: ${game.kills_operators} Ops / ${game.kills_bots} Bots</div>
      </div>
    `;
    list.appendChild(item);
  });
}

export function renderStats() {
  const stats = getStats();
  
  document.getElementById('stat-games').textContent = stats.totalGames;
  document.getElementById('stat-survival').textContent = stats.survivalRate + '%';
  document.getElementById('stat-kd').textContent = stats.kd;
  document.getElementById('stat-loot').textContent = stats.totalLoot.toLocaleString(); // Add currency symbol if desired
}

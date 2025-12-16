import './style.css';
import { saveGame } from './storage.js';
import { renderHistory, renderStats } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
  // Tab Switching
  const tabs = document.querySelectorAll('.tab-btn');
  const sections = document.querySelectorAll('.view-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all
      tabs.forEach(t => t.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));

      // Add active to current
      tab.classList.add('active');
      const targetId = tab.dataset.tab;
      document.getElementById(targetId).classList.add('active');

      // Refresh data if needed
      if (targetId === 'history') renderHistory();
      if (targetId === 'stats') renderStats();
    });
  });

  // Form Submission
  const form = document.getElementById('game-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    
    const gameData = {
      result: formData.get('result'),
      map: formData.get('map'),
      mode: formData.get('mode'),
      kills_operators: formData.get('kills_operators'),
      kills_bots: formData.get('kills_bots'),
      loot: formData.get('loot')
    };

    saveGame(gameData);
    form.reset();
    
    alert('Partie enregistrée !');
    // Optionally switch to history or just stay
  });

  // Initial render
  // renderHistory();
  // renderStats();
});

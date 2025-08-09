const axios = require('axios');
const puppeteer = require('puppeteer-core');
const http = require('http');

const API_BASE = 'http://localhost:35000'; // Incogniton local
let profileId = null;

// Créer un nouveau profil temporaire
async function createProfile() {
  const payload = {
    profileData: {
      general_profile_information: {
        profile_name: 'ProfilTemporaire',
        profile_notes: '',
        profile_group: 'Unassigned',
        profile_last_edited: '',
        simulated_operating_system: 'Windows',
        profile_browser_version: '117'
      }
    }
  };

  const res = await axios.post(`${API_BASE}/profile/add`, payload);
  console.log('📥 Réponse brute de création de profil :', JSON.stringify(res.data, null, 2));  
  const id = res.data?.profile_id || res.data?.profileId || res.data?.id;
  if (!id) throw new Error("Impossible de récupérer l'ID du profil");
  return id;
}

// Lancer le profil en mode Puppeteer
async function launchProfile(profileId) {
  const res = await axios.get(`${API_BASE}/automation/launch/puppeteer/${profileId}`);
  if (!res.data?.url) throw new Error("URL WebSocket introuvable");
  return res.data.url;
}

// Récupérer WebSocket Debugger URL (chrome debug)
async function getWSEndpoint() {
  return new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:35000/json/version`, (res) => {
      let data = '';
      res.on('data', chunk => (data += chunk));
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve(json.webSocketDebuggerUrl);
        } catch (e) {
          reject(new Error('Impossible de parser json/version'));
        }
      });
    }).on('error', reject);
  });
}

// Fermer et supprimer le profil
async function cleanup(profileId) {
  try {
    await axios.get(`${API_BASE}/profile/stop/${profileId}`);
    await axios.get(`${API_BASE}/profile/delete/${profileId}`);
    console.log('🗑️ Profil arrêté et supprimé');
  } catch (e) {
    console.warn('⚠️ Erreur pendant la suppression :', e.message);
  }
}

(async () => {
  try {
    console.log('🚀 Création du profil...');
    profileId = await createProfile();
    console.log('✅ Profil créé avec ID :', profileId);

    console.log('🔁 Lancement du profil...');
    await launchProfile(profileId);

    console.log('⏳ Attente que le profil soit prêt (3s)...');
    await new Promise(r => setTimeout(r, 3000));

    const wsUrl = await getWSEndpoint();
    console.log('🔌 WebSocket URL récupérée :', wsUrl);

    const browser = await puppeteer.connect({ browserWSEndpoint: wsUrl });
    const pages = await browser.pages();
    const page = pages[0] || await browser.newPage();

    console.log('🌍 Navigation vers Google...');
    await page.goto('https://www.google.com');
    await new Promise(r => setTimeout(r, 4000));

    await browser.disconnect();
    console.log('✅ Déconnecté de Puppeteer');

    await cleanup(profileId);
    console.log('✅ Script terminé proprement');

  } catch (e) {
    console.error('❌ Erreur :', e.message);
    if (profileId) await cleanup(profileId);
  }
})();

const { exec } = require('child_process');

// 150 minutes en millisecondes
const interval =  12 * 60 * 60 * 1000;

function lancerCommande() {
  const maintenant = new Date().toLocaleString();
  console.log(`[${maintenant}] Exécution de : npm run indexPartPresta1`);

  exec('npm run indexPartPresta1', (error, stdout, stderr) => {
    if (error) {
      console.error(`Erreur : ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`stderr : ${stderr}`);
      return;
    }
    console.log(`stdout : ${stdout}`);
  });
}


// Lancer tout de suite
lancerCommande();

// Puis toutes les 150 minutes
setInterval(lancerCommande, interval);

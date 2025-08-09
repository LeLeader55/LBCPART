const fs = require("fs");
const path = require("path");
const { google } = require("googleapis");
const csv = require("fast-csv");

const credentialsPath = "./credentials.json";
const spreadsheetId = "1VHR8wAg_Uy4t-LRvGRkDl866MLNoBlF2MComXs9Pgv8";
const sheetName = "TRAITEMENT DES LEAD";

const inputFolder = "./csv_files";
const outputFile = "./filtered_data33.csv"; // Fichier CSV filtré
const filterDate = "2025-04-01"; // Date minimale (au format AAAA-MM-DD)

// Fonction pour récupérer tous les fichiers CSV dans un répertoire
function getCsvFiles(folder) {
  return fs
    .readdirSync(folder)
    .filter((file) => path.extname(file).toLowerCase() === ".csv")
    .map((file) => path.join(folder, file));
}


function sleepFor(sleepDuration) {
  var now = new Date().getTime();
  while (new Date().getTime() < now + sleepDuration) { }
}

// Fonction pour fusionner et filtrer les fichiers CSV
async function mergeAndFilterCsvFiles(csvFiles, outputFile, filterDate) {
  console.log("Fusion et filtrage des fichiers CSV...");
  const headersSet = new Set();
  const filteredRows = [];

  for (const file of csvFiles) {
    console.log(`Lecture du fichier : ${file}`);
    await new Promise((resolve, reject) => {
      fs.createReadStream(file)
        .pipe(csv.parse({ headers: true }))
        .on("data", (row) => {
          if (row.Date) {
            const parsedDate = new Date(row.Date.trim());
            if (!isNaN(parsedDate) && parsedDate >= new Date(filterDate)) {
              console.log(`Ligne ajoutée : ${JSON.stringify(row)}`);
              filteredRows.push(row);
              sleepFor(1000);

              Object.keys(row).forEach((header) => headersSet.add(header));
            } else {
              console.log(`Ligne ignorée (date : ${row.Date})`);
            }
          } else {
            console.log("Ligne ignorée (pas de date) :", row);
          }
        })
        .on("end", resolve)
        .on("error", reject);
    });
  }

  if (filteredRows.length === 0) {
    console.log("Aucune donnée ne respecte le filtre.");
    return;
  }

  const headers = Array.from(headersSet);
  console.log("En-têtes détectées :", headers);

  const writeStream = fs.createWriteStream(outputFile);
  const csvStream = csv.format({ headers });

  csvStream.pipe(writeStream);

  filteredRows.forEach((row) => csvStream.write(row));
  sleepFor(1000);

  csvStream.end();

  console.log(`Fusion et filtrage terminés. Fichier filtré créé : ${outputFile}`);
}

// Fonction pour mapper les données pour Google Sheets
async function mapDataForGoogleSheets(csvFilePath) {
  console.log("Lecture du fichier filtré et mappage des données pour Google Sheets...");
  const mappedData = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(csvFilePath)
      .pipe(csv.parse({ headers: true }))
      .on("data", (row) => {
        const mappedRow = [
          "",            // A fictive, ignorée
          "",            // B fictive, ignorée
          "0 - Nouveau", // C fictive, ignorée
          "",            // D fictive, ignorée
          "",            // E fictive, ignorée
          row.Date || "", // Colonne F : Date
          row.Annonce || "", // Colonne G : Annonce
          "",            // Colonne H
          "",            // Colonne I
          "",            // Colonne J
          "",            // Colonne K
          "",            // Colonne L
          row.Téléphone || "", // Colonne M : Téléphone
          row.Nom || "", // Colonne N : Nom
          "",            // Colonne O
          row.Email || "", // Colonne P : Email
          row.Message || "", // Colonne Q : COMMENTAIRE
        ];
        
        sleepFor(1000);

        mappedData.push(mappedRow);
      })
      .on("end", () => {
        console.log("Données mappées :", mappedData);
        resolve(mappedData);
      })
      .on("error", reject);
  });
}

// Fonction pour insérer les données dans Google Sheets
async function insertDataToGoogleSheets(data) {
  console.log("Insertion des données dans Google Sheets...");
  sleepFor(1000);
  sleepFor(1000);
  sleepFor(1000);
  sleepFor(1000);
  sleepFor(1000);

  const auth = new google.auth.GoogleAuth({
    keyFile: credentialsPath,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  const range = `${sheetName}!F5:Q`; // Début de la plage cible

  const resource = { values: data };

  try {
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range,
      valueInputOption: "USER_ENTERED",
      resource,
    });
    console.log("Données ajoutées avec succès en tant que nouvelles lignes !");
  } catch (error) {
    console.error("Erreur lors de l'insertion dans Google Sheets :", error.message);
  }
}

// Fonction principale
(async function main() {
  console.log("Début du script...");
  try {
    const csvFiles = getCsvFiles(inputFolder);

    if (csvFiles.length === 0) {
      console.log(`Aucun fichier CSV trouvé dans le répertoire : ${inputFolder}`);
      return;
    }

    await mergeAndFilterCsvFiles(csvFiles, outputFile, filterDate);
    sleepFor(1000);
    sleepFor(1000);
    sleepFor(1000);

    const data = await mapDataForGoogleSheets(outputFile);

    if (data.length === 0) {
      console.log(data)
      console.log("Aucune donnée à insérer dans Google Sheets.");
      return;
    }

    await insertDataToGoogleSheets(data);
    console.log("Script terminé avec succès !");
  } catch (error) {
    console.error("Erreur dans le script :", error);
  }
})();

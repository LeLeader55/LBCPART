const http = require("http");

const optionsProfiles = {
  hostname: "127.0.0.1",
  port: 35000,
  path: "/profile/all",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
};

const TARGET_GROUP = "LBC-react";

const req = http.request(optionsProfiles, (res) => {
  let data = "";

  res.on("data", (chunk) => {
    data += chunk;
  });

  res.on("end", () => {
    try {
      const profiles = JSON.parse(data);

      if (!Array.isArray(profiles)) {
        console.log("❌ Erreur : la réponse n'est pas un tableau.");
        console.dir(profiles, { depth: null });
        return;
      }

      const matchingProfiles = [];

      profiles.forEach((profile, i) => {
        const groupName =
          (profile.group && profile.group.name) ||
          profile.groupName ||
          profile.group_name ||
          null;

        if (groupName === TARGET_GROUP) {
          matchingProfiles.push(profile);
        }

        // Affiche toutes les lignes pour comprendre
        console.log(
          `#${i + 1} ${profile.name} ➜ Groupe : ${groupName || "Aucun"}`
        );
      });

      console.log(`\n🎯 Résultat : ${matchingProfiles.length} profil(s) dans le groupe '${TARGET_GROUP}'\n`);

      matchingProfiles.forEach((p, i) => {
        console.log(`${i + 1}. 🧠 Nom : ${p.name}`);
        console.log(`   🆔 ID  : ${p.id}`);
        console.log(`   📁 Backup : AppData\\Roaming\\Incogniton\\Incogniton\\backups\\${p.id}\n`);
      });

    } catch (err) {
      console.error("❌ Erreur parsing JSON :", err);
    }
  });
});

req.on("error", (err) => {
  console.error("❌ Erreur API :", err);
});

req.end();

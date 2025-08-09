const http = require("http");
const puppeteer = require("puppeteer");
const VIEWPORT = { width: 1920, height: 1080 };
const fs = require("fs");
const { Console } = require("console");
const open = require("open");
const fetch = require("node-fetch");
require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` })


// -------------------------------------------------------------GESTION DU SCROLL-----------------------------------------------------------//
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* Fonction simulant un scroll humain */
async function humanScroll(page) {
  await page.evaluate(async () => {
    function sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    }
    let totalHeight = 0;
    const body = document.body;
    let scrollHeight = body.scrollHeight;
    // Scroller jusqu'au bas de la page
    while (totalHeight < scrollHeight) {
      // Distance aléatoire entre 20 et 70 pixels
      const randomDistance = Math.floor(Math.random() * 50) + 20;
      window.scrollBy(0, randomDistance);
      totalHeight += randomDistance;
      // Pause aléatoire entre 400ms et 1200ms
      const randomDelay = Math.floor(Math.random() * 800) + 400;
      await sleep(randomDelay);
      scrollHeight = body.scrollHeight;
    }
  });
}

/* (Optionnel) Fonction d'ouverture d'un nouvel onglet puis scroll et fermeture */
async function openNewTabAndScroll(browser) {
  const pages = await browser.pages();
  const newTab = pages[pages.length - 1];

  await newTab.bringToFront();
  console.log("Nouvel onglet ouvert.");

  // Attendre quelques instants avant de commencer le scrolling
  await sleep(3000);

  // Simuler le scrolling "humain"
  await humanScroll(newTab);

  // Une pause après le scroll (facultatif)
  await sleep(3000);

  // Fermer l'onglet une fois le scroll terminé
  await newTab.close();
  console.log("Nouvel onglet fermé.");
}
// -------------------------------------------------------------GESTION DU SCROLL-----------------------------------------------------------//





function asyncWrapper(options) {
  return new Promise((resolve, reject) => {
    const request = http.request(options, (response) => {
      let data = "";
      response.on("data", (chunk) => (data += chunk));
      response.once("end", () => resolve(JSON.parse(data))); // ! resolve promise here
    });

    request.once("error", (err) => {
      reject(err); // ! if promise is not already resolved, then we can reject it here
    });

    // request.write(data);
    request.end();
  });
}

async function asyncBasicWrapper(asyncFunction, params = null) {
  try {
    const data = await asyncFunction(params)
    return data;
  }
  catch (error) {
    return error;
  }
}


const categorie = JSON.parse(process.env.categorie);
const products = JSON.parse(process.env.PRODUCT);

//------------------------------------------------------------TEXTES-------------------------------------------------------------------------------------//

const Text = [
  //EXT

  `  
Travaux suivant :
-Pompes à chaleur

EN SAVOIR PLUS LAISSEZ VOTRE NUMERO NOUS VOUS RECONTACTERONS
  
  ` ,



  // 1 CLIM
  `
  travaux(s) énergétique

  Travaux suivant :
  -climatisations réversibles
  -isolations combles / plancher bas/ murs interieurs et exterieurs
  -isolations MURS EXTERIEURS -ITE et également murs intérieurs + ravalements de façade compris
  -Fentres et portes
  
  En savoir plus sur cette offre? Laissez moi votre numéro et je vous recontacte
  
  chauffagistes/plombiers/éléctriciens RGE


`,
  //

  `
  EN SAVOIR PLUS LAISSEZ VOTRE NUMERO NOUS VOUS RECONTACTERONS

  Rénovations énergétique immeuble

Travaux suivant :
-Pompes à chaleur
-isolations combles / SS SOL

En savoir plus sur cette offre? Laissez moi votre numéro et je vous 


EN SAVOIR PLUS LAISSEZ VOTRE NUMERO NOUS VOUS RECONTACTERONS

`

];

const keywordPresta = [
  "Bâtiments, constructions, rénovations, travauxs",
  "Maçonneries, gros œuvres, fondations, structures",
  "Charpentes, toitures, couvertures, zingueries",
  "Menuiseries, bois, aluminiums, PVCs",
  "Plomberies, chauffages, sanitaires, installations",
  "Électricités, câblages, éclairages, installation électriques",
  "Peintures, revêtements, décorations, finitions",
  "Plâtreries, cloisons, plafonds, faux plafonds",
  "Carrelages, sols, murs, faïences",
  "Isolations, thermiques, acoustiques, phoniques",
  "Revêtement de sols, parquets, moquettes, linos",
  "Serrureries, serrures, portes, sécurités",
  "Étanchéités, imperméabilisations, infiltrations, humidités",
  "Façades, ravalements, enduits, crépis",
  "Aménagement extérieurs, jardins, terrasses, allées",
  "Terrassements, nivellements, excavations, remblaiements",
  "Fondations, pieuxs, radiers, semelles",
  "Gros œuvres, bétons, armatures, dalles",
  "Aménagement intérieurs, agencements, dispositions, répartitions",
  "Bardages, revêtement extérieurs, isolation thermique par l'extérieurs (ITE)",
  "Chauffage centrals, radiateurs, chaudières, pompe à chaleurs",
  "Ventilations, aérations, VMCs, traitement de l'airs",
  "Plancher chauffants, chauffage au sols, géothermies, plancher rayonnants",
  "Rénovation énergétiques, isolation des combles, fenêtres double vitrages, éco-rénovations",
  "Démolition, déconstructions, enlèvement des gravats, déblaiements",
  "Rénovation de salle de bainss, douches, baignoires, lavabos",
  "Rénovation de cuisine, plan de travails, meubles, électroménagers",
  "Réparations, dépannages, maintenances, entretiens",
  "Restaurations, conservations, préservations, réhabilitations",
  "Diagnostics, expertises, évaluations, bilans",
  "Revêtements de sols souples, sol en résines, sol en linoléums, sol en vinyles",
  "Revêtements de sols durs, carrelages, parquets, dalle PVCs",
  "Aménagement de combles, isolation de combles perdus, transformation d'espaces, création de pièces supplémentaires",
  "Aménagement de grenier, rénovation de greniers, isolation de toits, fenêtre de toits",
  "Rénovation de toitures, remplacement de tuiles, réparation de fuites, traitement de charpentes",
  "Dallages, pavages, pose de pavés, pose de dalles",
  "Revêtement de façades, peinture de façades, enduit de façades, bardage en bois",
  "Réparation de plomberies, débouchage de canalisations, remplacement de robinets, réparation de fuites",
  "Installation électriques, remplacement de tableau électriques, pose de prises électriques, mise aux normes électriques",
  "Pose de fenêtress, remplacement de fenêtress, réparation de fenêtress, installation de fenêtres double vitrages",
  "Installation de portess, remplacement de portess, réparations de portess, pose de portes blindéess",
  "Installation de voletss, remplacement de voletss, réparations de voletss, ",
  "Installation de climatisations, maintenances de climatisations, réparation de climatisations, recharges de climatisations",
  "Installation de système de chauffages, remplacement de chaudières, entretiens de chaudières, désembouage de radiateurss",
  "Pose de faux plafondss, réparation de fauxs, isolation de faux plafonds, rénovation de faux plafondss",
  "Pose de cloisonss, installation de cloisons amovibless, réparations de cloisonss, isolation phonique des cloisonss",
  "Revêtement de sol en béton cirés, sol en résines, sol en béton désactivéss, sol en béton lisséss",
  "Rénovation de cuisine ouverte, remplacement de meubles de cuisine, installation d'électroménager encastrable, aménagement de plan de travail",
  "Installation de système d'alarmes, pose de caméras de surveillances, contrôle d'accès, interphoness",
  "Rénovation énergétique de l'habitatss, isolation thermique par l'extérieurss (ITE), isolation des murss, isolation des combless",
  "Démolition de cloisonss, dépose de revêtements de sols, retrait de revêtements muraux, démolition partielle de bâtiments",
  "Revêtement de sol en bois massifs, parquet flottants, parquet contrecollés, parquet stratifiés",
]
//------------------------------------------------------------TITLES-------------------------------------------------------------------------------------//
const titlePAC = [
  "Remplacements chaudieres"

];
const titleClimatisation = [
  " Climatisations",

];


const optionsProfiles = {
  hostname: "127.0.0.1",
  port: 35000,
  path: "/profile/all",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
};

const optionsLaunchProfile = (browserId) => ({
  hostname: "127.0.0.1",
  port: 35000,
  // path: `/automation/launch/puppeteer/${browserId}`,
  path: `/automation/launch/puppeteer/${browserId}/cloud`,
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
});

const optionsStopProfile = (browserId) => ({
  hostname: "127.0.0.1",
  port: 35000,
  // path: `/automation/launch/puppeteer/${browserId}`,
  path: `/profile/stop/${browserId}`,
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
});

// function await sleep(sleepDuration) {
//   var now = new Date().getTime();
//   while (new Date().getTime() < now + sleepDuration) { }
// }

function sleep(sleepDuration) {
  return new Promise(resolve => setTimeout(resolve, sleepDuration));
}

function random(max) {
  const min = 1;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function fillInputSibling(page, elem, textTargeted, text) {
  const [element] = await page.$x(
    `//${elem}[contains(text(), '${textTargeted}')]`
  );
  const [titleInput] = await element.$x("following-sibling::*"); // Element Siblings
  await titleInput.focus();
  await sleep(4000);
  await titleInput.type(text);
}

async function pressTabTimes(page, time) {
  console.log("timetime", time);
  if (time === 0) {
    return
  }

  if (time === 1) {
    return await page.keyboard.press("ArrowDown");
  }

  if (time !== 0) {
    await page.keyboard.press("Tab");
    await pressTabTimes(page, --time);
  }
}

async function launchBot(puppeteerUrl, content, cities, times) {

  const browserURL = puppeteerUrl;


  await new Promise(resolve => setTimeout(resolve, 6000));

  const browser = await puppeteer.connect({
    browserURL,
    defaultViewport: null,
    // protocolTimeout: 0
  });

  const browserWSEndpoint = browser.wsEndpoint();

  console.log('browserbrowserbrowser', browserWSEndpoint)

         const page = (await browser.pages())[0];


      const session = await page.target().createCDPSession()
      const { windowId } = await session.send("Browser.getWindowForTarget")
  
  await new Promise(resolve => setTimeout(resolve, 4000));

  // Minimize
      await session.send("Browser.setWindowBounds", {
          windowId,
          bounds: { windowState: "minimized" },
      })
  
  await new Promise(resolve => setTimeout(resolve, 4000));
  
      // Normal - required before maximizing if previously minimized
      await session.send("Browser.setWindowBounds", {
          windowId,
          bounds: { windowState: "normal" },
      })
  
      // Maximize
      await session.send("Browser.setWindowBounds", {
          windowId,
          bounds: { windowState: "maximized" },
      })



  try {
    // Aller sur la page Mon activité
        await page.goto('https://www.leboncoin.fr', { waitUntil: 'networkidle2' });
  await new Promise(resolve => setTimeout(resolve, 4000));
    await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));


await page.waitForSelector('a[href="/account/private/home"]', { timeout: 10000 });
await page.click('a[href="/account/private/home"]');
console.log("✅ Menu profil ouvert");
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));
    await new Promise(resolve => setTimeout(resolve, 4000));



// Cliquer sur "Annonces"
await page.waitForSelector('a[href="/compte/part/mes-annonces"]', { timeout: 10000 });
await page.click('a[href="/compte/part/mes-annonces"]');
console.log("✅ Page Annonces ouverte");

  await new Promise(resolve => setTimeout(resolve, 4000));
    await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));



    // Étape 2 : Cocher toutes les annonces
    await page.waitForSelector('button[role="checkbox"][title="Sélectionner toutes les annonces"]', { timeout: 10000 });
    await page.click('button[role="checkbox"][title="Sélectionner toutes les annonces"]');
    console.log("✅ Toutes les annonces sélectionnées");

  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));
    await new Promise(resolve => setTimeout(resolve, 4000));



    // Cliquer sur le bouton "Supprimer"
    // Étape 3 : Cliquer sur le lien de suppression
    await page.waitForSelector('a[href="/compte/mes-annonces/suppression"]', { timeout: 10000 });
    await page.click('a[href="/compte/mes-annonces/suppression"]');
    console.log("🗑️ Lien de suppression cliqué");
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));
    await new Promise(resolve => setTimeout(resolve, 4000));


 try {
  // Attendre que le bouton soit visible (par texte)
  const [confirmBtn] = await page.$x('//button[contains(text(), "Valider la suppression")]');
  if (confirmBtn) {
    await confirmBtn.click();
    console.log("✅ Annonces supprimées");
  } else {
    console.log("❌ Bouton de confirmation introuvable");
  }
} catch (err) {
  console.log("❌ Erreur pendant la tentative de clic :", err.message);
}
  await new Promise(resolve => setTimeout(resolve, 4000));

  
  
  
  } catch (err) {
    console.log("❌ Erreur lors de la suppression des annonces :", err);
  }

    await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));


   const randomCategorie = Math.floor(Math.random() * categorie.length);

      const category = categorie[randomCategorie]
  //return new Promise((resolve, reject) => {
  let loop = async (puppeteerUrl, content, cities, times) => {
    console.log("LOOP", times);





    //(async () => {
    try {

      console.log("LOOP", times, typeof times);

      if (times === "0" || times === 0) {
        console.log("END");


        await browser.close();
        await new Promise(resolve => setTimeout(resolve, 6000));

        return;
      }
  const randomTitlePAC = Math.floor(Math.random() * titlePAC.length);
          const randomTitleClimatisation = Math.floor(Math.random() * titleClimatisation.length);




          console.log(category)

          const product = process.env.PRODUCT
          const pause = process.env.PAUSE
          console.log(pause);
          
          if (product.includes("PAC")) {
            //let fileToUpload = `./watermark.jpg`
            var title = titlePAC[randomTitlePAC]
            var texte = Text[0]
            var image = `G:/Mon Drive/IMAGES/LBC/BRICO/PAC/PAC (${random(81)}).png`;
            console.log(image);
          }



          await page.evaluate(() => {
            Array.from(document.querySelectorAll("a"))
              .filter((li) => {
                return li.innerText == "Déposer une annonce"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });
  await new Promise(resolve => setTimeout(resolve, 4000));

          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Quitter"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));


          try {
            // Attendre jusqu'à 5 secondes si la popup s'affiche
            await page.waitForFunction(() => {
              return Array.from(document.querySelectorAll('div, section, dialog, article'))
                .some(el => el.innerText.includes('Vous voulez interrompre votre dépôt ?'));
            }, { timeout: 5000 });

            console.log('✅ Popup détectée !');

            // Cliquer sur le bouton "Quitter" dans la popup
            await page.evaluate(() => {
              const popup = Array.from(document.querySelectorAll('div, section, dialog, article'))
                .find(el => el.innerText.includes('Vous voulez interrompre votre dépôt ?'));

              if (popup) {
                const quitterBtn = Array.from(popup.querySelectorAll('button'))
                  .find(btn => btn.textContent.trim() === 'Quitter');
                if (quitterBtn) quitterBtn.click();
              }
            });
          } catch (err) {
            console.log('ℹ️ Popup non affichée, on continue le script.');
          }


          // Attendez une période de temps raisonnable pour que la pop-up apparaisse
  await new Promise(resolve => setTimeout(resolve, 4000));

          await page.evaluate(() => {
            Array.from(document.querySelectorAll("a"))
              .filter((li) => {
                return li.innerText == "Déposer une annonce"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));

  await new Promise(resolve => setTimeout(resolve, 4000));

          //----------------------------------------------------------------------SUPRESSION CACHE-----------------------------------------------------------------------------------//

          //----------------------------------------------------------------------Choisissez la catégorie-----------------------------------------------------------------------------------//

  console.log("Etape: Categorié")

          await page.type(
            'input[name="subject"]',
            title
          );

  await new Promise(resolve => setTimeout(resolve, 4000));
          const [buttonContinuer2] = await page.$x(
            '//button[contains(., "Continuer")]'
          );

          if (buttonContinuer2) {
            await buttonContinuer2.click();
          }


  await new Promise(resolve => setTimeout(resolve, 4000));

          const [buttonChoisirAutreCategorie] = await page.$x(
            '//span[contains(., "Choisissez")]'
          );
          if (buttonChoisirAutreCategorie) {
            await buttonChoisirAutreCategorie.click();
          }


  await new Promise(resolve => setTimeout(resolve, 4000));

          const [buttonMaison] = await page.$x('//span[contains(., "Services")]');
          if (buttonMaison) {
            await buttonMaison.click();
          }
  await new Promise(resolve => setTimeout(resolve, 4000));
          const [buttonSousCategorie] = await page.$x(
            "//button[contains(., '" + category + "')]"
          );
          if (buttonSousCategorie) {
            await buttonSousCategorie.click();
          }



  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));
          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Continuer"; // filter il for specific text
              })
              .forEach((element) => {
                console.log(element)
                if (element) element.click(); // click on il with specific text
              });
          });
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));

          //----------------------------------------------------------------------Choisissez la catégorie-----------------------------------------------------------------------------------//


          //----------------------------------------------------------------------PHOTOS -----------------------------------------------------------------------------------//
          console.log("Etape: photos")
    console.log("Etape: photos")


          const inputUploadHandle = await page.$(
            'input[type="file"][accept="image/*,.heic,.jpg,.jpeg,.png,.gif,.heif,.tiff,.webp"]'
          );

          let fileToUpload = image
          //let fileToUpload = `G:/Mon Drive/LBC BRICO/MULTIPRODUITS/image (${random(100)}).PNG`;
          console.log(fileToUpload);

          await inputUploadHandle.uploadFile(fileToUpload);
  await new Promise(resolve => setTimeout(resolve, 4000));

  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));

          
         await new Promise(resolve => setTimeout(resolve, 4000));

          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Continuer"; // filter il for specific text
              })
              .forEach((element) => {
                console.log(element)
                if (element) element.click(); // click on il with specific text
              });
          });
  await new Promise(resolve => setTimeout(resolve, 4000));


  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));
          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Continuer"; // filter il for specific text
              })
              .forEach((element) => {
                console.log(element)
                if (element) element.click(); // click on il with specific text
              });
          });
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));

          //----------------------------------------------------------------------PHOTOS -----------------------------------------------------------------------------------//



          //----------------------------------------------------------------------TITRE ET DESCRIPTION -----------------------------------------------------------------------------------//          await page.type(
          await page.bringToFront();

          await page.evaluate(() => {
            const element = document.querySelector('input[id="subject"]');
            if (element) {
              element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          });


          const city = cities[random(cities.length)].Nom_commune
          console.log("Etape: titres et descriptions")
       
  await new Promise(resolve => setTimeout(resolve, 4000));

          /* await page.type(
             'textarea[id="body"]',
             // Text[5] +  keyword
             texte + keyword
           );*/

           const clipboardy = await import('clipboardy');

          const texteFusionner = texte


          const texteAColler = texteFusionner;
          clipboardy.default.writeSync(texteAColler);

          await page.waitForSelector('textarea[id="body"]');
          await page.focus('textarea[id="body"]');
        
          await page.keyboard.down('Control');
          await page.keyboard.press('v');
          await page.keyboard.up('Control')
  await new Promise(resolve => setTimeout(resolve, 4000));

          //----------------------------------------------------------------------TITRE ET DESCRIPTION -----------------------------------------------------------------------------------//

          //----------------------------------------------------------------------DITES NOS EN PLUS-----------------------------------------------------------------------------------//
          console.log("Etape: Dites nous en plus")
          await page.bringToFront();

  await new Promise(resolve => setTimeout(resolve, 4000));


          // ---- DIV ETAT -----------------------------------------------------------------------------------------------//
          // Attendre que le label "État" soit chargé
         
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));
          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Continuer"; // filter il for specific text
              })
              .forEach((element) => {
                console.log(element)
                if (element) element.click(); // click on il with specific text
              });
          });
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));


          // ---- DIV ETAT -----------------------------------------------------------------------------------------------//


  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));


          // ---- DIV TYPE ARTICLE -----------------------------------------------------------------------------------------------//


          
  await new Promise(resolve => setTimeout(resolve, 4000));
          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Continuer"; // filter il for specific text
              })
              .forEach((element) => {
                console.log(element)
                if (element) element.click(); // click on il with specific text
              });
          });
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));



          // ---- DIV TYPE ARTICLE -----------------------------------------------------------------------------------------------//


          //----------------------------------------------------------------------DITES NOS EN PLUS-----------------------------------------------------------------------------------//



          //----------------------------------------------------------------------POIDS -----------------------------------------------------------------------------------//


          //----------------------------------------------------------------------ADRESSE -----------------------------------------------------------------------------------//

          console.log("Etape: adresse")

  await new Promise(resolve => setTimeout(resolve, 4000));
          await page.focus('input[name="location"]');
          await page.click('input[name="location"]');
  await new Promise(resolve => setTimeout(resolve, 4000));

          const adressInput = await page.$('input[name="location"]');

          await adressInput.click({ clickCount: 3 });
          await adressInput.press("Backspace");

  await new Promise(resolve => setTimeout(resolve, 4000));

          await page.type(
            'input[name="location"]',
            city
          );

  await new Promise(resolve => setTimeout(resolve, 4000));

          // await page.click("ul > li:first-child");
          // Clique sur le premier élément de la liste
          await page.keyboard.press('ArrowDown');
  await new Promise(resolve => setTimeout(resolve, 4000));
          await page.keyboard.press('Enter');

          //const adressButton = await page.$('input[name="location"]');

          //await adressButton.press("Enter");

  await new Promise(resolve => setTimeout(resolve, 4000));

          
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));
          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Continuer"; // filter il for specific text
              })
              .forEach((element) => {
                console.log(element)
                if (element) element.click(); // click on il with specific text
              });
          });
  await new Promise(resolve => setTimeout(resolve, 4000));
  await new Promise(resolve => setTimeout(resolve, 4000));


          //----------------------------------------------------------------------ADRESSE -----------------------------------------------------------------------------------//

          // PHONE NUMBER//
          //SI NUMERO ALEATOIRE
// Attendre que la liste déroulante soit visible
await page.waitForXPath('//select[@data-test-id="countries-list"]');

// Sélectionner "France"
await page.select('select[data-test-id="countries-list"]', '33'); // 33 = value de l'option France          sleepFor(5000);



          const telInput = await page.$('input[id="phone"]');

          await telInput.click({ clickCount: 3 });
          await telInput.press("Backspace");


  await new Promise(resolve => setTimeout(resolve, 4000));
  
          await page.type(
            'input[id="phone"]',
            "0744315935"
          );

  await new Promise(resolve => setTimeout(resolve, 4000));


          
      
       
       /*   await page.type(
            'input[id="phone"]',
            "06" +
            JSON.stringify(Math.floor(Math.random() * 8)) +
            JSON.stringify(Math.floor(Math.random() * 8)) +
            JSON.stringify(Math.floor(Math.random() * 8)) +
            JSON.stringify(Math.floor(Math.random() * 8)) +
            JSON.stringify(Math.floor(Math.random() * 8)) +
            JSON.stringify(Math.floor(Math.random() * 8)) +
            JSON.stringify(Math.floor(Math.random() * 8)) +
            JSON.stringify(Math.floor(Math.random() * 8))
          );
*/
       
       await page.evaluate(() => {
            Array.from(document.querySelectorAll("label"))
              .filter((li) => {
                return li.innerText == "Masquer le numéro"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });


          // PHONE NUMBER//

          //DEPOSER ANNONCE//
  await new Promise(resolve => setTimeout(resolve, 4000));
          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Continuer"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });


  await new Promise(resolve => setTimeout(resolve, 4000));
          await page.bringToFront();


          // Attendre que le bouton soit chargé
          await page.waitForXPath("//button[contains(text(), 'Déposer sans booster mon annonce')]", { visible: true });

          // XPath pour trouver le bouton contenant le texte "Déposer sans booster mon annonce"
          const [buttonElement] = await page.$x("//button[contains(text(), 'Déposer sans booster mon annonce')]");

          if (buttonElement) {
            // Cliquer sur le bouton
            await buttonElement.click();
            console.log("Le bouton 'Déposer sans booster mon annonce' a été cliqué avec succès.");
          } else {
            console.log("Le bouton 'Déposer sans booster mon annonce' n'a pas été trouvé.");
          }
  await new Promise(resolve => setTimeout(resolve, 4000));
          let randomTimeInMs = Math.random() * (200);
          let i = 0;



          // ---- ON MET l'annonce en pause --------------- //
          if (pause.includes("TRUE")) {

            while (i < randomTimeInMs) {
              console.log("nb de S", randomTimeInMs)
              randomTimeInMs = randomTimeInMs - 1;
  await new Promise(resolve => setTimeout(resolve, 4000));
            }

            console.log("Etape: mise en pause des annonces")

  await new Promise(resolve => setTimeout(resolve, 4000));
            await page.waitForSelector('a[href="/compte/pro/mon-activite"]');

  await new Promise(resolve => setTimeout(resolve, 4000));

            await page.$eval('a[href="/compte/pro/mon-activite"]', (elem) => {
              elem.click();
            });

  await new Promise(resolve => setTimeout(resolve, 4000));

            await page.waitForSelector('[aria-label="Cocher toutes les annonces"]');
            await page.click('[aria-label="Cocher toutes les annonces"]');
  await new Promise(resolve => setTimeout(resolve, 4000));
            //button[contains(@aria-label, "Mettre annonces en pause")]

            // Attendre que le bouton soit présent dans le DOM
            await page.waitForXPath('//button[starts-with(@aria-label, "Mettre") and contains(@aria-label, "en pause")]');

            // Sélectionner le bouton avec XPath
            const [button] = await page.$x('//button[starts-with(@aria-label, "Mettre") and contains(@aria-label, "en pause")]');

            // Cliquez sur le bouton
            await button.click();



  await new Promise(resolve => setTimeout(resolve, 4000));
            await page.waitForSelector('a[href="/deposer-une-annonce"]');

              await new Promise(resolve => setTimeout(resolve, 4000));


            await page.$eval('a[href="/deposer-une-annonce"]', (elem) => {
              elem.click();
            });

            let randomTimeInMs2 = 100
            let i2 = 0;

            while (i2 < randomTimeInMs2) {
              console.log("nb de S", randomTimeInMs2)
              randomTimeInMs2 = randomTimeInMs2 - 1;
              sleepFor(1000);
            }

          }


          let randomTimeInMs3 = 0;
          let i2 = 0;

          while (i2 < randomTimeInMs3) {
            console.log("nb de S", randomTimeInMs3)
            randomTimeInMs3 = randomTimeInMs3 - 1;
            sleepFor(1000);
          }



      //


//------------------------------------------------------------- clic sur la pop up ---------------------------------------------//


//------------------------------------------------------------- clic sur la pop up ---------------------------------------------//




  // ===================================================================



      if (times > 0) {
        await loop(puppeteerUrl, content, cities, --times);
      }
    } catch (err) {
      console.log(`ERROR: Stop post ${times} with error :`, err);
      if (times > 0) {
        await loop(puppeteerUrl, content, cities, --times);
      }
      // reject();
    }
    //})();
  };
  return await loop(puppeteerUrl, content, cities, times);
  //});
}

let citiesJSON = fs.readFileSync("./cities.json");
let cities = JSON.parse(citiesJSON);
let promise = Promise.resolve();

async function update() {
  //(async () => {
  console.log('process.env.IP', process.env.IP)
  try {
    return await fetch(
      "https://api.hypeproxy.io/Utils/DirectRenewIp/" + process.env.IP

    );
  } catch (err) {
    console.log(err.message); //can be console.error
  }
  //})();
}

function bot(content) {
  return new Promise((resolve, reject) => {
    asyncBasicWrapper(async () => {
      // let browserId = profile.general_profile_information.browser_id;
      let browserId = content.browserId;
      console.log('CONTENT', content);

     await update();
      console.log('IP RENEW');
      await sleep(30000);
      // console.log('SWITCH IP');
      return asyncWrapper(optionsLaunchProfile(browserId));
    }).then(async (launchedInformations) => {
      const { puppeteerUrl } = launchedInformations;
      await sleep(40000);
      return await launchBot(
        puppeteerUrl,
        content,
        cities,
        content.numberOfPosts
      );
    })
      // .then(() => {
      //  let browserId = content.browserId;
      //  console.log("CLOSE BROWSER")
      // const res = asyncWrapper(optionsStopProfile(browserId));
      //  console.log('RESSS', res)
      //  await sleep(30000);
      //  return res;
      // })
      .then(async() => {
        console.log("BEFORE WAIT SLEEP CLOSE BROWSER")
        await sleep(20000);
        console.log("AFTER WAIT SLEEP CLOSE BROWSER")
        let browserId = content.browserId;
        return asyncWrapper(optionsStopProfile(browserId));
      })
      .then(() => {
        return resolve('END')
      })
      .catch(async (error) => {
        let browserId = content.browserId;
        console.log("CLOSE BROWSER", error)
        const res = asyncWrapper(optionsStopProfile(browserId));
        await sleep(50000);
        console.log("CLOSE BROWSER");
        return reject();
      });
  });
}

// for (let i = 0; i < contents.length; i++) {

//   //contents.forEach(async (content) => {

//   promise = promise.then(() => {
//     return bot(contents[i]).catch((err) => { console.log('eerrrrorororrrrr', err); });
//   });
//   //});
// }
asyncWrapper(optionsProfiles).then((accs) => {
  const randomizeAccountsOrder = accs.profileData
    .filter((profile) => profile.general_profile_information.profile_group === process.env.GROUP)
    .map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
  console.log('randomizeAccountsOrder', randomizeAccountsOrder.length)
  for (let i = 0; i < randomizeAccountsOrder.length; i++) {
    promise = promise.then(() => {
      return bot({
        "nCOMPTE": "",
        "Compte": randomizeAccountsOrder[i].general_profile_information.profile_name,
        "browserId": randomizeAccountsOrder[i].general_profile_information.browser_id,
        "numberOfPosts": process.env.NB_POST,
        "price": "0"
      }).catch((err) => { console.log('ERROR BOT :', err); });
    });

  }
})
const http = require("http");
const puppeteer = require("puppeteer");
const VIEWPORT = { width: 1920, height: 1080 };
const fs = require("fs");
const { Console } = require("console");
const open = require("open");
const fetch = require("node-fetch");
require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` })
const spin = require('@bob6664569/content-spinner');


// ---------------- DATA -----------------------------------//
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

En savoir plus sur cette offre? Laissez moi votre numéro et je vous 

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



//------------------------------------------------------------TITLES-------------------------------------------------------------------------------------//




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

async function changeHypeIP() {
  try {
    const response = await axios.get(
      "https://api.hypeproxy.io/Utils/DirectRenewIp/73C8E850"
    );
    console.log("RES-IP", response);
    return response;
  } catch (error) {
    return error;
  }
}

function random(max) {
  const min = 1;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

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

function sleepFor(sleepDuration) {
  var now = new Date().getTime();
  while (new Date().getTime() < now + sleepDuration) { }
}

function launchBot(puppeteerUrl, content, cities, times) {
  sleepFor(10000);

  console.log("CONTENT POST", content);
  console.log("heure de postES", new Date().getHours)

  return new Promise(async (resolve, reject) => {



    const browserURL = puppeteerUrl;

    const browser = await puppeteer.connect({
      browserURL,
      defaultViewport: null,
    });

    const page = (await browser.pages())[0];

    sleepFor(5000);

    let loop = (puppeteerUrl, content, cities, times) => {
      console.log("TIMESSSSS", times);


      const randomCategorie = Math.floor(Math.random() * categorie.length);
      const category = categorie[randomCategorie]



      const randomProduct = Math.floor(Math.random() * products.length);
      const product = products[randomProduct]

      console.log("produit", product)

      var randomPrice = 1;
      console.log(randomPrice);

      if (times === 0) {
        console.log("END");
        return resolve("finish");
      }

      (async () => {
        try {
          //SETING DATA

          const randomTitlePAC = Math.floor(Math.random() * titlePAC.length);
          const randomTitleClimatisation = Math.floor(Math.random() * titleClimatisation.length);


          function clickOnButtonContinuer() {
            return width * height;
          }


          const pause = process.env.PAUSE
          console.log(pause);

          if (product.includes("PAC")) {
            //let fileToUpload = `./watermark.jpg`
            var title = titlePAC[randomTitlePAC]
            var texte = spin(Text[0])
            var image = `G:/Mon Drive/LBC BRICO/presta/ext/ext (${random(51)}).JPG`;
            console.log(image);
          }

          if (product.includes("CLIMATISATION")) {
            //let fileToUpload = `./watermark.jpg`
            var title = titleClimatisation[randomTitleClimatisation]
            var texte = spin(Text[1])
            var image = `G:/Mon Drive/LBC BRICO/presta/clim/clim (${random(2)}).JPG`;
            console.log(image);
          }
          if (product.includes("Renovations immeubles")) {
            //let fileToUpload = `./watermark.jpg`
            var title = "Renovations immeubles"
            var texte = spin(Text[2])
            var image = `G:/Mon Drive/LBC BRICO/145/145 (${random(14)}).JPG`;
            console.log(image);
          }




          if (category.includes("Services de jardinerie & bricolage")) {

            var randomKeyWord = Math.floor(Math.random() * keywordPresta.length);
            var keyword = keywordPresta[randomKeyWord]


            console.log("categorie", "jardinage")
            console.log("keyword", keyword)

          }

          //----------------------------------------------------------------------SUPRESSION CACHE-----------------------------------------------------------------------------------// 

          console.log("Etape: supression du cache")

          sleepFor(7000);

          console.log("Sous etape: clic dépot annonce")
          await page.evaluate(() => {
            Array.from(document.querySelectorAll("a"))
              .filter((li) => {
                return li.innerText == "Déposer une annonce"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });
          sleepFor(5000);

          console.log("Sous etape: clic sur quitter")

          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Quitter"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });
          sleepFor(7000);

          if (process.env.PAUSE.includes("TRUE")) {

            const [element] = await page.$x("//div/img");

            if (element) {
              // Si l'élément est trouvé, effectuez un clic dessus
              await element.click();
            } else {
              // Si l'élément n'est pas trouvé, affichez un message dans la console
              console.log("Élément non trouvé");
            }

            sleepFor(7000);
            await page.waitForSelector('a[href="/compte/part/mes-annonces"]');


            await page.$eval('a[href="/compte/part/mes-annonces"]', (elem) => {
              elem.click();
            });

            sleepFor(7000);
            const [button] = await page.$x("//button[@type='button'][@role='checkbox'][contains(@title, 'Sélectionner')]");
            if (button) {
              await button.click();
            } else {
              console.log('Bouton selection non trouvé');
            }



            sleepFor(7000);
            await page.waitForSelector('a[href="/compte/mes-annonces/suppression"]');

            sleepFor(7000);
            await page.$eval('a[href="/compte/mes-annonces/suppression"]', (elem) => {
              elem.click();
            });



            // Le texte sur lequel baser la recherche XPath
            const buttonText = 'Valider la suppression';

            // L'XPath pour trouver le bouton par son texte
            const xpath = `//button[contains(text(), '${buttonText}')]`;

            // Attendez que le bouton soit chargé sur la page
            await page.waitForXPath(xpath);

            // Sélectionnez le bouton en utilisant XPath
            const buttons = await page.$x(xpath);

            // Cliquez sur le bouton s'il a été trouvé
            if (buttons.length > 0) {
              await buttons[0].click();
            } else {
              console.error(`Le bouton contenant le texte "${buttonText}" n'a pas été trouvé.`);
            }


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
          sleepFor(3000);





          //----------------------------------------------------------------------SUPRESSION CACHE-----------------------------------------------------------------------------------//

          //----------------------------------------------------------------------Choisissez la catégorie-----------------------------------------------------------------------------------//

          console.log("Etape: Categorié")

         
          sleepFor(5000);
          const [buttonContinuer] = await page.$x(
            '//button[contains(., "Continuer")]'
          );

          if (buttonContinuer) {
            await buttonContinuer.click();
          }


          sleepFor(5000);

          const [buttonChoisirAutreCategorie] = await page.$x(
            '//span[contains(., "Choisissez")]'
          );
          if (buttonChoisirAutreCategorie) {
            await buttonChoisirAutreCategorie.click();
          }

          sleepFor(5000);

          const [buttonMaison] = await page.$x('//p[contains(., "Services")]');
          if (buttonMaison) {
            await buttonMaison.click();
          }
          sleepFor(5000);
          const [buttonSousCategorie] = await page.$x(
            "//p[contains(., '" + category + "')]"
          );
          if (buttonSousCategorie) {
            await buttonSousCategorie.click();
          }



          sleepFor(5000);
          sleepFor(6000);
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


          //----------------------------------------------------------------------Choisissez la catégorie-----------------------------------------------------------------------------------//


          //----------------------------------------------------------------------DITES NOS EN PLUS-----------------------------------------------------------------------------------//
          console.log("Etape: Dites nous en plus")

          sleepFor(5000);


          //DEPOSER ANNONCE//
          sleepFor(6000);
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


          sleepFor(5000);

          //----------------------------------------------------------------------DITES NOS EN PLUS-----------------------------------------------------------------------------------//


          //----------------------------------------------------------------------TITRE ET DESCRIPTION -----------------------------------------------------------------------------------//          await page.type(
          console.log("Etape: titres et descriptions")

          sleepFor(2000);

          /*   await page.type(
               'textarea[id="body"]',
               // Text[5] +  keyword
               texte + keyword
             );
   */
          await page.type(
            'textarea[id="body"]',
            //Text[1] +  keyword
            texte + keyword

          );
          sleepFor(5000);

          sleepFor(6000);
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
          sleepFor(5000);
          //----------------------------------------------------------------------TITRE ET DESCRIPTION -----------------------------------------------------------------------------------//




          //----------------------------------------------------------------------PRIX -----------------------------------------------------------------------------------//

          console.log("Etape: Prix")



          sleepFor(6000);


          sleepFor(6000);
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
          sleepFor(5000);

          sleepFor(6000);
          //----------------------------------------------------------------------PRIX-----------------------------------------------------------------------------------//



          //----------------------------------------------------------------------PHOTOS -----------------------------------------------------------------------------------//
          console.log("Etape: photos")

          const inputUploadHandle = await page.$(
            'input[accept="image/jpeg, image/png, image/gif, image/heic, image/heif, image/tiff, image/webp"]'
          );
          let fileToUpload = image
          //    let fileToUpload = `G:/Mon Drive/LBC BRICO/MULTIPRODUITS/image (${random(100)}).PNG`;
          console.log(fileToUpload);

          await inputUploadHandle.uploadFile(fileToUpload);

          sleepFor(5000);


          await sleepFor(5000);
          sleepFor(6000);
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
          sleepFor(5000);

          //----------------------------------------------------------------------PHOTOS -----------------------------------------------------------------------------------//

          //----------------------------------------------------------------------ADRESSE -----------------------------------------------------------------------------------//

          console.log("Etape: adresse")

          sleepFor(5000);
          await page.focus('input[name="location"]');
          await page.click('input[name="location"]');
          sleepFor(5000);

          const adressInput = await page.$('input[name="location"]');

          await adressInput.click({ clickCount: 3 });
          await adressInput.press("Backspace");

          sleepFor(5000);

          await page.type(
            'input[name="location"]',
            cities[random(cities.length)].Nom_commune
          );

          sleepFor(5000);

          // await page.click("ul > li:first-child");

          const adressButton = await page.$('input[name="location"]');

          await adressButton.press("Enter");

          sleepFor(5000);


          sleepFor(6000);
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
          sleepFor(5000);
          //----------------------------------------------------------------------ADRESSE -----------------------------------------------------------------------------------//

          // PHONE NUMBER//
          //SI NUMERO ALEATOIRE



          sleepFor(6000);


          // PHONE NUMBER//

          //DEPOSER ANNONCE//
          sleepFor(6000);
          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Continuer"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });


          sleepFor(6000);


          await page.evaluate(() => {
            Array.from(document.querySelectorAll("button"))
              .filter((li) => {
                return li.innerText == "Déposer sans booster mon annonce"; // filter il for specific text
              })
              .forEach((element) => {
                if (element) element.click(); // click on il with specific text
              });
          });

          //let randomTimeInMs = Math.random() * (10);



          // ---- ON MET l'annonce en pause --------------- //


          sleepFor(7000);
          await page.waitForSelector('a[href="/deposer-une-annonce"]');

          sleepFor(7000);

          await page.$eval('a[href="/deposer-une-annonce"]', (elem) => {
            elem.click();
          });



          // ---- ON MET l'annonce en pause --------------- //

          // /* 


          //  */
          //------------------------------------------------------------------DEPOSER ANNONCE---------------------------------------------//






          //sleepFor(10000);
          if (times > 0) {
            loop(puppeteerUrl, content, cities, --times);
          }
        } catch (err) {
          console.log(`ERROR: Stop post ${times} with error :`, err);
          if (times > 0) {
            loop(puppeteerUrl, content, cities, --times);
          }
          // reject();
        }
      })();
    };
    return loop(puppeteerUrl, content, cities, times);
  });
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
      sleepFor(30000);
      // console.log('SWITCH IP');
      return asyncWrapper(optionsLaunchProfile(browserId));
    }).then(async (launchedInformations) => {
      const { puppeteerUrl } = launchedInformations;
      sleepFor(40000);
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
      //  sleepFor(30000);
      //  return res;
      // })
      .then(() => {
        console.log("BEFORE WAIT SLEEP CLOSE BROWSER")
        sleepFor(20000);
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
        sleepFor(50000);
        console.log("CLOSE BROWSER");
        return reject();
      });
  });
}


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

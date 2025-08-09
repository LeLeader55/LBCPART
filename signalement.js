const http = require("http");
const puppeteer = require("puppeteer");
const VIEWPORT = { width: 1920, height: 1080 };
const fs = require("fs");
const { Console } = require("console");
const open = require("open");
const fetch = require("node-fetch");
require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` })
const clipboardy = require('node-clipboardy');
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

function random(max) {
  const min = 1;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function normalizeWindow(page) {
  const session = await page.target().createCDPSession();
  const { windowId } = await session.send('Browser.getWindowForTarget');
  await session.send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'minimized' } })

  await session.send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'normal' } })

  // await session.send('Browser.setWindowBounds', {windowId, bounds: {windowState: 'maximized'}})

}

async function fillInputSibling(page, elem, textTargeted, text) {
  const [element] = await page.$x(
    `//${elem}[contains(text(), '${textTargeted}')]`
  );
  const [titleInput] = await element.$x("following-sibling::*"); // Element Siblings
  await titleInput.focus();
  await sleepFor(4000);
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

  sleepFor(10000);

  const browserURL = puppeteerUrl;

  const browser = await puppeteer.connect({
    browserURL,
    defaultViewport: null,
    protocolTimeout: 0
  });

  const browserWSEndpoint = browser.wsEndpoint();
  console.log('browserbrowserbrowser', browserWSEndpoint)

  //return new Promise((resolve, reject) => {
  let loop = async (puppeteerUrl, content, cities, times) => {
    console.log("LOOP");
    sleepFor(9000);


    //(async () => {
    try {

      function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      const randomPage = getRandomInt(1, 13)
      console.log("page", randomPage)
      //RANDOM VALUES

      const pages = await browser.pages();
      const page = pages[0];

      if (times === 0) {
        console.log("END");

        //sleepFor(10000);

        await browser.close();
        sleepFor(10000);

        return;
      }

      sleepFor(1000);

      await normalizeWindow(page);

      sleepFor(5000);

      await page.goto('https://www.leboncoin.fr/');

      sleepFor(5000);


      await normalizeWindow(page);

      await page.bringToFront();

      await page.$eval(
        'img[alt="Logo"]',
        (elem) => {
          elem.click();
        }
      );
      sleepFor(3000);

      const categorie = process.env.CATEGORY
      const SouCategorie = process.env.SOUSCATEGORY

      console.log(SouCategorie)



      await page.waitForSelector('[data-test-id="extendable-input"]');
      await page.click('[data-test-id="extendable-input"]');
      sleepFor(3000);




      //----------------------------------- Recherche----------------------------//
      await page.$eval(
        'input[placeholder="Rechercher sur leboncoin"]',
        (elem) => {
          elem.click();
          elem.click({ clickCount: 3 })
        }
      );

      await page.keyboard.press('Backspace');

      sleepFor(3000);
      console.log('process.env.KEYWORD', process.env.KEYWORD)
      await page.focus('input[placeholder="Rechercher sur leboncoin"]')

      // const elementHandle = await page.$('input[placeholder="Rechercher sur leboncoin"]');
      await clipboardy.write(process.env.KEYWORD);

      const inputSearch = await page.$('input[placeholder="Rechercher sur leboncoin"]')
      await inputSearch.focus()

      await page.keyboard.down('Control')
      await page.keyboard.press('V')
      await page.keyboard.up('Control')

      // document.querySelector('input[placeholder="Rechercher sur leboncoin"]').value = a;
      // document.querySelector('input[placeholder="Rechercher sur leboncoin"]').click();
      // await page.type('input[placeholder="Rechercher sur leboncoin"]', process.env.KEYWORD, {delay: 500});
      // await page.evaluate((text) => { (document.querySelector('input[placeholder="Rechercher sur leboncoin"]')).value = text; }, process.env.KEYWORD);


      sleepFor(7000);

      await page.keyboard.press('Enter');

      // await page.click('.w-2xl > .fill-current');

      sleepFor(3000);
      //----------------------------------- Recherche----------------------------//




      // if (process.env.CATEGORY.includes("Maison & Jardin")) {

      //   //----------------------------------- FILTRES ----------------------------//
      //   await page.evaluate(() => {
      //     Array.from(document.querySelectorAll("Span"))
      //       .filter((li) => {
      //         return li.innerText == "Filtres"; // filter il for specific text
      //       })
      //       .forEach((element) => {
      //         if (element) element.click(); // click on il with specific text
      //       });
      //   });
      //   sleepFor(3000);

      //   await page.evaluate(() => {
      //     Array.from(document.querySelectorAll("Span"))
      //       .filter((li) => {
      //         return li.innerText == "Toutes catégories"; // filter il for specific text
      //       })
      //       .forEach((element) => {
      //         if (element) element.click(); // click on il with specific text
      //       });
      //   });
      //   sleepFor(3000);

      //   await page.evaluate(({ categorie }) => {
      //     Array.from(document.querySelectorAll("Span"))
      //       .filter((li) => {

      //         return li.innerText == categorie; // filter il for specific text
      //       })
      //       .forEach((element) => {
      //         if (element) element.click(); // click on il with specific text
      //       });
      //   }, { categorie });
      //   sleepFor(6000);


      //   await page.evaluate(({ SouCategorie }) => {
      //     Array.from(document.querySelectorAll("Span"))
      //       .filter((li) => {

      //         return li.innerText == SouCategorie; // filter il for specific text
      //       })
      //       .forEach((element) => {
      //         if (element) element.click(); // click on il with specific text
      //       });
      //   }, { SouCategorie });
      //   sleepFor(3000);


      //   // if (process.env.TYPEVENDEUR.includes("Professionnels")) {
      //   //   value = "pro"
      //   //   await page.waitForSelector('[value="pro"]');
      //   //   await page.click('[value="pro"]');
      //   // }

      //   sleepFor(3000);

      //   await page.waitForSelector('[aria-label="Rechercher"]:nth-child(2)');
      //   await page.click('[aria-label="Rechercher"]:nth-child(2)');

      //   sleepFor(3000);
      //   //----------------------------------- FILTRES ----------------------------//



      //   //CLIC ON PAGE//
      //   try {
      //     await page.$eval(
      //       'a[title="Page ' + randomPage + '"]',
      //       (elem) => {
      //         elem.click();
      //       }
      //     );
      //   } catch (err) {
      //     console.log("PAGE ALREADY CLICK ON");
      //   }
      //   sleepFor(3000);


      //   //CLIC ON PAGE//a[title="Page ' + randomPage + '"]


      //   const randNum = getRandomInt(1, 45)
      //   //CLIC ON DIV 

      //   const [buttonDiv] = await page.$x('//*[@id="mainContent"]/div[7]/div[3]/div[1]/div[1]/div[' + randNum + ']/a/div[2]');
      //   await buttonDiv.click();

      // }


      // if (process.env.CATEGORY.includes("Matériel professionnel")) {
      //   //----------------------------------- FILTRES ----------------------------//
      //   await page.evaluate(() => {
      //     Array.from(document.querySelectorAll("Span"))
      //       .filter((li) => {
      //         return li.innerText == "Filtres"; // filter il for specific text
      //       })
      //       .forEach((element) => {
      //         if (element) element.click(); // click on il with specific text
      //       });
      //   });
      //   sleepFor(3000);

      //   await page.evaluate(() => {
      //     Array.from(document.querySelectorAll("Span"))
      //       .filter((li) => {
      //         return li.innerText == "Toutes catégories"; // filter il for specific text
      //       })
      //       .forEach((element) => {
      //         if (element) element.click(); // click on il with specific text
      //       });
      //   });
      //   sleepFor(3000);

      //   await page.evaluate(({ categorie }) => {
      //     Array.from(document.querySelectorAll("Span"))
      //       .filter((li) => {

      //         return li.innerText == categorie; // filter il for specific text
      //       })
      //       .forEach((element) => {
      //         if (element) element.click(); // click on il with specific text
      //       });
      //   }, { categorie });
      //   sleepFor(6000);


      //   await page.evaluate(({ SouCategorie }) => {
      //     Array.from(document.querySelectorAll("Span"))
      //       .filter((li) => {

      //         return li.innerText == SouCategorie; // filter il for specific text
      //       })
      //       .forEach((element) => {
      //         if (element) element.click(); // click on il with specific text
      //       });
      //   }, { SouCategorie });
      //   sleepFor(3000);


      //   // if (process.env.TYPEVENDEUR.includes("Professionnels")) {
      //   // value = "pro"
      //   // await page.waitForSelector('[value="pro"]');
      //   // await page.click('[value="pro"]');
      //   // }

      //   sleepFor(3000);

      //   await page.waitForSelector('[aria-label="Rechercher"]:nth-child(2)');
      //   await page.click('[aria-label="Rechercher"]:nth-child(2)');

      //   sleepFor(3000);
      //   //----------------------------------- FILTRES ----------------------------//



      //   //CLIC ON PAGE//
      //   console.log("random page", 'a[title="Page ' + randomPage + '"]',)
      //   try {
      //     await page.$eval(
      //       'a[title="Page ' + randomPage + '"]',
      //       (elem) => {
      //         elem.click();
      //       }
      //     );
      //   } catch (err) {
      //     console.log("PAGE ALREADY CLICK ON");
      //   }

      //   sleepFor(3000);


      //   //CLIC ON PAGE//

      //   //CLIC ON DIV 
      //   const randNum = getRandomInt(1, 45);
      //   console.log('//*[@id="mainContent"]/div[7]/div[3]/div[1]/div[1]/div[' + randNum + ']/a/div')

      //   //*[@id="mainContent"]/div[7]/div[3]/div[1]/div[1]/div[1]/a
      //   const [buttonDiv] = await page.$x('//*[@id="mainContent"]/div[7]/div[3]/div[1]/div[1]/div[' + randNum + ']/a/div[2]/div[2]/div[2]');
      //   await buttonDiv.click();

      // }

      // if (process.env.CATEGORY.includes("Immobilier")) {
      //----------------------------------- FILTRES ----------------------------//


      sleepFor(3000);


      sleepFor(3000);
      //----------------------------------- FILTRES ----------------------------//



      //CLIC ON PAGE//
      console.log("random page", 'span[title="Page ' + randomPage + '"]',)
      try {
        await page.$eval(
          'a[title="Page ' + randomPage + '"]',
          (elem) => {
            elem.click();
          }
        );
      } catch (err) {
        console.log("CHANGE PAGE 1 FAILED");
      }

      sleepFor(3000);

      try {
        console.log('RANDOM PAGE', randomPage);
        await page.$eval(
          'span[title="Page ' + randomPage + '"]',
          (elem) => {
            elem.click();
          }
        );
      } catch (err) {
        console.log("CHANGE PAGE 2 FAILED");
      }

      sleepFor(15000);


      //CLIC ON PAGE//

      //CLIC ON DIV 
      // console.log('//*[@id="mainContent"]/div[7]/div[4]/div[1]/div[1]/div[' + randNumb + ']/a/div')
      const randNumb = getRandomInt(1, 35);

      let cards = await page.$$('[class^="styles_classifiedColumn__"] [class^="styles_adCard__"]');
      console.log('ALLACARDS', cards.length);
      console.log('randNumbrandNumb', cards);

      await cards[randNumb].click();




      
      sleepFor(7000);

      const xpathSignalerAnnonce = "//button[contains(text(), 'Signaler l’annonce')]";

      const buttonSignalerAnnonce = await page.$x(xpathSignalerAnnonce);
      if (buttonSignalerAnnonce.length > 0) {
        await buttonSignalerAnnonce[0].click();
      }


      sleepFor(3000);




      const xpath = "//label[contains(text(), 'Annonces incorrectes')]";

      const button = await page.$x(xpath);
      if (button.length > 0) {
        await button[0].click();
      }


      sleepFor(3000);

      const xpath2 = "//button[contains(text(), 'Continuer')]";
      const buttons = await page.$x(xpath2);
      if (buttons.length > 0) {
        await buttons[0].click();
      } else {
        // Handle the case where the button is not found
        console.error('Le bouton "Continuer" n\'a pas été trouvé');
      }
      sleepFor(3000);

      const xpathDuplicata = "//label[contains(text(), 'Duplicata')]";
      const buttonDuplicata = await page.$x(xpathDuplicata);
      if (buttonDuplicata.length > 0) {
        await buttonDuplicata[0].click();
      } else {
        // Handle the case where the button is not found
        console.error('Le bouton " n\'a pas été trouvé');

      }
      sleepFor(3000);


      const xpath4 = "//button[contains(text(), 'Continuer')]";
      const buttons3 = await page.$x(xpath4);
      if (buttons3.length > 0) {
        await buttons3[0].click();
      } else {
        // Handle the case where the button is not found
        console.error('Le bouton "Continuer" n\'a pas été trouvé');
      }

      sleepFor(3000);
// Assurez-vous de remplacer 'votreMessage' par le texte que vous voulez écrire.
var messageSignalement=[`Voici un exemple de message de signalement que vous pourriez utiliser pour signaler des professionnels postant plusieurs fois la même annonce sur Leboncoin :

---

Objet : Signalement de Multiplication d'Annonces Identiques par un Professionnel

Bonjour,

Je me permets de vous contacter pour signaler une pratique récurrente que j'ai observée sur votre plateforme, qui nuit à l'expérience utilisateur et à la fiabilité des annonces postées sur Leboncoin.

Il s'agit de HM RENOV 26, qui poste à plusieurs reprises la même annonce (ou des annonces très similaires) pour le(s) même(s) produit(s) ou service(s). Cette pratique, non seulement encombre les résultats de recherche avec des doublons, mais elle fausse également la perception de l'offre disponible et peut induire en erreur les utilisateurs de votre plateforme.



Je comprends que Leboncoin s'efforce de maintenir un environnement sûr et transparent pour ses utilisateurs, et je pense que l'attention portée à cette question contribuera grandement à cet objectif.

Je vous remercie par avance pour l'attention que vous porterez à ce signalement et reste disponible pour toute information complémentaire qui pourrait vous être utile.

Cordialement,

`,

"{Cette annonce|L'annonce en question} semble surgir {de manière récurrente|à maintes reprises} sur {le même compte|un même profil} ainsi que sur plusieurs autres comptes. Il est crucial de garder à l'esprit que cette situation suscite des doutes légitimes quant à son authenticité. Méfiance, car cela éveille des soupçons d'{arnaque|escroquerie} ! Il est impératif de rester vigilant face à ces {offres répétitives|annonces multiples}, car elles pourraient très bien dissimuler une {fraude|arnaque} sournoise. "

]

const randommessageSignalement = Math.floor(Math.random() * messageSignalement.length);


const message  = spin(messageSignalement[randommessageSignalement]);


// Remplacez 'Votre message ici' avec le texte que vous souhaitez saisir.

// Utilisez l'attribut aria-label pour créer l'XPath
const xpathMessae = "//textarea[@aria-label='Message']";

// Attendez que le textarea soit chargé
await page.waitForXPath(xpathMessae);

// Sélectionnez le textarea en utilisant XPath et tapez le message
const textareas = await page.$x(xpathMessae);
if (textareas.length > 0) {
  await textareas[0].type(message);
} else {
  console.error('Le textarea avec aria-label="Message" n\'a pas été trouvé.');
}

sleepFor(3000);


      const xpath3 = "//button[contains(text(), 'Continuer')]";
      const buttons2 = await page.$x(xpath3);
      if (buttons2.length > 0) {
        await buttons2[0].click();
      } else {
        // Handle the case where the button is not found
        console.error('Le bouton "Continuer" n\'a pas été trouvé');
      }



      



      //--------------------------------TYPE MESSAGE----------------------------------------//




      // if (process.env.TYPEVENDEUR.includes("Professionnels")) {

      // await page.$eval(
      //   'input[id="phone"]',
      //   (elem) => {
      //     elem.click();
      //   }
      // );

      // await page.keyboard.down('ControlLeft');
      // await page.keyboard.press('KeyA');
      // await page.keyboard.up('ControlLeft');

      // sleepFor(3000);

      // await page.keyboard.press('Backspace');
      // await page.keyboard.type(process.env.PHONE);


      sleepFor(3000);





      sleepFor(3000);


      sleepFor(3000);


      //
      sleepFor(6000);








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
        return;
        // let browserId = content.browserId;
        // return asyncWrapper(optionsStopProfile(browserId));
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

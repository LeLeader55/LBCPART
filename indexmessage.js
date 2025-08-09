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
async function normalizeWindow(page) {
  const session = await page.target().createCDPSession();
  const { windowId } = await session.send('Browser.getWindowForTarget');
  await session.send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'minimized' } })

  await session.send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'normal' } })

  await session.send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'maximized' } })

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


  //return new Promise((resolve, reject) => {
  let loop = async (puppeteerUrl, content, cities, times) => {
    console.log("LOOP", times);


    //(async () => {
    try {
        const pages = await browser.pages();
        const page = pages[0];


      console.log("LOOP", times, typeof times);

      if (times === "0" || times === 0) {
        console.log("END");


        await browser.close();
        await new Promise(resolve => setTimeout(resolve, 6000));

        return;
      }
      await new Promise(resolve => setTimeout(resolve, 6000));

      await normalizeWindow(page);

      await new Promise(resolve => setTimeout(resolve, 6000));

      await page.goto('https://www.leboncoin.fr/');

      await new Promise(resolve => setTimeout(resolve, 6000));


      await normalizeWindow(page);

      await page.bringToFront();

      await page.$eval(
        'img[alt="Logo"]',
        (elem) => {
          elem.click();
        }
      );

      await new Promise(resolve => setTimeout(resolve, 6000));

      try {
        await page.$eval(
          'button[id="didomi-notice-agree-button"]',
          (elem) => {
            elem.click();
          }
        );
      } catch (err) {
        console.log("NO DIDOMI NOTICE AGREE BUTTON");
      }

      await new Promise(resolve => setTimeout(resolve, 6000));

      const categorie = process.env.CATEGORY
      const SouCategorie = process.env.SOUSCATEGORY

      console.log(SouCategorie)



      await page.waitForSelector('[data-test-id="extendable-input"]');
      await page.click('[data-test-id="extendable-input"]');
      await new Promise(resolve => setTimeout(resolve, 6000));




      //----------------------------------- Recherche----------------------------//
      await page.$eval(
        'input[placeholder="Rechercher sur leboncoin"]',
        (elem) => {
          elem.click();
          elem.click({ clickCount: 3 })
        }
      );

      await page.keyboard.press('Backspace');

      await new Promise(resolve => setTimeout(resolve, 6000));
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


      await new Promise(resolve => setTimeout(resolve, 6000));

      await page.keyboard.press('Enter');

      // await page.click('.w-2xl > .fill-current');

      await new Promise(resolve => setTimeout(resolve, 4000));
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
      try {
        await page.waitForSelector('[title="Afficher tous les filtres"]');
        await page.click('[title="Afficher tous les filtres"]');
      } catch (err) {
        console.log("PAGE ALREADY CLICK ON");
      }
      await new Promise(resolve => setTimeout(resolve, 4000));

      await page.evaluate(() => {
        Array.from(document.querySelectorAll("Span"))
          .filter((li) => {
            return li.innerText == "Toutes catégories"; // filter il for specific text
          })
          .forEach((element) => {
            if (element) element.click(); // click on il with specific text
          });
      });
      await new Promise(resolve => setTimeout(resolve, 4000));

      await page.evaluate(({ categorie }) => {
        Array.from(document.querySelectorAll("Span"))
          .filter((li) => {

            return li.innerText == categorie; // filter il for specific text
          })
          .forEach((element) => {
            if (element) element.click(); // click on il with specific text
          });
      }, { categorie });
      await new Promise(resolve => setTimeout(resolve, 4000));


      await page.evaluate(({ SouCategorie }) => {
        Array.from(document.querySelectorAll("Span"))
          .filter((li) => {

            return li.innerText == SouCategorie; // filter il for specific text
          })
          .forEach((element) => {
            if (element) element.click(); // click on il with specific text
          });
      }, { SouCategorie });

      await new Promise(resolve => setTimeout(resolve, 4000));

      await page.evaluate(() => {
        Array.from(document.querySelectorAll("Div"))
          .filter((li) => {
            return li.innerText == "Particuliers"; // filter il for specific text
          })
          .forEach((element) => {
            if (element) element.click(); // click on il with specific text
          });
      });
      await new Promise(resolve => setTimeout(resolve, 4000));

      // if (process.env.TYPEVENDEUR.includes("Professionnels")) {
      //   value = "pro"
      //   await page.waitForSelector('[value="pro"]');
      //   await page.click('[value="pro"]');
      // }


      // await page.waitForSelector('[aria-labelledby="energy_rate-filter"]');
      // await page.click('[aria-labelledby="energy_rate-filter"]');

      // sleepFor(3000);

      // await page.waitForSelector('[value="f"]');
      // await page.click('[value="f"]');
      // sleepFor(3000);

      // await page.waitForSelector('[value="g"]');
      // await page.click('[value="g"]');
      // sleepFor(3000);

      // await page.waitForSelector('[aria-label="Valider"]');
      // await page.click('[aria-label="Valider"]');
      // sleepFor(3000);

      //IMMOBILIER
      // await page.waitForSelector('[aria-labelledby="real_estate_type-filter"] [value="5"]');
      // await page.click('[aria-labelledby="real_estate_type-filter"] [value="5"]');

      // sleepFor(3000);

      // await page.waitForSelector('[value="pro"]');
      // await page.click('[value="pro"]');

      //IMMOBILIER
      // sleepFor(3000);

      // await page.waitForSelector('[value="pro"]');
      // await page.click('[value="pro"]');

      await new Promise(resolve => setTimeout(resolve, 4000));
      try {
        await page.waitForSelector('[value="time,desc"]');
        await page.click('[value="time,desc"]');

      }
      catch (error) {
        console.log('NO PHONE / PART')
      }

      await new Promise(resolve => setTimeout(resolve, 4000));
      try {

        await page.waitForSelector('[aria-labelledby="square-filter"] [placeholder="Minimum"]');
        await page.type('[aria-labelledby="square-filter"] [placeholder="Minimum"]', "200");

      }
      catch (error) {
        console.log('NO PHONE / PART')
      }
      await new Promise(resolve => setTimeout(resolve, 4000));
      /*try {
        await page.waitForSelector('[id="energy_rate-filter"]');
        await page.click('[id="energy_rate-filter"]');

      }
      catch (error) {
        console.log('NO PHONE / PART')
      }*/
     /* try {
        await page.waitForSelector('button[value="e"]');
        await page.click('button[value="e"]');
        await page.click('button[value="f"]');
        await page.click('button[value="g"]');
        await page.click('button[value="v"]');

      }
      catch (error) {
        console.log('NO PHONE / PART')
      }*/
      try {

        await page.waitForSelector('[role="dialog"] footer button[aria-label="Valider"]');
        await page.click('[role="dialog"] footer button[aria-label="Valider"]');
      }
      catch (error) {
        console.log('NO PHONE / PART')
      }
      // BUREAUX ET COMMERCE FILTRE PAR "LOCATION"
      // await page.waitForSelector('[value="rent"]');
      // await page.click('[value="rent"]');


      await new Promise(resolve => setTimeout(resolve, 4000));
      try {

        await page.waitForSelector('[aria-label="Rechercher"]:nth-child(2)');
        await page.click('[aria-label="Rechercher"]:nth-child(2)');
      }
      catch (error) {
        console.log('NO PHONE / PART')
      }
      await new Promise(resolve => setTimeout(resolve, 4000));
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

      await new Promise(resolve => setTimeout(resolve, 4000));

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

      await new Promise(resolve => setTimeout(resolve, 14000));


      //CLIC ON PAGE//

      //CLIC ON DIV 
      // console.log('//*[@id="mainContent"]/div[7]/div[4]/div[1]/div[1]/div[' + randNumb + ']/a/div')
      const randNumb = getRandomInt(1, 35);

      let cards = await page.$$('[class^="styles_classifiedColumn__"] [class^="styles_adCard__"]');
      console.log('ALLACARDS', cards.length);
      console.log('randNumbrandNumb', cards);

      if (cards[randNumb]) {
        await cards[randNumb].click();
      }

      // CHECK IF MESS IS ALREADY SENT
      await page.waitForSelector('[class^="styles_wrapperBottom"] [class^="text-body-1"]');

      let element = await page.$('[class^="styles_wrapperBottom"] [class^="text-body-1"]')
      let siret = null;
      let accountName = null;
      if (element) {
        siret = await page.evaluate(el => el.textContent, element)
      }

      let element2 = await page.$('[class^="styles_wrapperBottom"] div:nth-child(2)  a:nth-child(1)')
      if (element2) {
        accountName = await page.evaluate(el => el.textContent, element2)
      }


    /*  fs.readFile('./SIRET.txt', async function (err, data) {
        if (err) throw err;
        const isSiretExists = !!siret && data.includes(siret);
        const isNameExists = !!accountName && data.includes(accountName);
        console.log('isSiretExists', isSiretExists, isNameExists)

        console.log('isSiretExists', siret, accountName)

        if (isSiretExists || isNameExists) {
          console.log('__________________________ SIRET ALREADY EXISTS _____________________________')
          return await loop(puppeteerUrl, content, cities, --times);
        } else {
          if (!isNameExists) {
            fs.appendFile('./SIRET.txt', accountName + '\n', function (err) {
              if (err) throw err;
              console.log('Saved!');

            });
          }
          if (!isSiretExists) {
            fs.appendFile('./SIRET.txt', siret + '\n', function (err) {
              if (err) throw err;
              console.log('Saved!');
            });
          }
        }
      });*/

      await new Promise(resolve => setTimeout(resolve, 4000));

      try {
        await page.waitForSelector('article [data-pub-id="adview_button_contact_contact"]');
        await page.$eval(
          'article [data-pub-id="adview_button_contact_contact"]',
          (elem) => {
            elem.click();
          }
        );
      } catch (err) {
        console.log("PAGE ALREADY CLICK ON");
      }
      await new Promise(resolve => setTimeout(resolve, 4000));

      try {
        await page.waitForSelector('article [data-pub-id="adview_button_contact_contact"]');
        await page.$eval(
          'article [data-pub-id="adview_button_contact_contact"]',
          (elem) => {
            elem.click();
          }
        );
      } catch (err) {
        console.log("PAGE ALREADY CLICK ON");
      }

      await new Promise(resolve => setTimeout(resolve, 14000));

      //--------------------------------TYPE MESSAGE----------------------------------------//

      try {


        await page.waitForSelector('input[id="name"]');
        // await page.$eval(
        //   'input[id="name"]',
        //   (elem) => {
        //     elem.click();
        //     elem.type("okokok")
        //   }
        // );
        const input = await page.$('input[id="name"]');
        await input.click({ clickCount: 3 })
        await input.type(process.env.NAME);

      } catch (err) {
        console.log("NO NAME");
      }

      await new Promise(resolve => setTimeout(resolve, 4000));

      try {
        const input = await page.$('input[id="email"]');
        await input.click({ clickCount: 3 })
        await input.type(process.env.EMAIL);
      } catch (err) {
        console.log("NO EMAIL");
      }



      // if (process.env.TYPEVENDEUR.includes("Professionnels")) {

      try {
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

        const input = await page.$('input[id="phone"]');
        await input.click({ clickCount: 3 })
        await input.type(process.env.PHONE);
      }
      catch (error) {
        console.log('NO PHONE / PART')
      }
      // }


      await new Promise(resolve => setTimeout(resolve, 4000));

      const input = await page.$('textarea[id="body"]');
      await input.click({ clickCount: 3 })

      await new Promise(resolve => setTimeout(resolve, 4000));

      // await page.keyboard.type(`Pour secteur INDUSTRIEL, AGRICOLE et TERTIAIRE

      // Renouveler vos éclairages extérieur de plus de 2 ans GRATUITEMENT

      // ● Matériel garantie 5 ans
      // ● Jusqu'à 80% de gain énergétique

      // Financé entiérement via le dispositif des certificats d'économies d'énergie (CEE).

      // Laissez moi vos coordonnées afin d'être rappelé`);

      // await page.keyboard.type(`💡 Vous avez une ENTREPRISE ? Vous disposez d'éclairage exterieur ? 💡

      // Remplacer n'importe quel éclairage EXTERIEUR de plus de 2 ans GRATUITEMENT

      // SANS AVANCE DE FRAIS

      // ● Garantie 5 ans
      // ● Jusqu'à 80% de gain énergétique

      // Financé entiérement via le dispositif des certificats d'économies d'énergie (CEE).

      // Laissez moi vos coordonnées afin d'être rappelé`);

      // /////////
      // 💡 Vous gérer une entreprise dans le milieu AGRICOLE ? Vous avez des éclairage exterieur dans le cadre de votre activité ? 💡

      // Remplacer n'importe quel éclairage EXTERIEUR de plus de 2 ans GRATUITEMENT
      // SANS AVANCE DE FRAIS

      // ● Garantie 5 ans
      // ● Jusqu'à 80% de gain énergétique

      // Contactez moi pour plus de renseignements
      //////////
      await input.type(`Bonjour,

      Je vous contacte car nous sommes une entreprise RGE spécialisée dans la Rénovation Energétique pour particuliers et professionnels, nous proposons des travaux 100% pris en charge.
      
      Nous recherchons de nouveaux collaborateurs, cela peut il vous intéresser ?`);
      // await input.type(`🏡💰 Vendez plus vite et à meilleur prix, sans avance de frais ! 💡🌱

      // Vous cherchez à accélérer vos ventes sans demander d'avance de frais à vos clients ? Découvrez comment nos rénovations énergétiques peuvent rendre vos biens immobiliers plus attractifs sur le marché, et tout cela sans frais initiaux pour vos clients.

      // Entreprise RGE, Nos travaux sont entièrement pris en charge, sans aucune avance de frais de la part de vos clients. Préparez-vous à des transactions fluides et des clients ravis !

      // Contactez-nous dès aujourd'hui pour une collaboration fructueuse et des ventes plus faciles !`);
      //       await input.type(`
      // Cher(e) Agent/Conseiller immobilier,

      // 🔍 **Opportunité unique pour vos clients et vos mandats** : Valorisez les biens sans frais via des rénovations énergétiques totalement financées par les gros pollueurs. Sans avance ni crédit pour le client final.

      // - **Valorisation Immédiate** : Boostez la valeur des propriétés, à coût nul pour les propriétaires.

      // - **Partenariat Exclusif** : Nous, mandataires d'artisans RGE, assurons qualité et financement. Les Artisans, avançant les fonds pour une amélioration DPE d'au moins 35%, seront remboursés après vérification. Ils n'ont donc aucun intérêt à rater un chantier. Votre réputation n'en sera que grandie à leurs yeux.

      // - **Commissions Accrues** : Augmentez vos commissions sur des biens valorisés et ouvrez-vous de nouvelles sources de revenus grâce à notre collaboration.

      // - **Engagement Écologique** : Affirmez votre position en tant qu'acteur écoresponsable du secteur immobilier.

      // 📈 **Avantages à Long Terme** :

      // - **Relance de Ventes** : Proposez cette valorisation à d'anciens clients, réactivant des opportunités.

      // - **Image de Marque** : Soyez perçu comme un conseiller innovant, engagé pour l'environnement.

      // Rejoignez-nous pour une révolution immobilière durable. 🌱

      // **Engageons-nous** pour un avenir prospère.

      // Cordialement,

      // Le Leader Environnement et son équipe
      // `),
      // await input.type(`🍀Vendez plus rapidement votre immeuble - Travaux de rénovation énergétique 100% pris en charge🍀

      // ❌Vous avez du mal à vendre votre immeuble ? Ou celui-ci a été bradé au niveau du tarif à cause de nombreux travaux à réaliser ?

      // Nous sommes une société RGE et nous pouvons prendre en charge un ensemble de travaux énergétiques vous permettant d'augmenter la note de votre DPE et de vendre plus facilement votre bien.
      // ✔️ Remplacement du système de chauffage
      // ✔️ Isolation complète
      // ✔️ Eau chaude sanitaire

      // UNIQUEMENT pour les immeubles :
      // - 2 appartements minimum
      // - Chauffage au FIOUL ou GAZ (Collectif ou individuel)
      // - Minimum 200M2

      // ✅TRAVAUX SANS AVANCE DE FRAIS
      // ✅100% pris en charge
      // ✅SOCIÉTÉ RGE

      // Contactez-nous par téléphone afin d'en savoir plus (notre téléphone est indiqué sur le formulaire)`);
      // await input.type(`🍀 Vendez plus rapidement votre LOCAL 🍀

      // - Plus value pour le batiment
      // - Argument supplémentaire pour vos clients

      // Batiment Intelligent, la GTB devient obligatoire à partir du 1er janvier 2025.

      // Batiment de plus de 3000 M2 ? Vous êtes éligible à la GTB (Gestion Technique du Bâtiment) TOTALEMENT PRIS EN CHARGE VIA LES CEE.

      // - Installation Rapide
      // - Permet de gérer les usages énergétiques 
      // - Permet de maîtrisez la performance énergétique des équipements CVC.

      // DISPOSITIF TOTALEMENT PRIS EN CHARGE via les CEE !

      // N'hésitez pas nous contacter pour plus de renseignements.

      // `);

      // await input.type(`🍀 Louer plus rapidement ce BATIMENT 🍀

      // DISPOSITIF TOTALEMENT PRIS EN CHARGE via les CEE ! Financez l'installation de votre GTB grâce au dispositif des CEE.
      // Optimiser, Gérez et Maitriser les dépenses énergétiques du BATIMENT !

      // ⚠️ La GTB devient obligatoire à partir du 1er janvier 2025.

      // Batiment de plus de 3000 M2 ? Vous êtes éligible à la GTB (Gestion Technique du Bâtiment).

      // - TOTALEMENT PRIS EN CHARGE sans avance de frais, Installation Rapide (1 journée).
      // - Permet de gérer les usages énergétiques 
      // - Permet de maîtrisez la performance énergétique des équipements CVC.

      // N'hésitez pas nous contacter pour plus de renseignements.

      // `);
      // await page.keyboard.type(`


      // Nous sommes une société RGE et nous pouvons prendre en charge un ensemble de travaux énergétiques vous permettant d'augmenter la note de votre DPE et de vendre plus facilement votre bien.

      // RESIDENTIEL • TERTIAIRE • INDUSTRIEL • SANTE

      // Travaux éligible :

      // ✔️ BAR TH 145 : Renovation énergétique pour IMMEUBLE ou COPRO
      // ✔️ FLOCAGE (Isolation plancher haut et/ou plancher bas)
      // ✔️ CALORIFUGEAGE / POINTS SINGULIERS
      // ✔️ LED : Remplacement luminaire exterieur (pour batiment rattaché à un SIRET uniquement)
      // ✔️ DESTRATIFICATEUR (uniquement pour batiment INDUSTRIEL)
      // ...

      // ✅ TRAVAUX SANS AVANCE DE FRAIS
      // ✅ 100% pris en charge
      // ✅ SOCIÉTÉ RGE

      // Contactez-nous par téléphone afin d'en savoir plus (numéro de téléphone dans le formulaire)
      // `);

      await new Promise(resolve => setTimeout(resolve, 4000));


      await new Promise(resolve => setTimeout(resolve, 4000));


      //
      await new Promise(resolve => setTimeout(resolve, 4000));







      await new Promise(resolve => setTimeout(resolve, 4000));

      try {
        await page.waitForSelector('[aria-label="Envoyer mon message"]');
        await page.click('[aria-label="Envoyer mon message"]');
      } catch (err) {
        console.log('PRO')
      }

      await new Promise(resolve => setTimeout(resolve, 4000));
      try {
        //--------------------------------TYPE MESSAGE----------------------------------------//
        await page.click('button a[href="/messages"]');
      } catch (err) {
        console.log('PRO')
      }
      await new Promise(resolve => setTimeout(resolve, 4000));


  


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
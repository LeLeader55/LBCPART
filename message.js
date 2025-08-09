const http = require("http");
const puppeteer = require("puppeteer");
const VIEWPORT = { width: 1920, height: 1080 };
const fs = require("fs");
const { Console } = require("console");
const open = require("open");
const fetch = require("node-fetch");
require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` })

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


  const browserURL = puppeteerUrl;


  sleepFor(10000);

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


    //(async () => {
    try {

      function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      const randomPage = getRandomInt(1, 1)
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

      sleepFor(5000);

      await page.goto('https://www.leboncoin.fr/');

      sleepFor(5000);

      const session = await page.target().createCDPSession();
      await session.send('Page.enable');
      await session.send('Page.setWebLifecycleState', { state: 'active' });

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

      await page.keyboard.type(process.env.KEYWORD);

      sleepFor(7000);


      await page.click('.w-2xl > .fill-current');

      sleepFor(3000);
      //----------------------------------- Recherche----------------------------





      //----------------------------------- FILTRES ----------------------------//

      console.log("test");
      await page.evaluate(() => {
        Array.from(document.querySelectorAll("Span"))
          .filter((li) => {
            return li.innerText == "Filtres"; // filter il for specific text
          })
          .forEach((element) => {
            if (element) element.click(); // click on il with specific text
          });
      });
      sleepFor(3000);

      await page.evaluate(() => {
        Array.from(document.querySelectorAll("Span"))
          .filter((li) => {
            return li.innerText == "Toutes catégories"; // filter il for specific text
          })
          .forEach((element) => {
            if (element) element.click(); // click on il with specific text
          });
      });
      sleepFor(3000);

      await page.evaluate(({ categorie }) => {
        Array.from(document.querySelectorAll("Span"))
          .filter((li) => {

            return li.innerText == categorie; // filter il for specific text
          })
          .forEach((element) => {
            if (element) element.click(); // click on il with specific text
          });
      }, { categorie });
      sleepFor(6000);


      await page.evaluate(({ SouCategorie }) => {
        Array.from(document.querySelectorAll("Span"))
          .filter((li) => {

            return li.innerText == SouCategorie; // filter il for specific text
          })
          .forEach((element) => {
            if (element) element.click(); // click on il with specific text
          });
      }, { SouCategorie });

      sleepFor(6000);


      if (process.env.TYPEVENDEUR.includes("Professionnels")) {
        value = "pro"
        await page.waitForSelector('[value="pro"]');
        await page.click('[value="pro"]');
      }


      sleepFor(3000);


      sleepFor(3000);

      await page.waitForSelector('[value="private"]');
      await page.click('[value="private"]');



      sleepFor(3000);

      await page.waitForSelector('[value="time,desc"]');
      await page.click('[value="time,desc"]');

      sleepFor(3000);

      await page.waitForSelector('[aria-label="Rechercher"]:nth-child(2)');
      await page.click('[aria-label="Rechercher"]:nth-child(2)');

      sleepFor(3000);
      //----------------------------------- FILTRES ----------------------------//



      //CLIC ON PAGE//
      console.log("random page", 'a[title="Page ' + randomPage + '"]',)
      try {
        await page.$eval(
          'a[title="Page ' + randomPage + '"]',
          (elem) => {
            elem.click();
          }
        );
      } catch (err) {
        console.log("PAGE ALREADY CLICK ON");
      }

      sleepFor(7000);


      //CLIC ON PAGE//

      //CLIC ON DIV 
      const randNumb = getRandomInt(1, 35);

      let [thread] = await page.$$('[class^="styles_classifiedColumn__"]');
      let cards = await thread.$$('[style^="grid-area:"]');
      console.log('ALLACARDS', cards.length);

      await cards[randNumb].click();
    //CLIC ON DIV 



      sleepFor(10000);

      await page.waitForSelector('article [data-pub-id="adview_button_contact_contact"]');
      await page.$eval(
        'article [data-pub-id="adview_button_contact_contact"]',
        (elem) => {
          elem.click();
        }
      );

      sleepFor(4000);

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
      

      //--------------------------------TYPE MESSAGE----------------------------------------//

      sleepFor(6000);
  /*    try {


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

        // sleepFor(4000);

        // await page.keyboard.down('ControlLeft');
        // await page.keyboard.press('KeyA');
        // await page.keyboard.up('ControlLeft');

        // sleepFor(3000);

        // await page.keyboard.press('Backspace');
        // await page.keyboard.type(process.env.NAME);
        // await inputF.click({ clickCount: 3 })

        // sleepFor(3000);

        // await page.keyboard.press('Backspace');
        // await page.keyboard.type(process.env.NAME);
        sleepFor(3000);
      } catch (err) {
        console.log("NO NAME");
      }


      try {
        const input = await page.$('input[id="email"]');
        await input.click({ clickCount: 3 })
        await input.type(process.env.EMAIL);
        // await page.$eval(
        //   'input[id="email"]',
        //   (elem) => {
        //     elem.click();
        //   }
        // );

        // await page.keyboard.down('ControlLeft');
        // await page.keyboard.press('KeyA');
        // await page.keyboard.up('ControlLeft');

        // sleepFor(3000);

        // await page.keyboard.press('Backspace');

        // sleepFor(3000);

        // await page.keyboard.type(process.env.EMAIL);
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
*/

      sleepFor(6000);

      const input = await page.$('textarea[id="body"]');
      await input.click({ clickCount: 3 })

      sleepFor(3000);

      await page.keyboard.press('Backspace');

      sleepFor(3000);
      sleepFor(3000);

      await input.type(`☘️ 100% GRATUIT : Rénovez votre logement

      Augmentez votre DPE et diminuez vos factures énergétiques grâce à des travaux d'amélioration énergétique pris en charge à 100%.
      
      N'attendez pas les obligations de mise aux normes énergétiques et agissez dès aujourd'hui, gratuitement.
      
      Nous sommes une société RGE et nous pouvons prendre en charge l'ensemble de vos travaux énergétiques, vous permettant ainsi d'améliorer la note de votre DPE.
      
      Travaux éligibles :
      
      ✔️ CHAUFFAGE: Climatisation réversible | Pompe à chaleur air eau | Poele à granules
      ✔️ Isolation murs exterieurs et interieurs | combles et sous sol | Fenêtres et portes
      ✔️ VMC DOUBLE FLUX
      
      ✅ TRAVAUX SANS AVANCE DE FRAIS
      ✅ 100% pris en charge
      ✅ SOCIÉTÉ RGE
      
      Contactez-nous par téléphone pour en savoir plus au  O7-8O-97-O7-93
      `);

      sleepFor(3000);

      sleepFor(6000);


      await page.waitForSelector('[aria-label="Envoyer mon message"]');
      await page.click('[aria-label="Envoyer mon message"]');


      sleepFor(10000);
      try {
        //--------------------------------TYPE MESSAGE----------------------------------------//
        await page.click('button a[href="/messages"]');
      } catch (err) {
        console.log('PRO')
      }
      sleepFor(8000);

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

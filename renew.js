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

      const randomPage = getRandomInt(1, 13)
      console.log("page", randomPage)
      //RANDOM VALUES

      const pages = await browser.pages();
      const page = pages[0];  
      const pause = process.env.PAUSE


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

        
     // PAGE ANNONCE----------------------------------//
      console.log("Etape: Sur la page d'annonce")


      const session = await page.target().createCDPSession();
      await session.send('Page.enable');
      await session.send('Page.setWebLifecycleState', {state: 'active'});
      
      await page.bringToFront();
      sleepFor(5000);
      
      await page.waitForSelector('[aria-label="Menu compte Pro"]');
      await page.click('[aria-label="Menu compte Pro"]');

      sleepFor(5000);
      await page.waitForSelector('[aria-label="Annonces"]');
      await page.click('[aria-label="Annonces"]');

      sleepFor(5000);
      sleepFor(5000);
      console.log("Etape: Sur la page d'annonce")
      // PAGE ANNONCE----------------------------------//

      

      const [linkHandler] = await page.$x("//span[contains(., 'Expirées')]");

      if (linkHandler) {
        await linkHandler.click();
     }

      //obtain text
      const text2 = await (await linkHandler.getProperty('textContent')).jsonValue()
      console.log("Text is: " + text2)

      let matches2 = text2.replace(/[^0-9]/g, "");

      console.log("nb annonces expirée ",matches2)
     
 
      // Si on a des annonces expirés
      for (let pas = 0; pas < matches2; pas++) {
        console.log('loop');
        sleepFor(7000)    

        if (pause.includes("TRUE")) { 
        // MISE EN PAUSE ANNONCE ----------------------------------//
        console.log("Etape: mise en pause des annonces")
  
        sleepFor(7000);
        await page.waitForSelector('a[href="/compte/pro/mon-activite"]');
  
        sleepFor(7000);
  
        await page.$eval('a[href="/compte/pro/mon-activite"]', (elem) => {
          elem.click();
        });
      
        sleepFor(5000);
  
        const [linkHandler2] = await page.$x("//span[contains(., 'En ligne')]");

        if (linkHandler2) {
          await linkHandler2.click();
       }
        
  
       
  
        //obtain text
        const text = await (await linkHandler2.getProperty('textContent')).jsonValue()
        console.log("Text is: " + text)
  
        let matches = text.replace(/[^0-9]/g, "");
  
        console.log("nb annonces en ligne",matches)
        sleepFor(5000);
  
        if(Number(matches)>0){
  
        await page.waitForSelector('[aria-label="Cocher toutes les annonces"]');
        await page.click('[aria-label="Cocher toutes les annonces"]');
        sleepFor(5000);
  
        await page.waitForSelector('xpath=//div[2]/button[2]');
        await page.click('xpath=//div[2]/button[2]');
        sleepFor(5000);
       
  
        console.log("Etape: Fin mise en pause des annonces")

        }

      }
        // MISE EN PAUSE ANNONCE ----------------------------------//

        // RENOUVELLEMENT

        sleepFor(5000);
        console.log("Etape: Renouvellement")
        
        
        sleepFor(3000);
        sleepFor(3000);
        sleepFor(3000);


        await page.evaluate(() => {
          Array.from(document.querySelectorAll("a"))
            .filter((li) => {
              return li.innerText == "Renouveler l’annonce"; // filter il for specific text
            })
            .forEach((element) => {
              if (element) element.click(); // click on il with specific text
            });
        });
        sleepFor(3000);     
        sleepFor(3000);


        
        await page.evaluate(() => {
          Array.from(document.querySelectorAll("Button"))
            .filter((li) => {
              return li.innerText == "Prolonger mon annonce"; // filter il for specific text
            })
            .forEach((element) => {
              if (element) element.click(); // click on il with specific text
            });
        });

        sleepFor(3000);    
        sleepFor(3000); 

        await page.evaluate(() => {
          Array.from(document.querySelectorAll("Button"))
            .filter((li) => {
              return li.innerText == "Prolonger sans booster mon annonce"; // filter il for specific text
            })
            .forEach((element) => {
              if (element) element.click(); // click on il with specific text
            });
        });

        sleepFor(3000); 
        
        sleepFor(7000);
        await page.waitForSelector('a[href="/compte/pro/mon-activite"]');

        sleepFor(7000);

        await page.$eval('a[href="/compte/pro/mon-activite"]', (elem) => {
          elem.click();
        });

        sleepFor(3000);     
        sleepFor(3000); 

        const [linkHandler3] = await page.$x("//span[contains(., 'Expirées')]");

        if (linkHandler3) {
          await linkHandler3.click();
       }




          
        console.log("Etape: Fin renouvellement")
        // RENOUVELLEMENT
   
        leepFor(70000);
    
       // Si on a des annonces expirés

      }  
     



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

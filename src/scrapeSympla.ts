import puppeteer from "puppeteer";
import fs from "fs";

const SYMPLA_URL_2024 =
  "https://www.sympla.com.br/eventos/belo-horizonte-mg/reveillon";
const SYMPLA_URL_2025 = [
  "https://www.sympla.com.br/eventos/belo-horizonte-mg/reveillon?c=em-alta&ordem=day_trending_score",
  "https://www.sympla.com.br/eventos/belo-horizonte-mg/reveillon?c=em-alta&ordem=day_trending_score&page=2",
];

const csvColumnNames: Record<string, string> = {
  title: "Nome",
  date: "Horário",
  location: "Local",
  link: "Link",
  prices: "Preços",
  open: "Algum Open",
  openBar: "Open Bar",
  openFood: "Open Food",
};

function convertToCSV(data: any[]): string {
  const headers = Object.keys(data[0]);

  const formatValue = (value: any): string => {
    if (Array.isArray(value)) {
      // Convert array to bullet-point list with newlines
      const listItems = value.map((item) => `• ${item}`).join("\n");
      // Wrap in quotes and escape any existing quotes
      return `"${listItems.replace(/"/g, '""')}"`;
    }

    // Handle regular values
    const stringValue = String(value);
    if (/[",\n\r]/.test(stringValue)) {
      return `"${stringValue.replace(/"/g, '""')}"`;
    }
    return stringValue;
  };

  const rows = data.map((row) =>
    headers.map((header) => formatValue(row[header])).join(","),
  );

  return [headers.join(","), ...rows].join("\n");
}

export async function scrappingSympla() {
  console.log("Hello, world!");

  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  // Navigate the page to a URL.
  await page.goto(SYMPLA_URL_2024);

  await page.waitForSelector("#event-card-500");

  const eventCards = await page.$$("#event-card-500 > div > div > a");
  // how to query select all children of the element
  console.log(eventCards.length);

  const links = [];
  for (const eventCard of eventCards) {
    links.push(await eventCard.evaluate((el) => el.href));
  }

  const data = [];
  try {
    for (const link of links) {
      console.log(link);
      await page.goto(link);
      const titleTag = await page.$$(".sc-983ba91-0.fypPvW");
      const title = await titleTag[0].evaluate((el) => el.textContent);
      console.log(title);

      const dateTag = await page.$$(".sc-983ba91-1.cZLMzD > p");
      const date = await dateTag[0].evaluate((el) => el.textContent);
      console.log(date);

      const locationTag = await page.$$(".sc-983ba91-1.cZLMzD > span > a");
      const location = await locationTag[0].evaluate((el) => el.textContent);
      console.log(location);

      await page.waitForSelector(".sc-792528c8-5.cBesFg");
      const priceTags = await page.$$(
        ".sc-792528c8-5.cBesFg > .sc-792528c8-3.gjYKlE",
      );
      const ticketType = await page.$$(".sc-792528c8-2.hRXjil");
      console.log(priceTags.length);
      const prices = [];

      // await new Promise((resolve) => setTimeout(resolve, 6000));
      for (let i = 0; i < priceTags.length; i++) {
        const price = await priceTags[i].evaluate((el) => el.textContent);
        const ticketName = await ticketType[i].evaluate((el) => el.textContent);
        prices.push(`${ticketName}: ${price}`);
      }

      data.push({
        [csvColumnNames.title]: title,
        [csvColumnNames.date]: date,
        [csvColumnNames.location]: location,
        [csvColumnNames.link]: link,
        [csvColumnNames.prices]: prices,
      });
      // break;
    }
  } catch (error) {
    console.error(error);
  }

  console.log(data);

  const csv = convertToCSV(data);
  fs.writeFileSync("./data.csv", csv);

  await browser.close();
}

export async function scrappingSympla2025() {
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
  });
  const page = await browser.newPage();

  const symplaPages = SYMPLA_URL_2025;

  const links = []; // Collect links instead of elements

  for (const symplaPage of symplaPages) {
    console.log(`Navigating to: ${symplaPage}`);
    await page.goto(symplaPage, { waitUntil: "networkidle2" });

    await page.waitForSelector(".ig8y7h0.ig8y7h2");

    // Get links immediately while elements are still connected
    const pageLinks = await page.evaluate(() => {
      const cards = document.querySelectorAll(".sympla-card.pn67h10.pn67h12");
      return Array.from(cards)
        .map((card) => card.getAttribute("href"))
        .filter((href) => href);
    });

    links.push(...pageLinks);
    console.log(`Found ${pageLinks.length} links on this page`);
  }

  console.log(`Total links collected: ${links.length}`);

  const data = [];
  try {
    for (const link of links) {
      console.log(link);
      await page.goto(link || "");
      const titleTag = await page.$$(".sc-57018dea-0.fVgDPM");
      const title = await titleTag[0].evaluate((el) => el.textContent);
      console.log(title);

      const pageContent = (await page.content()).toLowerCase();
      const openBar = pageContent.includes("open bar");
      const openFood = pageContent.includes("open food");
      const open = pageContent.includes("open");

      const dateTag = await page.$$(".sc-57018dea-1.fpNfmG > p");
      const date = await dateTag[0].evaluate((el) => el.textContent);
      console.log(date);

      const locationTag = await page.$$(".sc-57018dea-1.fpNfmG > span > a");
      const location = await locationTag[0].evaluate((el) => el.textContent);
      console.log(location);

      await page.waitForSelector(".sc-ef9ff8a8-10.fkZOyb");
      const priceTags = await page.$$(
        ".sc-ef9ff8a8-10.fkZOyb > .sc-21b27a39-0.bDpwmq",
      );
      const ticketType = await page.$$(".sc-21b27a39-3.hffVBQ");
      console.log(priceTags.length);
      const prices = [];

      // await new Promise((resolve) => setTimeout(resolve, 6000));
      for (let i = 0; i < priceTags.length; i++) {
        const price = await priceTags[i].evaluate((el) => el.textContent);
        const ticketName = await ticketType[i].evaluate((el) => el.textContent);
        prices.push(`${ticketName}: ${price}`);
      }

      data.push({
        [csvColumnNames.title]: title,
        [csvColumnNames.date]: date,
        [csvColumnNames.location]: location,
        [csvColumnNames.link]: link,
        [csvColumnNames.prices]: prices,
        [csvColumnNames.openBar]: openBar,
        [csvColumnNames.openFood]: openFood,
        [csvColumnNames.open]: open,
      });
      // break;
    }
  } catch (error) {
    console.error(error);
  }

  console.log(data);

  const csv = convertToCSV(data);
  fs.writeFileSync("./data2025.csv", csv);

  await browser.close();
}

import { Page } from "puppeteer";
import { SiteConfig } from "../config/sites";
import { Event } from "../models/event";
import { detectOpenFlags } from "../utils/openFlags";
import { launchBrowser } from "./browser";

export async function scrapeSympla(site: SiteConfig): Promise<Event[]> {
  const browser = await launchBrowser({ defaultViewport: site.browserDefaultViewport });
  const page = await browser.newPage();

  try {
    const links = await collectListingLinks(page, site);
    return await scrapeDetailPages(page, site, links);
  } finally {
    await browser.close();
  }
}

async function collectListingLinks(page: Page, site: SiteConfig): Promise<string[]> {
  const links: string[] = [];
  for (const url of site.listing.urls) {
    console.log(`Navigating to: ${url}`);
    if (site.listing.gotoWaitUntil) {
      await page.goto(url, { waitUntil: site.listing.gotoWaitUntil });
    } else {
      await page.goto(url);
    }
    await page.waitForSelector(site.listing.waitSelector);
    const pageLinks = await page.$$eval(site.listing.linkSelector, (els) =>
      els.map((el) => (el as HTMLAnchorElement).href).filter(Boolean),
    );
    links.push(...pageLinks);
    console.log(`Found ${pageLinks.length} links`);
  }
  console.log(`Total links collected: ${links.length}`);
  return links;
}

async function scrapeDetailPages(page: Page, site: SiteConfig, links: string[]): Promise<Event[]> {
  const events: Event[] = [];
  for (const link of links) {
    try {
      console.log(link);
      const event = await scrapeDetailPage(page, site, link);
      events.push(event);
    } catch (error) {
      console.error(`Failed to scrape ${link}:`, error);
    }
  }
  return events;
}

async function scrapeDetailPage(page: Page, site: SiteConfig, link: string): Promise<Event> {
  await page.goto(link);

  const title = await readText(page, site.detail.title);
  const date = await readText(page, site.detail.date);
  const location = await readText(page, site.detail.location);

  await page.waitForSelector(site.detail.priceWaitSelector);
  const priceValues = await page.$$eval(site.detail.priceValueSelector, (els) =>
    els.map((el) => el.textContent ?? ""),
  );
  const ticketNames = await page.$$eval(site.detail.ticketNameSelector, (els) =>
    els.map((el) => el.textContent ?? ""),
  );
  const prices = priceValues.map((p, i) => `${ticketNames[i] ?? ""}: ${p}`);

  const event: Event = { title, date, location, link, prices };
  if (site.captureOpenFlags) {
    const html = (await page.content()).toLowerCase();
    event.openFlags = detectOpenFlags(html);
  }
  return event;
}

async function readText(page: Page, selector: string): Promise<string> {
  const els = await page.$$(selector);
  if (!els.length) return "";
  return (await els[0].evaluate((el) => el.textContent)) ?? "";
}

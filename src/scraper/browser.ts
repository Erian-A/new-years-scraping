import puppeteer, { Browser } from "puppeteer";

export async function launchBrowser(opts: { defaultViewport?: null } = {}): Promise<Browser> {
  return puppeteer.launch({
    headless: false,
    defaultViewport: opts.defaultViewport,
  });
}

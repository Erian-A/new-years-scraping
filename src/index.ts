import { SITES } from "./config/sites";
import { writeCsv } from "./io/csv";
import { scrapeSympla } from "./scraper/sympla";

async function main(): Promise<void> {
  const yearArg = process.argv[2];
  const availableYears = Object.keys(SITES).map(Number);
  const year = yearArg ? Number(yearArg) : Math.max(...availableYears);
  const site = SITES[year];
  if (!site) {
    console.error(`No site config for year ${year}. Available: ${availableYears.join(", ")}`);
    process.exit(1);
  }

  const events = await scrapeSympla(site);
  const outputPath = `./data${year}.csv`;
  writeCsv(outputPath, events);
  console.log(`Wrote ${events.length} events to ${outputPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

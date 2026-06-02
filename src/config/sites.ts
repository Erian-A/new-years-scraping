export type SiteConfig = {
  year: number;
  listing: {
    urls: string[];
    waitSelector: string;
    linkSelector: string;
    gotoWaitUntil?: "load" | "domcontentloaded" | "networkidle0" | "networkidle2";
  };
  detail: {
    title: string;
    date: string;
    location: string;
    priceWaitSelector: string;
    priceValueSelector: string;
    ticketNameSelector: string;
  };
  captureOpenFlags: boolean;
  browserDefaultViewport?: null;
};

export const SITES: Record<number, SiteConfig> = {
  2024: {
    year: 2024,
    listing: {
      urls: ["https://www.sympla.com.br/eventos/belo-horizonte-mg/reveillon"],
      waitSelector: "#event-card-500",
      linkSelector: "#event-card-500 > div > div > a",
    },
    detail: {
      title: ".sc-983ba91-0.fypPvW",
      date: ".sc-983ba91-1.cZLMzD > p",
      location: ".sc-983ba91-1.cZLMzD > span > a",
      priceWaitSelector: ".sc-792528c8-5.cBesFg",
      priceValueSelector: ".sc-792528c8-5.cBesFg > .sc-792528c8-3.gjYKlE",
      ticketNameSelector: ".sc-792528c8-2.hRXjil",
    },
    captureOpenFlags: false,
  },
  2025: {
    year: 2025,
    listing: {
      urls: [
        "https://www.sympla.com.br/eventos/belo-horizonte-mg/reveillon?c=em-alta&ordem=day_trending_score",
        "https://www.sympla.com.br/eventos/belo-horizonte-mg/reveillon?c=em-alta&ordem=day_trending_score&page=2",
      ],
      waitSelector: ".ig8y7h0.ig8y7h2",
      linkSelector: ".sympla-card.pn67h10.pn67h12",
      gotoWaitUntil: "networkidle2",
    },
    detail: {
      title: ".sc-57018dea-0.fVgDPM",
      date: ".sc-57018dea-1.fpNfmG > p",
      location: ".sc-57018dea-1.fpNfmG > span > a",
      priceWaitSelector: ".sc-ef9ff8a8-10.fkZOyb",
      priceValueSelector: ".sc-ef9ff8a8-10.fkZOyb > .sc-21b27a39-0.bDpwmq",
      ticketNameSelector: ".sc-21b27a39-3.hffVBQ",
    },
    captureOpenFlags: true,
    browserDefaultViewport: null,
  },
};

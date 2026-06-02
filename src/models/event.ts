export type OpenFlags = {
  open: boolean;
  openBar: boolean;
  openFood: boolean;
};

export type Event = {
  title: string;
  date: string;
  location: string;
  link: string;
  prices: string[];
  openFlags?: OpenFlags;
};

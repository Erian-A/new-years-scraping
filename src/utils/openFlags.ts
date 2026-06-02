import { OpenFlags } from "../models/event";

export function detectOpenFlags(htmlLowerCase: string): OpenFlags {
  return {
    open: htmlLowerCase.includes("open"),
    openBar: htmlLowerCase.includes("open bar"),
    openFood: htmlLowerCase.includes("open food"),
  };
}

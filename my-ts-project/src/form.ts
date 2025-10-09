import { format, compareAsc } from "date-fns";
import { termsAndPhrases } from "./config";

format(new Date(2014, 1, 11), "MM/dd/yyyy");
//=> '02/11/2014'

function quartersStartOfYear(year: number): Date[] {
    return [
        new Date(year, 1, 1),
        new Date(year, 1, 4),
        new Date(year, 1, 7),    
        new Date(year, 1, 10),
    ]
}

type CompanyTime = {
    issuer_number: number;
    name_ENG: string;
    name_HEB: string;
    market_cap: number;
    year: number;
    quarter: number;
}

function toArray<T>(v: undefined | T | T[]): T[] {
  if (v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}


function getTheQuarter(date: Date): number {
    const quarters = quartersStartOfYear(date.getFullYear());
    for (var i = 0; i < quarters.length - 1; i++) {
        const currentQuarter = quarters[i];
        const nextQuarter = quarters[i + 1];
        if (currentQuarter && nextQuarter) {
            if (compareAsc(date, currentQuarter) === 1 && compareAsc(date, nextQuarter) === -1) {
                return i + 1;
            }
        }
    }
    return 0;
}

export interface SearchFormInput {
    companyName: string;
    language: "ENG" | "HEB";
    website: "MAGNA" | "MAYA";
    immidiate: boolean;
    category: string;
    year: number[];
    quarter: number[];
    reportType: "annual" | "quarterly";
}

export type SearchFormInputRaw = {
    companyName?: string;
    language?: string;
    website?: string;
    immidiate: boolean;
    category: string;
    year: number[];
    quarter: number[];
    reportType?: string;
};

export class SearchFormInputModel implements SearchFormInput {
  constructor(
    public companyName: string,
    public language: "ENG" | "HEB",
    public website: "MAGNA" | "MAYA",
    public immidiate: boolean,
    public category: string,
    public year: number[],
    public quarter: number[],
    public reportType: "annual" | "quarterly"
  ) {}

  static fromForm(body: SearchFormInputRaw): SearchFormInput {
    const compayName = (body.companyName ?? '').trim();
    const language = (body.language ?? 'ENG').trim() as "ENG" | "HEB";
    const website = (body.website ?? 'MAGNA').trim() as "MAGNA" | "MAYA";
    var category = (body.category ?? '').trim();
    if (category === undefined || category === null || category.length === 0) {
        category = "financialReport";
    }
    var immidiate = false;   
    if (category.includes("immidiate".toLowerCase())) {
         immidiate = true   
    }
    var year = toArray(body.year) ;
    if (year === undefined || null || year.length === 0) {
        year = [1, 2, 3, 4];
    }
    for (let i = 0; i < year.length; i++) {
        year[i] = Number(year[i]);
    }

    var quarter = toArray(body.quarter) ;
    if (quarter === undefined || null || quarter.length === 0) {
        quarter = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
    }
    for (let i = 0; i < quarter.length; i++) {
        quarter[i] = Number(quarter[i]);
    }
    console.log("quarters length is:  ", quarter.length);
    const reportType = (body.reportType ?? 'quarterly').trim() as "annual" | "quarterly";

    return new SearchFormInputModel(compayName, language, website, immidiate, category, year, quarter, reportType);
  }
}
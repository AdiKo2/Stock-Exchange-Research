import { SearchFormInput } from "../form";
import { magnaURl, termsAndPhrases } from "../config";
import { get } from "http";
import { getStartAndEndDate, formatDateToDDMMYYYY } from "../dates";
import { format } from "path";

const categories: Record<string, string> = { [termsAndPhrases.financial_report]: "2", [termsAndPhrases.immediate_report]: "11,62,72,73" };

interface magna_request {
    comapnyName: string;
    startDate: Date;
    endDate: Date;
    sub: number[];
}

function buildMagnaRequestCheckName(formInput: SearchFormInput): number {
    var BaseURL = new URL (formInput.language === "ENG" ? magnaURl.ENG : magnaURl.HEB);
    BaseURL.searchParams.append("q", formInput.companyName);
    //check if returned something
    return 1;

}

function buildMagnaRequest(formInput: SearchFormInput): URL {
    var BaseURL = formInput.language === "ENG" ? magnaURl.ENG : magnaURl.HEB;
    var finalUrl = `${BaseURL}?q=${encodeURIComponent(formInput.companyName)}`;
    
    if( formInput.year[0] == null || formInput.year[1] == null ) {
        throw new Error("Year and Quarter must be provided");
    }
    
    var StartAndEnd = getStartAndEndDate(formInput.year[0], 1, formInput.year[1], 4, formInput.immidiate);

    if (StartAndEnd == undefined) {
        throw new Error("Could not get start and end date");
    }

    var finalUrl = `${finalUrl}&fd=${encodeURIComponent(formatDateToDDMMYYYY(StartAndEnd.startDate))}`;
    
    if (termsAndPhrases.financial_report == formInput.category ) {
        var finalUrl = `${finalUrl}&sub=${encodeURIComponent(categories[termsAndPhrases.financial_report] || 2)}`;
    }
    
    

    return new URL(finalUrl);
}

export { categories, buildMagnaRequest };
export type { magna_request };

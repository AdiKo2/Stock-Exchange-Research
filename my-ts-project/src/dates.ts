import { start } from "repl";
// import { quarterStartAndFinishDates } from "./config";

interface startAndFinishDate {
    start_month: number;
    start_day: number;
    end_month: number;
    end_day: number;
}


const quarterStartAndFinishDates = new Map<number, startAndFinishDate>([
    [1, { start_month: 1, start_day: 1, end_month: 3, end_day: 31 }],
    [2, { start_month: 4, start_day: 1, end_month: 6, end_day: 30 }],
    [3, { start_month: 7, start_day: 1, end_month: 9, end_day: 30 }],
    [4, { start_month: 10, start_day: 1, end_month: 12, end_day: 31 }]
]);

const translate = (code: number) => quarterStartAndFinishDates.get(code) ?? "Unknown";

interface startAndEndDate {
    startDate: Date;
    endDate: Date;
}

function getQuarterDates (year: number, quarter: number): startAndEndDate | undefined {
    var startDate: Date;
    var endDate: Date;

    if (translate(quarter) == "Unknown") {
        return undefined;
    }
}

function checkQuarter(date: Date) : 1|2|3|4|0 {
    const month = date.getMonth() + 1; // getMonth() returns 0-11
    if (month >= 1 && month <= 3) return 1;
    if (month >= 4 && month <= 6) return 2;
    if (month >= 7 && month <= 9) return 3;
    if (month >= 10 && month <= 12) return 4;
    return 0;
}

function formatDateToDDMMYYYY(d: Date): string {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0"); // 0-based
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}


function getStartAndEndDate(yearStart: number, quarterStart: number, yearEnd: number, quarterEnd: number,  immidiate: boolean): startAndEndDate {
    if (quarterStart < 1 || quarterStart > 4 || quarterEnd < 1 || quarterEnd > 4) {
        throw new Error("Quarter must be between 1 and 4");
    } else if (yearStart < 2000 || yearStart > (new Date()).getFullYear() || yearEnd < 2000 || yearEnd > (new Date()).getFullYear()) {
        throw new Error("Year must be between 2000 and the current year");
    }
    var startDate: Date;
    var endDate: Date;

    if (yearStart > yearEnd || (yearStart === yearEnd && quarterStart < quarterEnd)) {
        throw new Error("Start date must be before end date");
    }
    startDate = new Date(yearStart, (translate(quarterStart) as startAndFinishDate).start_month - 1, (translate(quarterStart) as startAndFinishDate).start_day);
    endDate = new Date(yearEnd, (translate(quarterEnd) as startAndFinishDate).end_month - 1, (translate(quarterEnd) as startAndFinishDate).end_day);
   
    console.log(`Start Date: ${startDate}, End Date: ${endDate}`);
   
    return { startDate: startDate, endDate: endDate };
}

export { getStartAndEndDate, formatDateToDDMMYYYY, checkQuarter };
export type { startAndEndDate };
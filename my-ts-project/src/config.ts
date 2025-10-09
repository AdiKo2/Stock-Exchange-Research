const magnaURl = {
    "HEB": "https://www.magna.isa.gov.il",
    "ENG": "https://www.magna.isa.gov.il/Pages/default.aspx"
}

const termsAndPhrases = {
    financial_report: "financialReport",
    immediate_report: "immidiateReport",
    magna: "MAGNA",
    maya: "MAYA"
}

// const quarterStartAndFinishDates = {
//     1: { start_month: 1, start_day: 1, end_month: 3, end_day: 31 },
//     2: { start_month: 4, start_day: 1, end_month: 6, end_day: 30 },
//     3: { start_month: 7, start_day: 1, end_month: 9, end_day: 30 },
//     4: { start_month: 10, start_day: 1, end_month: 12, end_day: 31 }
// }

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


export { magnaURl, termsAndPhrases, quarterStartAndFinishDates };
import stockData from "../../data/stocks.json";
import etfData from "../../data/etfs.json";

export type FiscalYearKey = `fy${string}`;

export type FiscalYearSummary = {
  payoutCount: number;
  intervalLabel: string;
  totalDividendPercent: number;
  totalDividendPerShare: number;
};

export type Stock = {
  securityType: "company" | "etf";
  symbol: string;
  name: string;
  latestPrice: number;
  fiscalYearEndLabel: string;
  sourceAsOf: string;
  companyUrl: string;
  indexUrl: string;
  faceValue: number;
  faceValueSourceUrl: string;
  faceValueSourceAsOf: string;
  faceValueSourcePage: number;
  dividendPerShareBasis: "current-face-value";
  fiscalYears: number[];
  currentFiscalYear: number;
  summary: Record<FiscalYearKey, FiscalYearSummary>;
};

type SnapshotRecord = Omit<Stock, "securityType" | "dividendPerShareBasis">;

function toStock(record: SnapshotRecord, securityType: Stock["securityType"]): Stock {
  return {
    ...record,
    securityType,
    dividendPerShareBasis: "current-face-value",
    summary: record.summary as Record<FiscalYearKey, FiscalYearSummary>,
  };
}

export function getStocks(): Stock[] {
  return stockData
    .map((record) => toStock(record, "company"))
    .sort((a, b) => a.symbol.localeCompare(b.symbol));
}

export function getDividendSecurities(): Stock[] {
  return [
    ...getStocks(),
    ...etfData.map((record) => toStock(record, "etf")),
  ].sort((a, b) => a.symbol.localeCompare(b.symbol));
}

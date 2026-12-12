import type { Stock } from "@/lib/stocks";

type FaceValueStock = Pick<Stock, "securityType" | "faceValue" | "faceValueSourceUrl" | "faceValueSourceAsOf" | "faceValueSourcePage">;

export function FaceValueBadge({ stock }: { stock: FaceValueStock }) {
  const unitLabel = stock.securityType === "etf" ? "per ETF unit" : "per share";
  return (
    <a className="face-value-badge"
      href={`${stock.faceValueSourceUrl}#page=${stock.faceValueSourcePage}`}
      title={`Face value: Rs ${stock.faceValue} ${unitLabel} · Official PSX quotation, ${stock.faceValueSourceAsOf}, page ${stock.faceValueSourcePage}`}
      aria-label={`Face value Rs ${stock.faceValue} ${unitLabel}. View PSX source.`}
      target="_blank" rel="noreferrer">
      FV Rs {stock.faceValue}
    </a>
  );
}

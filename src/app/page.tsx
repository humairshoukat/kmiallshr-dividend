import { DividendDashboard } from "@/components/dividend-dashboard";
import { getDividendSecurities } from "@/lib/stocks";

export default function Home() {
  return <DividendDashboard stocks={getDividendSecurities()} />;
}

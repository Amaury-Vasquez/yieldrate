import clsx, { ClassValue } from "clsx";
import { Info } from "lucide-react";
import InvestmentGrowthChart from "./InvestmentGrowthChart";

interface ChartContainerProps {
  className?: ClassValue;
}

const ChartContainer = ({ className }: ChartContainerProps) => (
  <div className={clsx("card bg-base-100 shadow-xl w-full", className)}>
    <div className="card-body justify-center gap-8">
      <div className="flex flex-col gap-2">
        <h2 className="card-title text-xl md:text-2xl text-center block">
          Investment Growth Over Time
        </h2>
        <div className="flex items-center justify-center gap-2 text-sm text-base-content/70">
          <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
          <p>
            <span className="font-medium">Fixed Income</span> — Track how your
            investment grows month by month with an initial amount, monthly
            contributions, and a fixed interest rate. Compare up to 3
            investments side by side.
          </p>
        </div>
      </div>
      <InvestmentGrowthChart />
    </div>
  </div>
);

export default ChartContainer;

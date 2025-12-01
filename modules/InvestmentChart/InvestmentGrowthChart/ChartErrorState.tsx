import clsx from "clsx";
import { CHART_HEIGHT_CLASS } from ".";

interface ChartErrorStateProps {
  error: string;
}

const ChartErrorState = ({ error }: ChartErrorStateProps) => (
  <div
    className={clsx(
      CHART_HEIGHT_CLASS,
      "bg-error/10 rounded-lg flex items-center justify-center"
    )}
  >
    <p className="text-error text-center">
      Error calculating investments
      <br />
      <span className="text-sm">{error}</span>
    </p>
  </div>
);

export default ChartErrorState;

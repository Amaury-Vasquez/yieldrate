import clsx from "clsx";
import { CHART_HEIGHT_CLASS } from ".";

const ChartLoadingState = () => (
  <div
    className={clsx(
      CHART_HEIGHT_CLASS,
      "bg-base-200 rounded-lg flex items-center justify-center"
    )}
  >
    <p className="text-base-content/50 text-center">
      Calculating investments...
      <br />
      <span className="text-sm">Please wait</span>
    </p>
  </div>
);

export default ChartLoadingState;

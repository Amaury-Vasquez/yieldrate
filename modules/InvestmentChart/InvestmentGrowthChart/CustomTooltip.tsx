export interface DataPointMeta {
  value: number;
  valueWithoutCompound: number;
  previousCompoundGain: number;
}

export interface DataPoint {
  month: number;
  [key: string]: number | DataPointMeta;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
    dataKey: string;
    payload: DataPoint;
  }>;
  label?: number;
  showYears?: boolean;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

const formatPeriodLabel = (months: number, showYears: boolean) => {
  if (!showYears) {
    return `Month ${months}`;
  }

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (remainingMonths === 0) {
    return `Year ${years}`;
  }

  const monthLabel = remainingMonths === 1 ? "month" : "months";
  return `Year ${years}, ${remainingMonths} ${monthLabel}`;
};

const CustomTooltip = ({
  active,
  payload,
  label,
  showYears,
}: CustomTooltipProps) => {
  if (!active || !payload || payload.length === 0 || label === undefined)
    return null;

  return (
    <div className="bg-base-100 border border-base-300 rounded-lg p-3 shadow-lg">
      <p className="font-medium text-base-content mb-2">
        {formatPeriodLabel(label, showYears ?? false)}
      </p>
      {payload.map((entry) => {
        const meta = entry.payload[`${entry.dataKey}_meta`] as
          | DataPointMeta
          | undefined;
        const compoundGain = meta ? entry.value - meta.valueWithoutCompound : 0;

        return (
          <div key={entry.dataKey} className="mb-2 last:mb-0">
            <p className="font-medium" style={{ color: entry.color }}>
              {entry.name}
            </p>
            <div className="text-sm space-y-0.5 pl-2">
              <p>
                <span className="text-base-content/70">With interest:</span>{" "}
                <span className="font-medium">
                  {formatCurrency(entry.value)}
                </span>
              </p>
              {meta && (
                <>
                  <p>
                    <span className="text-base-content/70">
                      Without interest:
                    </span>{" "}
                    <span className="font-medium">
                      {formatCurrency(meta.valueWithoutCompound)}
                    </span>
                  </p>
                  <p>
                    <span className="text-base-content/70">
                      Interest earned:
                    </span>{" "}
                    <span className="font-medium text-success">
                      +{formatCurrency(compoundGain)}
                    </span>
                  </p>
                  {compoundGain - meta.previousCompoundGain > 0 && (
                    <p>
                      <span className="text-base-content/70">
                        {showYears ? "Annual gain" : "Monthly gain"}:
                      </span>{" "}
                      <span className="font-medium text-success">
                        +{formatCurrency(compoundGain - meta.previousCompoundGain)}
                      </span>
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CustomTooltip;

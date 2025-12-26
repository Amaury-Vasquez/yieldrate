import { Input, Select, SelectOption } from "amvasdev-ui";
import { CircleDollarSign, Tag, Timer, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { InvestmentParams, useInvestment } from "@/contexts/InvestmentContext";
import { monthsToRoundedYears } from "@/utils/timePeriod";
import {
  validateMonths,
  validateNonEmpty,
  validateNonNegative,
} from "@/utils/validations";

const COLOR_MAP: Record<string, string> = {
  primary: "oklch(55% 0.3 240)",
  secondary: "oklch(70% 0.25 200)",
  accent: "oklch(65% 0.25 160)",
  success: "oklch(65% 0.25 140)",
  warning: "oklch(80% 0.25 80)",
  error: "oklch(65% 0.3 30)",
};

interface InvestmentEditControlProps {
  onChange: (id: string, investment: Partial<InvestmentParams>) => void;
  investment: InvestmentParams;
  onValidationChange?: (id: string, isValid: boolean) => void;
}

const COLOR_OPTIONS: SelectOption[] = Object.keys(COLOR_MAP).map(
  (colorKey) => ({
    id: colorKey,
    text: colorKey,
    customContent: (
      <span className="w-full flex items-center gap-2 justify-between">
        {colorKey}
        <span
          className="size-4 rounded-sm"
          style={{ backgroundColor: COLOR_MAP[colorKey] }}
        />
      </span>
    ),
  })
);

const InvestmentEditControl = ({
  onChange,
  investment,
  onValidationChange,
}: InvestmentEditControlProps) => {
  const { clearLimitError, timePeriod } = useInvestment();
  const isYears = timePeriod === "years";
  const [errors, setErrors] = useState({
    label: "",
    months: "",
    initialAmount: "",
    monthlyContribution: "",
    annualInterestRate: "",
  });

  const handleLabelBlur = () => {
    const error = validateNonEmpty(investment.label);
    setErrors((prev) => ({ ...prev, label: error }));
  };

  const handleMonthsBlur = () => {
    const error = validateMonths(investment.months);
    setErrors((prev) => ({ ...prev, months: error }));
  };

  const handleInitialAmountBlur = () => {
    const error = validateNonNegative(
      investment.initialAmount,
      "Initial amount"
    );
    setErrors((prev) => ({ ...prev, initialAmount: error }));
  };

  const handleMonthlyContributionBlur = () => {
    const error = validateNonNegative(
      investment.monthlyContribution,
      "Monthly contribution"
    );
    setErrors((prev) => ({ ...prev, monthlyContribution: error }));
  };

  const handleAnnualInterestRateBlur = () => {
    const error = validateNonNegative(
      investment.annualInterestRate,
      "Annual interest rate"
    );
    setErrors((prev) => ({ ...prev, annualInterestRate: error }));
  };

  useEffect(() => {
    const isValid = Object.values(errors).every((error) => error === "");
    onValidationChange?.(investment.id, isValid);
  }, [errors, investment.id, onValidationChange]);

  return (
    <div
      className="flex flex-col border border-base-300 rounded-lg p-4 relative gap-4 w-full"
      id={`investment-form-${investment.id}`}
      onFocus={clearLimitError}
    >
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        <Input
          label="Investment name"
          id={`investment-name-${investment.id}`}
          value={investment.label}
          onChange={(e) =>
            onChange(investment.id, {
              label: e.currentTarget.value,
            })
          }
          onBlur={handleLabelBlur}
          leftIcon={<Tag size="14" />}
          errorMessage={errors.label}
        />
        <Input
          label={`Time period (${isYears ? "years" : "months"})`}
          type="number"
          id={`investment-months-${investment.id}`}
          value={
            isYears
              ? monthsToRoundedYears(investment.months)
              : investment.months
          }
          onChange={(e) => {
            const value = e.currentTarget.value;
            const numValue = value ? Number(value) : undefined;
            onChange(investment.id, {
              months: numValue
                ? isYears
                  ? numValue * 12
                  : numValue
                : undefined,
            });
          }}
          onBlur={handleMonthsBlur}
          leftIcon={<Timer size="14" />}
          errorMessage={errors.months}
        />
        <Input
          label="Initial amount ($)"
          type="number"
          id={`investment-initial-amount-${investment.id}`}
          value={investment.initialAmount}
          onChange={(e) => {
            const value = e.currentTarget.value;
            onChange(investment.id, {
              initialAmount: value ? Number(value) : undefined,
            });
          }}
          onBlur={handleInitialAmountBlur}
          leftIcon={<CircleDollarSign size="14" />}
          errorMessage={errors.initialAmount}
        />
        <Input
          label="Monthly contribution ($)"
          type="number"
          min="0"
          id={`investment-monthly-contribution-${investment.id}`}
          value={investment.monthlyContribution}
          onChange={(e) => {
            const value = e.currentTarget.value;
            onChange(investment.id, {
              monthlyContribution: value ? Number(value) : undefined,
            });
          }}
          onBlur={handleMonthlyContributionBlur}
          leftIcon={<CircleDollarSign size="14" />}
          errorMessage={errors.monthlyContribution}
        />
        <Input
          label="Annual interest rate (%)"
          type="number"
          id={`investment-annual-interest-rate-${investment.id}`}
          value={investment.annualInterestRate}
          onChange={(e) => {
            const value = e.currentTarget.value;
            onChange(investment.id, {
              annualInterestRate: value ? Number(value) : undefined,
            });
          }}
          onBlur={handleAnnualInterestRateBlur}
          leftIcon={<TrendingUp size="14" />}
          errorMessage={errors.annualInterestRate}
        />
        <Select
          id={`investment-color-${investment.id}`}
          label="Color"
          selectClassName="w-full [&>button]:capitalize"
          optionsClassName="capitalize"
          menuClassName="capitalize"
          value={
            COLOR_OPTIONS.find(
              (option) =>
                option.id === investment.color ||
                COLOR_MAP[option.id] === investment.color
            ) || COLOR_OPTIONS[0]
          }
          onChange={(selectedOption) =>
            onChange(investment.id, {
              color: COLOR_MAP[selectedOption.id],
            })
          }
          options={COLOR_OPTIONS}
        />
      </div>
    </div>
  );
};

export default InvestmentEditControl;

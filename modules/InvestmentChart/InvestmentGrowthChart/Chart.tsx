"use client";
import { useMemo } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { useDevice } from "@/contexts/DeviceContext";
import { useInvestment } from "@/contexts/InvestmentContext";
import { monthsToRoundedYears } from "@/utils/timePeriod";
import CustomTooltip, { DataPoint } from "./CustomTooltip";
import { CHART_HEIGHT_CLASS } from ".";

interface CustomLabelProps {
  x: number;
  y: number;
  value: number;
  index: number;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

const Chart = () => {
  const { renderedInvestments, chartType, calculatedData, timePeriod } =
    useInvestment();
  const { isMobile, isTablet } = useDevice();

  const showYears = timePeriod === "years";

  const chartData = useMemo(() => {
    if (!calculatedData || renderedInvestments.length === 0) {
      return [];
    }

    const maxMonths = Math.max(...renderedInvestments.map((inv) => inv.months));
    // When showing years, use the rounding rule to determine max periods
    const maxPeriods = showYears
      ? monthsToRoundedYears(maxMonths)
      : maxMonths;

    const data: DataPoint[] = [];
    // Track previous compound gains for each investment
    const previousCompoundGains: Record<string, number> = {};

    for (let period = 0; period <= maxPeriods; period++) {
      const month = showYears ? period * 12 : period;
      const dataPoint: DataPoint = { month };

      renderedInvestments.forEach((investment) => {
        const investmentData = calculatedData.investments[investment.id];
        // When showing years, determine the rounded year limit for this investment
        const investmentMaxMonth = showYears
          ? monthsToRoundedYears(investment.months) * 12
          : investment.months;

        if (month <= investmentMaxMonth) {
          // Use actual data if within the investment's adjusted range
          const dataMonth = Math.min(
            month,
            (investmentData?.monthlyData.length ?? 1) - 1
          );
          const monthData = investmentData?.monthlyData[dataMonth];
          if (monthData) {
            const currentCompoundGain =
              monthData.value - monthData.valueWithoutCompound;
            dataPoint[investment.id] = monthData.value;
            dataPoint[`${investment.id}_meta`] = {
              value: monthData.value,
              valueWithoutCompound: monthData.valueWithoutCompound,
              previousCompoundGain: previousCompoundGains[investment.id] ?? 0,
            };
            previousCompoundGains[investment.id] = currentCompoundGain;
          }
        } else if (investmentData) {
          // Use the last value at the rounded year limit
          const lastMonth = Math.min(
            investmentMaxMonth,
            investmentData.monthlyData.length - 1
          );
          const monthData = investmentData.monthlyData[lastMonth];
          const currentCompoundGain =
            (monthData?.value || 0) - (monthData?.valueWithoutCompound || 0);
          dataPoint[investment.id] = monthData?.value || 0;
          dataPoint[`${investment.id}_meta`] = {
            value: monthData?.value || 0,
            valueWithoutCompound: monthData?.valueWithoutCompound || 0,
            previousCompoundGain: previousCompoundGains[investment.id] ?? 0,
          };
          previousCompoundGains[investment.id] = currentCompoundGain;
        }
      });

      data.push(dataPoint);
    }

    return data;
  }, [renderedInvestments, calculatedData, showYears]);

  const maxMonths = useMemo(
    () => Math.max(...renderedInvestments.map((inv) => inv.months)),
    [renderedInvestments]
  );

  const maxPeriods = showYears ? monthsToRoundedYears(maxMonths) : maxMonths;

  const getTickInterval = () => {
    const multiplier = isMobile ? 2 : 1;

    if (showYears) {
      const years = maxPeriods;
      if (years > 20) return 5 * multiplier;
      if (years > 10) return 2 * multiplier;
      return Math.max(1, 1 * multiplier);
    }
    if (maxMonths < 5) return 1;
    if (maxMonths < 10) return 2 * multiplier;
    if (maxMonths < 20) return 4 * multiplier;
    return 6 * multiplier;
  };

  const tickInterval = getTickInterval();

  const formatXAxis = (value: number) => {
    if (showYears) {
      const year = Math.floor(value / 12);
      return `${year}`;
    }
    return `${value}`;
  };

  const renderCustomLabel = (props: CustomLabelProps) => {
    if (isMobile) return null;

    const { x, y, value, index } = props;
    const month = chartData[index]?.month || 0;

    const labelInterval = isTablet ? tickInterval * 2 : tickInterval;
    const shouldShowLabel = showYears
      ? month % (labelInterval * 12) === 0
      : month % labelInterval === 0;

    if (!shouldShowLabel) return null;

    return (
      <text
        x={x}
        y={y - 15}
        fill="currentColor"
        textAnchor="start"
        fontSize={isTablet ? 10 : 12}
        fontWeight="600"
      >
        {formatCurrency(value)}
      </text>
    );
  };

  const commonAxisProps = {
    xAxis: {
      dataKey: "month",
      tickFormatter: formatXAxis,
      interval: tickInterval - 1,
      tick: { fontSize: isMobile ? 10 : isTablet ? 11 : 12 },
      label: {
        value: showYears ? "Years" : "Months",
        position: "insideBottom" as const,
        offset: -5,
        fontSize: isMobile ? 11 : isTablet ? 12 : 14,
        fontWeight: 500,
        fill: "oklch(20% 0.05 240)",
      },
    },
    yAxis: {
      tickFormatter: formatCurrency,
      tick: { fontSize: isMobile ? 9 : isTablet ? 11 : 12 },
      label: isMobile
        ? undefined
        : {
            value: "Value ($)",
            angle: -90,
            position: "left" as const,
            offset: isTablet ? 20 : 30,
            fontSize: isTablet ? 12 : 14,
            fontWeight: 500,
            fill: "oklch(20% 0.05 240)",
          },
    },
    tooltip: {
      content: <CustomTooltip showYears={showYears} />,
    },
  };

  const chartMargins = isMobile
    ? { top: 5, right: 10, left: 15, bottom: 5 }
    : isTablet
      ? { top: 5, right: 20, left: 50, bottom: 5 }
      : { top: 5, right: 30, left: 70, bottom: 5 };

  // Height values matching CHART_HEIGHT_CLASS: h-72 (288px), md:h-80 (320px), lg:h-96 (384px)
  const chartHeight = isMobile ? 288 : isTablet ? 320 : 384;

  return (
    <div className={CHART_HEIGHT_CLASS}>
      <ResponsiveContainer width="100%" height={chartHeight}>
        {chartType === "line" ? (
          <LineChart data={chartData} margin={chartMargins}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis {...commonAxisProps.xAxis} />
            <YAxis {...commonAxisProps.yAxis} />
            <Tooltip {...commonAxisProps.tooltip} />
            <Legend
              wrapperStyle={{ bottom: -10 }}
              iconSize={isMobile ? 10 : 14}
            />
            {renderedInvestments.map((investment) => (
              <Line
                key={investment.id}
                type="monotone"
                dataKey={investment.id}
                name={investment.label}
                stroke={investment.color}
                strokeWidth={isMobile ? 1.5 : 2}
                dot={false}
                activeDot={{ r: isMobile ? 4 : 6 }}
              >
                {/* @ts-expect-error Type mismatch is intentional for custom label */}
                <LabelList content={renderCustomLabel} />
              </Line>
            ))}
          </LineChart>
        ) : (
          <BarChart data={chartData} margin={chartMargins}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis {...commonAxisProps.xAxis} />
            <YAxis {...commonAxisProps.yAxis} />
            <Tooltip {...commonAxisProps.tooltip} />
            <Legend
              wrapperStyle={{ bottom: -10 }}
              iconSize={isMobile ? 10 : 14}
            />
            {renderedInvestments.map((investment) => (
              <Bar
                key={investment.id}
                dataKey={investment.id}
                name={investment.label}
                fill={investment.color}
              >
                {/* @ts-expect-error Type mismatch is intentional for custom label */}
                <LabelList content={renderCustomLabel} position="top" />
              </Bar>
            ))}
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;

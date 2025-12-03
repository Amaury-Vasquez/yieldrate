"use client";
import dynamic from "next/dynamic";
import { useInvestment } from "@/contexts/InvestmentContext";
import ChartLoadingState from "./ChartLoadingState";
import EmptyChartState from "./EmptyChartState";

export const CHART_HEIGHT_CLASS = "w-full h-72 md:h-80 lg:h-96";

const Chart = dynamic(() => import("./Chart"), {
  ssr: false,
  loading: () => <ChartLoadingState />,
});

const ChartErrorState = dynamic(() => import("./ChartErrorState"), {
  ssr: false,
  loading: () => <ChartLoadingState />,
});

const InvestmentGrowthChart = () => {
  const {
    renderedInvestments,
    calculatedData,
    isCalculating,
    calculationError,
  } = useInvestment();

  if (renderedInvestments.length === 0 || !calculatedData) {
    return <EmptyChartState />;
  }

  if (isCalculating) {
    return <ChartLoadingState />;
  }

  if (calculationError) {
    return <ChartErrorState error={calculationError} />;
  }

  return <Chart />;
};

export default InvestmentGrowthChart;

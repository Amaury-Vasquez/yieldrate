"use client";
import { Button } from "amvasdev-ui";
import clsx from "clsx";
import { Plus } from "lucide-react";
import { INVESTMENT_CONTROLS_ID } from "@/constants/sections";
import { useSectionScroll } from "@/hooks/useSectionScroll";
import { CHART_HEIGHT_CLASS } from ".";

const EmptyChartState = () => {
  const scrollToSection = useSectionScroll();

  return (
    <div
      className={clsx(
        CHART_HEIGHT_CLASS,
        "bg-base-200 rounded-lg flex items-center justify-center flex-col gap-6"
      )}
    >
      <p className="text-base-content/50 text-center h-fit flex-none">
        No investments to display
        <br />
        <span className="text-sm">
          Add an investment and click <br />
          &quot;Show Yield Rate&quot;
        </span>
      </p>
      <Button
        variant="primary"
        size="md"
        onClick={() => scrollToSection(INVESTMENT_CONTROLS_ID)}
        aria-label="Add investment to chart"
      >
        <Plus className="w-4 h-4" />
        Add Investment
      </Button>
    </div>
  );
};

export default EmptyChartState;

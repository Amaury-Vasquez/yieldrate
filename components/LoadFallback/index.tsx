import clsx, { ClassValue } from "clsx";

interface LoadFallbackProps {
  className?: ClassValue;
}

const LoadFallback = ({ className }: LoadFallbackProps) => (
  <div className={clsx("p-4 flex items-center justify-center", className)}>
    <span className="loading loading-sm loading-spinner" />
  </div>
);

export default LoadFallback;

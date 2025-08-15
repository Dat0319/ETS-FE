import { CommonProps } from "@/types/common";
import { cn } from "@utils/cn";
import { Loader } from "lucide-react";
import type { ElementType } from "react";
import { forwardRef } from "react";

export interface SpinnerProps extends CommonProps {
  color?: string;
  enableTheme?: boolean;
  indicator?: ElementType;
  isSpinning?: boolean;
  size?: string | number;
}

const Spinner = forwardRef((props: SpinnerProps, ref) => {
  const {
    className,
    color,
    enableTheme = true,
    indicator: Component = Loader,
    isSpinning = true,
    size = 20,
    style,
    ...rest
  } = props;

  const spinnerColor = color || (enableTheme && `gray-500`);

  const spinnerStyle = {
    height: size,
    width: size,
    ...style,
  };

  const spinnerClass = cn(
    isSpinning && "animate-spin",
    spinnerColor && `text-${spinnerColor}`,
    className,
  );

  return (
    <Component
      ref={ref}
      style={spinnerStyle}
      className={spinnerClass}
      {...rest}
    />
  );
});

Spinner.displayName = "Spinner";

export default Spinner;

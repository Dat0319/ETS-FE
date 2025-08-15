import React, { forwardRef, JSX, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import s from "./Button.module.css";

import { createVariant } from "@/utils/cn";
import Spinner from "../Spinner";

type SizeButton = "normal" | "small" | "compact";
type ButtonStatus =
  | "primary"
  | "primary-outline"
  | "info"
  | "success"
  | "danger"
  | "success-outline"
  | "danger-outline"
  | "plain"
  | "custom"
  | "default";

export type ButtonProps = JSX.IntrinsicElements["button"] &
  React.PropsWithChildren<{
    size?: SizeButton;
    status?: ButtonStatus;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    loading?: boolean;
  }>;

const baseStyles =
  "inline-flex items-center justify-center rounded font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-2";
const constantStyleSize = {
  normal: "h-[48px] text-[16px] leading-5 min-w-[100px] md:min-w-[128px]",
  small: "h-[40px] text-base leading-5 min-w-[100px] md:min-w-[128px]",
  compact: "h-[36px] text-[14px] leading-5 min-w-[100px] md:min-w-[120px]",
};
const constantStyleStatus = {
  primary: "bg-[#4486D0] text-white hover:bg-opacity-85 active:bg-opacity-90",
  "primary-outline":
    "bg-white text-[#34A4F9] hover:bg-[#34A4F910] border border-[#34A4F9]",
  success: "bg-[#4CAF50] text-white hover:bg-[#4CAF5095] active:bg-opacity-95",
  "success-outline":
    "bg-white border border-[#4CAF50] text-[#4CAF50] hover:bg-[#4CAF50] hover:bg-opacity-10",
  danger: "bg-[#F44336] text-white hover:bg-opacity-85 active:bg-opacity-90",
  info: "border-none text-white bg-[#4099FF] cursor-pointer h-9 rounded hover:bg-opacity-85",
  "danger-outline":
    " border border-[#F44336] text-[#F44336] bg-white hover:bg-opacity-5 bg-white hover:bg-[#F44336]",
  plain: "text-app-blue",
  default: "border border-[#CED4DA] hover:bg-slate-50",
  custom: "",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      size = "compact",
      status = "custom",
      leftIcon,
      rightIcon,
      children,
      disabled,
      className,
      loading,
      ...rest
    },
    ref,
  ) => {
    const getVariant = createVariant(baseStyles, constantStyleStatus);

    const isPressed = !disabled && !loading;
    return (
      <button
        ref={ref}
        role="button"
        aria-pressed={isPressed ? "true" : "false"}
        className={twMerge(
          "rounded flex gap-1 justify-center items-center",
          getVariant(status),
          constantStyleSize[size],
          isPressed && s.ripple,
          className,
        )}
        disabled={!isPressed}
        {...rest}
      >
        {loading && <Spinner />}
        {leftIcon}
        {children}
        {rightIcon}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;

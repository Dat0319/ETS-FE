import Input, { InputProps } from "@/components/design/Input";
import { Eye, EyeOff } from "lucide-react";
import type { ElementType, MouseEvent } from "react";
import { forwardRef, useState } from "react";

interface PasswordInputProps extends InputProps {
  onVisibleChange?: (visible: boolean) => void;
}

const PasswordInput = forwardRef<
  ElementType | HTMLInputElement,
  PasswordInputProps
>((props, ref) => {
  const { onVisibleChange, ...rests } = props;
  const [pwInputType, setPwInputType] = useState("password");

  const onPasswordVisibleClick = (e: MouseEvent<HTMLSpanElement>) => {
    e.preventDefault();
    const nextValue = pwInputType === "password" ? "text" : "password";
    setPwInputType(nextValue);
    onVisibleChange?.(nextValue === "text");
  };
  return (
    <Input
      {...rests}
      ref={ref}
      type={pwInputType}
      suffix={
        <span
          className="cursor-pointer text-[#B3B3B3]"
          onClick={onPasswordVisibleClick}
        >
          {pwInputType === "password" ? <Eye /> : <EyeOff />}
        </span>
      }
    />
  );
});
PasswordInput.displayName = "PasswordInput";
export default PasswordInput;

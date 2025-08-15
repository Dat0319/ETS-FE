import { cn } from "@/utils/cn";
import { X } from "lucide-react";
import Button, { ButtonProps } from "../design/Button/Button";

type Props = {
  text?: string;
} & ButtonProps;

const CancelBtn = ({ text = "Hủy", className, ...rest }: Props) => {
  return (
    <Button
      className={cn("bg-[#CED4DA] text-white hover:bg-opacity-90", className)}
      {...rest}
      leftIcon={<X width={14} />}
    >
      {text}
    </Button>
  );
};

export default CancelBtn;

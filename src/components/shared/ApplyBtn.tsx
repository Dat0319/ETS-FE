import { cn } from "@/utils/cn";
import { Check } from "lucide-react";
import Button, { ButtonProps } from "../design/Button/Button";

type Props = {
  text?: string;
} & ButtonProps;

const ApplyBtn = ({ text = "Áp dụng", className, ...rest }: Props) => {
  return (
    <Button
      status="primary"
      className={cn(className)}
      {...rest}
      leftIcon={<Check width={14} />}
    >
      {text}
    </Button>
  );
};

export default ApplyBtn;

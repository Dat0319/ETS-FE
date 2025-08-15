import DateTimeIcon from "@/assets/icon/DateTimeIcon";
import { cn } from "@utils/cn";
import { vi } from "date-fns/locale/vi";
import React from "react";
import DatePicker, { DatePickerProps, registerLocale } from "react-datepicker";

registerLocale("vi", vi);

type Props = {
  className?: string;
  variant?: "outlined" | "standard";
};
const DateInputPicker: React.FC<DatePickerProps & Props> = ({
  className,
  variant = "outlined",
  ...rest
}) => {
  const classInput = variant === "outlined" ? "input" : "input-line";
  return (
    <div className={cn("relative", className)}>
      <DatePicker
        {...rest}
        dateFormat="dd/MM/yyyy"
        showMonthDropdown={true}
        showYearDropdown={true}
        locale="vi"
        className={"relative pr-4 " + classInput}
        popperClassName="z-50"
      ></DatePicker>
      <span className="absolute top-1/2 right-2 -translate-y-1/2">
        <DateTimeIcon />
      </span>
    </div>
  );
};

export default DateInputPicker;

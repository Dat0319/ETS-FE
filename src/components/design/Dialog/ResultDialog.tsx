import { CheckCircle2, XCircle } from "lucide-react";
import * as React from "react";

import { cn } from "@/utils/cn";
import { DialogTitle } from "@radix-ui/react-dialog";
import Button from "../Button/Button";
import { Dialog, DialogContent } from "./Dialog";

export type ResultType = "success" | "danger";

interface ResultDialogProps {
  isOpen: boolean;
  onClose: () => void;
  type: ResultType;
  title?: string;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  closeOnOutsideClick?: boolean;
  autoClose?: boolean;
  autoCloseDelay?: number;
  successText?: string;
  dangerText?: string;
}

const icons: Record<ResultType, typeof CheckCircle2> = {
  success: CheckCircle2,
  danger: XCircle,
};

const colors = {
  success: "#4CAF50",
  danger: "#F44336",
};
const content = {
  success: {
    desc: "Bạn đã xoá thông tin thành công!",
    btnTitle: "Đã hiểu",
  },
  danger: {
    desc: "Không thành công, vui lòng kiểm tra lại!",
    btnTitle: "Thử lại",
  },
};

export default function ResultDialog({
  isOpen,
  onClose,
  type,
  closeOnOutsideClick = true,
  autoClose = false,
  autoCloseDelay = 5000,
  successText = "Thành công",
  dangerText = "Thất bại",
}: ResultDialogProps) {
  const Icon = icons[type];
  const _color = colors[type];
  const _content = content[type];
  const _text = type === "success" ? successText : dangerText;
  React.useEffect(() => {
    if (autoClose && isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, autoCloseDelay);

      return () => clearTimeout(timer);
    }
  }, [autoClose, autoCloseDelay, isOpen, onClose]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className={cn("w-96 pt-10 pb-8")}
        style={{
          borderBottom: `3px solid ${_color}`,
        }}
        closeOnOutsideClick={closeOnOutsideClick}
      >
        <DialogTitle className="hidden">Notification</DialogTitle>
        <div className="flex flex-col justify-center items-center">
          <Icon size={80} color={_color} />
          {_text && <p className="text-base text-center mt-5">{_text}</p>}

          <Button
            onClick={onClose}
            status={type}
            className={cn("rounded-full mt-4")}
          >
            {_content.btnTitle}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

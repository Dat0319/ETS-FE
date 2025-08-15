import ApplyBtn from "@/components/shared/ApplyBtn";
import CancelBtn from "@/components/shared/CancelBtn";
import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./Dialog";
import ResultDialog, { ResultType } from "./ResultDialog";

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onConfirm: () => Promise<any>;
  description?: string;
  titleIcon?: React.ReactElement;
  title: string;
  confirmText?: string;
  cancelText?: string;
  closeOnOutsideClick?: boolean;
  isLoading?: boolean;
}

type ResultDialogProps = {
  isShow: boolean;
  type: ResultType | null;
};

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  titleIcon,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  closeOnOutsideClick = true,
  isLoading = false,
}: ConfirmDialogProps) {
  const [result, setResult] = React.useState<ResultDialogProps>({
    type: "danger",
    isShow: false,
  });
  const onCloseResult = () => {
    setResult({ type: null, isShow: false });
  };
  const handleOnConfirm = () => {
    onConfirm()
      .then(() => {
        setResult({
          type: "success",
          isShow: true,
        });
      })
      .catch(() => {
        setResult({ type: "danger", isShow: true });
      })
      .finally(() => {
        onClose();
      });
  };
  return (
    <>
      {result.type && result.isShow && (
        <ResultDialog
          onClose={onCloseResult}
          isOpen={result.isShow}
          // autoClose
          type={result.type as ResultType}
        />
      )}

      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent closeOnOutsideClick={closeOnOutsideClick}>
          <DialogHeader>
            <DialogTitle className="flex gap-x-1 items-center">
              {titleIcon && titleIcon}
              <span>{title}</span>
            </DialogTitle>
          </DialogHeader>
          <div className="px-5">{description && <p>{description}</p>}</div>
          <DialogFooter>
            <CancelBtn
              disabled={isLoading}
              onClick={onClose}
              title={cancelText}
            />
            <ApplyBtn
              onClick={handleOnConfirm}
              disabled={isLoading}
              loading={isLoading}
              title={confirmText}
            />
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

import { TrashIcon } from "@/assets/icon/components";
import Button from "@/components/design/Button/Button";
import ConfirmDialog from "@/components/design/Dialog/ConfirmDiaglog";
import { useState } from "react";

const DeleteBtn = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleConfirm = () =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        reject(true);
      }, 1000);
    }).finally(() => setIsOpen(false));
  const onClosed = () => {
    setIsOpen(false);
  };
  return (
    <>
      <Button
        status="danger-outline"
        leftIcon={<TrashIcon width={16} strokeWidth={1} />}
        onClick={() => setIsOpen(true)}
      >
        Xóa
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        onClose={onClosed}
        onConfirm={handleConfirm}
        description="Bạn chắc chắn muốn xoá thông tin này?"
        title="Xác nhận xóa"
        titleIcon={<TrashIcon width={16} strokeWidth={1} />}
      />
    </>
  );
};

export default DeleteBtn;

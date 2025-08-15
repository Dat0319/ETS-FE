import CheckDoneIcon from "@/assets/icon/CheckDoneIcon";
import FailedIcon from "@/assets/icon/FailedIcon";
import { useBoolean } from "@/hooks/useBoolean";
import { forwardRef, useImperativeHandle } from "react";
import Modal, { ModalHandle } from "../design/Modal/Modal";

type Props = {
  description?: string | JSX.Element;
  status?: "success" | "error";
};

const NotifyModal = forwardRef<ModalHandle, Props>((props, ref) => {
  const { description, status } = props;
  const {
    value: isOpenSuccessModal,
    setFalse: onCloseSuccessModal,
    setTrue: onOpenSuccessModal,
  } = useBoolean(false);

  useImperativeHandle(ref, () => {
    return {
      open: onOpenSuccessModal,
      close: onCloseSuccessModal,
    };
  }, [onOpenSuccessModal, onCloseSuccessModal]);

  return (
    <Modal
      className="py-7"
      size="sx"
      isOpen={isOpenSuccessModal}
      onClose={onCloseSuccessModal}
    >
      <div className="flex flex-col items-center justify-center">
        {status === "success" ? (
          <CheckDoneIcon />
        ) : (
          status === "error" && <FailedIcon />
        )}

        <p className="text-sm text-black mt-2">{description}</p>
      </div>
    </Modal>
  );
});

NotifyModal.displayName = "NotifyModal";
export default NotifyModal;

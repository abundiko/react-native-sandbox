import { useEffect, useState } from "react";

export type AppModalRef = {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  openModal: () => void;
  closeModal: () => void;
};

export type AppModalRefProps = {
  onClose?: () => void;
};

export function useAppModal(props?: AppModalRefProps): AppModalRef {
  const { onClose } = props ?? {};
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };
  const closeModal = () => {
    setIsOpen(false);
  };

  const m = { isOpen, setOpen: setIsOpen, openModal, closeModal };

  useEffect(() => {
    if (!isOpen) onClose?.();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);
  return m;
}

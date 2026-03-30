import React from "react";
import ReactDOM from "react-dom";
import EditEmployerInfo from "../Form/EditEmployerInfo"
import styles from "./EditEmployerModal.module.css";

interface EditEmployerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const EditEmployerModal: React.FC<EditEmployerModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  if (!isOpen) return null;

  const handleSuccess = () => {
    onSuccess();
    onClose();
  };

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          ✕
        </button>
        <EditEmployerInfo onSuccess={handleSuccess} onCancel={onClose} />
      </div>
    </div>,
    document.body
  );
};

export default EditEmployerModal;
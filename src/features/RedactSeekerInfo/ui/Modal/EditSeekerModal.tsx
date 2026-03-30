import React from 'react';
import ReactDOM from 'react-dom';
import EditSeekerInfo from "../Form/RedactUserForm";
import styles from './EditSeekerModal.module.css';

interface EditSeekerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const EditSeekerModal: React.FC<EditSeekerModalProps> = ({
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
        <EditSeekerInfo onSuccess={handleSuccess} onCancel={onClose} />
      </div>
    </div>,
    document.body
  );
};

export default EditSeekerModal;
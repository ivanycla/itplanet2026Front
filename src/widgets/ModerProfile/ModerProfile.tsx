import React, { useState } from 'react';
import ProfileInfoBlock from "../../entites/EmployerInfo/ui/ProfileInfoBlock";
import CreateVacationModal from '../../features/CreateVacationForm/ui/CreateVacationForm';
import EditEmployerModal from '../../features/RedactEmployerInfo/ui/EditEmployerModal/EditEmployerModa';
import EmployerVacationOtclickList from '../../features/EmployerVacationOtklickList/ui/EmployerVacationOtklickList';
import MyVacationList from '../../features/MyVacationList/ui/MyVacationList';

const ModerProfile = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [profileRefresh, setProfileRefresh] = useState(0);

  const handleOpenCreate = () => setIsCreateModalOpen(true);
  const handleCloseCreate = () => setIsCreateModalOpen(false);
  const handleOpenEdit = () => setIsEditModalOpen(true);
  const handleCloseEdit = () => setIsEditModalOpen(false);
  const handleEditSuccess = () => setProfileRefresh(prev => prev + 1);

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
        <button
          onClick={handleOpenEdit}
          style={{
            backgroundColor: '#f1f5f9',
            color: '#1e293b',
            border: '1px solid #e2e8f0',
            borderRadius: '40px',
            padding: '0.5rem 1.2rem',
            cursor: 'pointer',
            fontSize: '0.9rem',
          }}
        >
          ✎ Редактировать профиль
        </button>
      </div>
      <ProfileInfoBlock refreshKey={profileRefresh} />
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button
          onClick={handleOpenCreate}
          style={{
            backgroundColor: '#249af3',
            color: 'white',
            border: 'none',
            borderRadius: '40px',
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          Создать вакансию
        </button>
        <MyVacationList/>
        <EmployerVacationOtclickList/>
      </div>
      <CreateVacationModal
        isOpen={isCreateModalOpen}
        onClose={handleCloseCreate}
        onSuccess={handleEditSuccess}
      />
      <EditEmployerModal
        isOpen={isEditModalOpen}
        onClose={handleCloseEdit}
        onSuccess={handleEditSuccess}
      />
    </div>
  );
};

export default ModerProfile;
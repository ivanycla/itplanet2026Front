import React, { useState } from "react";
import UserInfo from "../../entites/UserInfo/ui/UserInfo";
import EditSeekerModal from "../../features/RedactSeekerInfo/ui/Modal/EditSeekerModal";
import VacationApplySeekerList from "../../features/VacationApplySeekerList/ui/VacationApplySeekerLits";
import FavoritesList from "../../features/Favorites/ui/FavoritesList";
import SearchFriendsModal from "../../features/SearchFirend/ui/SearchFriendModal";
import FriendsList from "../../features/Friends/ui/FriendsList";



const UserProfile = () => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleOpenEdit = () => setIsEditModalOpen(true);
  const handleCloseEdit = () => setIsEditModalOpen(false);
  const handleEditSuccess = () => setRefreshKey((prev) => prev + 1);

  const handleOpenSearch = () => setIsSearchModalOpen(true);
  const handleCloseSearch = () => setIsSearchModalOpen(false);

  return (
    <div style={{ padding: "0 2rem 2rem 2rem", maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem", marginBottom: "1rem" }}>
        <button
          onClick={handleOpenSearch}
          style={{
            backgroundColor: "#f1f5f9",
            color: "#1e293b",
            border: "1px solid #e2e8f0",
            borderRadius: "40px",
            padding: "0.5rem 1.2rem",
            cursor: "pointer",
            fontSize: "0.9rem",
          }}
        >
          🔍 Найти друзей
        </button>
        <button
          onClick={handleOpenEdit}
          style={{
            backgroundColor: "#f1f5f9",
            color: "#1e293b",
            border: "1px solid #e2e8f0",
            borderRadius: "40px",
            padding: "0.5rem 1.2rem",
            cursor: "pointer",
            fontSize: "0.9rem",
          }}
        >
          ✎ Редактировать профиль
        </button>
      </div>

      <UserInfo key={refreshKey} />

      <div style={{ marginTop: "1.5rem" }}>
        <VacationApplySeekerList />
      </div>

          <div style={{ marginTop: "1.5rem" }}>
        <FriendsList />
      </div>
      <div style={{ marginTop: "2rem" }}>
        <FavoritesList />
      </div>

      <EditSeekerModal
        isOpen={isEditModalOpen}
        onClose={handleCloseEdit}
        onSuccess={handleEditSuccess}
      />
      <SearchFriendsModal
        isOpen={isSearchModalOpen}
        onClose={handleCloseSearch}
      />
    </div>
  );
};

export default UserProfile;
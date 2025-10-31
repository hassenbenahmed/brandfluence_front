"use client";

import { useState } from "react";
import CategoriesTable from "@/components/admin/CategoriesTable";
import CategoryModal from "@/components/admin/CategoryModal";
import { Category } from "@/services/categoryService";

export default function CategoriesAdminPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleEdit = (category: Category) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setSelectedCategory(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedCategory(null);
  };

  const handleSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div style={pageStyles}>
      <div style={headerStyles}>
        <div>
          <h1 style={titleStyles}>Gestion des Catégories</h1>
          <p style={descriptionStyles}>
            Créez, modifiez et gérez toutes les catégories de votre plateforme
          </p>
        </div>
      </div>

      <div style={contentStyles}>
        <CategoriesTable
          onEdit={handleEdit}
          onCreateClick={handleCreate}
          refreshTrigger={refreshTrigger}
        />
      </div>

      <CategoryModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSuccess={handleSuccess}
        category={selectedCategory}
      />
    </div>
  );
}

const pageStyles: React.CSSProperties = {
  minHeight: "100vh",
  background: "#f3f4f6",
  padding: "24px",
};

const headerStyles: React.CSSProperties = {
  marginBottom: "28px",
};

const titleStyles: React.CSSProperties = {
  fontSize: "26px",
  fontWeight: "700",
  color: "#111827",
  margin: "0 0 8px 0",
};

const descriptionStyles: React.CSSProperties = {
  fontSize: "15px",
  color: "#6b7280",
  margin: "0",
};

const contentStyles: React.CSSProperties = {
  maxWidth: "1400px",
};

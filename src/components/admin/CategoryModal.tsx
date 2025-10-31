"use client";

import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import {
  categoryService,
  Category,
  CreateCategoryInput,
  UpdateCategoryInput,
} from "@/services/categoryService";
import { Button } from "@/components/ui/button";
import styles from "./CategoryModal.module.css";

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  category?: Category | null;
}

export default function CategoryModal({
  isOpen,
  onClose,
  onSuccess,
  category,
}: CategoryModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    isActive: true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        description: category.description || "",
        isActive: category.isActive,
      });
    } else {
      setFormData({
        name: "",
        description: "",
        isActive: true,
      });
    }
    setError(null);
  }, [category, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (category) {
        // Update
        const input: UpdateCategoryInput = {
          id: category.id,
          ...formData,
        };
        await categoryService.updateCategory(input);
      } else {
        // Create
        const input: CreateCategoryInput = {
          name: formData.name,
          description: formData.description,
          isActive: formData.isActive,
        };
        await categoryService.createCategory(input);
      }
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            {category ? "Modifier la catégorie" : "Créer une catégorie"}
          </h2>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            className={styles.closeBtn}
          >
            <X size={20} />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {error && (
            <div className={styles.error}>
              <span>⚠️</span>
              {error}
            </div>
          )}

          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Nom de la catégorie <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Ex: Technologie, Mode, Beauté..."
              className={styles.input}
              disabled={loading}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="description" className={styles.label}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Décrivez brièvement cette catégorie..."
              className={styles.textarea}
              rows={4}
              disabled={loading}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className={styles.checkbox}
                disabled={loading}
              />
              <span>Activer cette catégorie</span>
            </label>
            <p className={styles.hint}>
              Les catégories désactivées ne seront pas visibles publiquement
            </p>
          </div>

          <div className={styles.footer}>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className={styles.spinnerSmall}></span>
                  {category ? "Modification..." : "Création..."}
                </>
              ) : (
                <>{category ? "Modifier" : "Créer"}</>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

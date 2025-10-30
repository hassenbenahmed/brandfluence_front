"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Info,
} from "lucide-react";
import {
  categoryService,
  Category,
} from "@/services/categoryService";
import { Button } from "@/components/ui/button";
import styles from "./CategoriesTable.module.css";

interface CategoriesTableProps {
  onEdit?: (category: Category) => void;
  onCreateClick?: () => void;
  refreshTrigger?: number;
}

export default function CategoriesTable({
  onEdit,
  onCreateClick,
  refreshTrigger,
}: CategoriesTableProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const pageSize = 10;

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const variables: any = {
        first: pageSize,
        offset: (currentPage - 1) * pageSize,
        order_by: "-created",
      };

      if (searchTerm) {
        variables.name_Istartswith = searchTerm;
      }

      if (filterStatus !== "all") {
        variables.is_active = filterStatus === "active";
      }

      const data = await categoryService.getAllCategories(variables);
      setCategories(data.edges.map((edge) => edge.node));
      setTotalCount(data.totalCount);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchTerm, filterStatus]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories, refreshTrigger]);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (value: string) => {
    setFilterStatus(value);
    setCurrentPage(1);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(categories.map((cat) => cat.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectOne = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedIds);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedIds(newSelected);
  };

  const handleDelete = async (id: string) => {
    if (
      window.confirm("Êtes-vous sûr de vouloir supprimer cette catégorie ?")
    ) {
      try {
        await categoryService.deleteCategory(id);
        fetchCategories();
      } catch (error) {
        alert("Erreur lors de la suppression");
      }
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const totalPages = Math.ceil(totalCount / pageSize);
  const startItem = totalCount > 0 ? (currentPage - 1) * pageSize + 1 : 0;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  return (
    <div className={styles.container}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchSection}>
          <div className={styles.searchBox}>
            <Search size={20} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>

        <div className={styles.actionSection}>
          <div className={styles.filterBox}>
            <Filter size={16} />
            <select
              value={filterStatus}
              onChange={(e) => handleFilterChange(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="all">Tous</option>
              <option value="active">Actif</option>
              <option value="inactive">Inactif</option>
            </select>
          </div>

          <Button variant="outline" size="sm" className={styles.filterBtn}>
            <Filter size={16} />
            Filter
          </Button>

          <Button onClick={onCreateClick} size="sm" className={styles.createBtn}>
            <Plus size={18} />
            Create
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.checkboxCol}>
                <input
                  type="checkbox"
                  checked={
                    categories.length > 0 &&
                    selectedIds.size === categories.length
                  }
                  onChange={(e) => handleSelectAll(e.target.checked)}
                />
              </th>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className={styles.loadingCell}>
                  <div className={styles.spinner}></div>
                </td>
              </tr>
            ) : categories.length === 0 ? (
              <tr>
                <td colSpan={7} className={styles.emptyCell}>
                  Aucune catégorie trouvée
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.id} className={styles.row}>
                  <td className={styles.checkboxCol}>
                    <input
                      type="checkbox"
                      checked={selectedIds.has(category.id)}
                      onChange={(e) =>
                        handleSelectOne(category.id, e.target.checked)
                      }
                    />
                  </td>
                  <td className={styles.idCol}>{category.id}</td>
                  <td className={styles.nameCol}>{category.name}</td>
                  <td className={styles.descriptionCol}>
                    <div
                      className={styles.descriptionTooltip}
                      title={category.description}
                    >
                      <Info size={18} className={styles.infoIcon} />
                      {category.description && (
                        <span className={styles.descriptionPreview}>
                          Description
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`${styles.statusBadge} ${
                        category.isActive ? styles.active : styles.inactive
                      }`}
                    >
                      {category.isActive ? "✓" : "○"}
                    </span>
                  </td>
                  <td className={styles.dateCol}>
                    {formatDate(category.created)}
                  </td>
                  <td className={styles.actionsCol}>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onEdit && onEdit(category)}
                      title="Modifier"
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleDelete(category.id)}
                      title="Supprimer"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Pagination */}
      <div className={styles.footer}>
        <div className={styles.paginationInfo}>
          Affichage {startItem} - {endItem} sur {totalCount}
        </div>
        <div className={styles.paginationControls}>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={18} />
            Précédent
          </Button>
          <span className={styles.pageNumber}>
            Page {currentPage} sur {totalPages || 1}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage >= totalPages || totalPages === 0}
          >
            Suivant
            <ChevronRight size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  Plus,
  Edit2,
  Trash2,
  UploadCloud,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Category } from "@/types/database";
import { saveCategory, deleteCategory } from "@/lib/data/store-data";
import { uploadStoreImage, deleteStoreImage } from "@/lib/supabase/storage";
import { ProductImagePlaceholder } from "@/components/common/image-placeholder";

export function CategoriesManager({
  initialCategories,
}: {
  initialCategories: Category[];
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [editingCategory, setEditingCategory] =
    useState<Partial<Category> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleOpenAdd = () => {
    setUploadError(null);
    setEditingCategory({
      name: "",
      slug: "",
      description: "",
      image_url: "",
      is_active: true,
      display_order: categories.length + 1,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cat: Category) => {
    setUploadError(null);
    setEditingCategory({ ...cat });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete category "${name}"?`)) {
      await deleteCategory(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleUploadImage = async (file: File | undefined) => {
    if (!file || !editingCategory) return;
    setUploadError(null);
    setIsUploading(true);
    const { url, error } = await uploadStoreImage(file, "categories");
    if (error) {
      setUploadError(error);
    } else if (url) {
      setEditingCategory({ ...editingCategory, image_url: url });
    }
    setIsUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleRemoveCoverImage = async () => {
    if (!editingCategory?.image_url) return;
    await deleteStoreImage(editingCategory.image_url);
    setEditingCategory({ ...editingCategory, image_url: "" });
  };

  const handleSave = async () => {
    if (!editingCategory?.name) return;
    try {
      const saved = await saveCategory(editingCategory);
      if (editingCategory.id) {
        setCategories((prev) =>
          prev.map((c) => (c.id === saved.id ? saved : c))
        );
      } else {
        setCategories((prev) => [...prev, saved]);
      }
      setIsModalOpen(false);
    } catch (err: any) {
      setUploadError(err?.message || "Failed to save category.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-secondary shadow-sm">
        <div>
          <h2 className="font-serif text-lg font-bold text-primary">
            Store Categories
          </h2>
          <p className="text-xs text-muted-foreground">
            Manage product collections, descriptions, and upload cover images.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-primary-800 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4 text-accent" /> Add Category
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white rounded-2xl border border-secondary shadow-sm overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-video w-full bg-secondary">
                {cat.image_url ? (
                  <Image
                    src={cat.image_url}
                    alt={cat.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <ProductImagePlaceholder label="Upload Cover Photo" />
                )}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[10px] font-bold px-2 py-0.5 rounded shadow-sm text-primary">
                  Order: #{cat.display_order}
                </div>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-base font-bold text-charcoal">
                    {cat.name}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      cat.is_active
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {cat.is_active ? "Active" : "Hidden"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground font-mono">
                  /category/{cat.slug}
                </p>
                <p className="text-xs text-charcoal/80 line-clamp-2">
                  {cat.description || "No description provided."}
                </p>
              </div>
            </div>

            <div className="p-4 border-t border-secondary bg-secondary/20 flex justify-end gap-2">
              <button
                onClick={() => handleOpenEdit(cat)}
                className="p-1.5 text-charcoal/70 hover:text-primary transition-colors text-xs font-semibold flex items-center gap-1"
              >
                <Edit2 className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                onClick={() => handleDelete(cat.id, cat.name)}
                className="p-1.5 text-muted-foreground hover:text-red-600 transition-colors text-xs font-semibold flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Dialog for Category Add/Edit */}
      {isModalOpen && editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <h3 className="font-serif text-lg font-bold text-primary pb-3 border-b border-secondary">
              {editingCategory.id ? "Edit Category" : "New Category"}
            </h3>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-charcoal">Category Name</label>
                <input
                  type="text"
                  required
                  value={editingCategory.name || ""}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      name: e.target.value,
                      slug:
                        editingCategory.id
                          ? editingCategory.slug
                          : e.target.value
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, "-"),
                    })
                  }
                  className="w-full px-3 py-2 border border-secondary rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-charcoal">Slug</label>
                  <input
                    type="text"
                    required
                    value={editingCategory.slug || ""}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        slug: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-secondary rounded-lg font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-charcoal">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingCategory.display_order ?? 1}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        display_order: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 border border-secondary rounded-lg"
                  />
                </div>
              </div>

              {/* Category Image Upload */}
              <div className="space-y-2">
                <label className="font-bold text-charcoal block">
                  Category Cover Image
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  onChange={(e) => handleUploadImage(e.target.files?.[0])}
                  className="hidden"
                />
                {editingCategory.image_url ? (
                  <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-secondary bg-secondary">
                    <Image
                      src={editingCategory.image_url}
                      alt="Cover preview"
                      fill
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={handleRemoveCoverImage}
                      className="absolute top-2 right-2 bg-red-600 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow"
                    >
                      <Trash2 className="w-3 h-3" /> Remove
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-4 border-2 border-dashed border-[#D4B98A] rounded-xl bg-[#FBF7F0] hover:bg-[#F5EDE0] flex flex-col items-center justify-center gap-1.5 text-[#9C7A45] transition-colors"
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span className="font-semibold">Uploading...</span>
                      </>
                    ) : (
                      <>
                        <UploadCloud className="w-5 h-5" />
                        <span className="font-bold">
                          Upload Cover Photo (Supabase Storage)
                        </span>
                      </>
                    )}
                  </button>
                )}

                {uploadError && (
                  <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{uploadError}</span>
                  </p>
                )}

                <input
                  type="url"
                  placeholder="Or paste image URL (optional)"
                  value={editingCategory.image_url || ""}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      image_url: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-secondary rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-charcoal">Description</label>
                <textarea
                  rows={3}
                  value={editingCategory.description || ""}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-secondary rounded-lg"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={editingCategory.is_active ?? true}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      is_active: e.target.checked,
                    })
                  }
                  className="rounded text-primary h-4 w-4"
                />
                <span className="font-bold">
                  Active and Visible on Storefront
                </span>
              </label>

              <div className="flex justify-end gap-2 pt-4 border-t border-secondary">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-secondary rounded-lg text-charcoal"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={handleSave}
                  className="px-5 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary-800 disabled:opacity-50"
                >
                  Save Category
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

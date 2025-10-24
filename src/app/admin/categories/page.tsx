"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Edit, Trash, Search } from "lucide-react";
import { ICategory } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";
import { CategoryFormData, categorySchema } from "@/lib/validations/category";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function Categories() {
  const [categories, setCategories] = useState<ICategory[]>(CATEGORIES);
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: "", description: "", image: "" },
  });

  // فلترة التصنيفات بناءً على البحث
  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // تحويل الملف إلى base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (
      file &&
      (file.type === "image/jpeg" ||
        file.type === "image/png" ||
        file.type === "image/jpg")
    ) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue("image", reader.result as string);  // setValue للـ form
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image (JPG or PNG).");
    }
  };

  const onSubmit = (data: CategoryFormData) => {
    if (editingId) {
      setCategories(
        categories.map((cat) =>
          cat.id === editingId ? { ...cat, ...data } : cat
        )
      );
    } else {
      setCategories([...categories, { id: categories.length + 1, ...data }]);
    }
    form.reset();
    setIsOpen(false);
    setEditingId(null);
  };

  const openAddDialog = () => {
    form.reset();  // reset the form
    setEditingId(null);
    setIsOpen(true);
  };

  const openEditDialog = (cat: ICategory) => {
    form.reset(cat);  // fill form with current data
    setEditingId(cat.id);
    setIsOpen(true);
  };

  const deleteCategory = (id: number) => {
    setCategories(categories.filter((cat) => cat.id !== id));
  };

  return (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-primary">Manage Categories</h1>
      <div className="flex justify-between items-center">
        <div className="flex justify-between space-x-4">
          {/* شريط البحث */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-[300px] pl-10"
            />
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button type="button" onClick={openAddDialog}>
                <Plus className="mr-2 h-4 w-4" /> Add Category
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingId ? "Edit Category" : "Add New Category"}
                </DialogTitle>
                <DialogDescription>
                  {editingId
                    ? "Update category details."
                    : "Enter category details."}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <Input
                    {...form.register("name")}
                    placeholder="Category Name"
                    className={cn(
                      "mb-4",
                      form.formState.errors.name && "border-destructive"
                    )}
                  />
                  {form.formState.errors.name && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    {...form.register("description")}
                    placeholder="Description"
                    className={cn(
                      "mb-4",
                      form.formState.errors.description && "border-destructive"
                    )}
                  />
                  {form.formState.errors.description && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.description.message}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    type="file"
                    accept="image/jpeg,image/png,image/jpg"
                    onChange={handleFileChange}
                    className={cn(
                      "mb-4",
                      form.formState.errors.image && "border-destructive"
                    )}
                  />
                  {/* Preview */}
                  {form.watch("image") && (
                    <div className="mb-4">
                      <Image width={80} height={80} 
                        src={form.watch("image")}
                        alt="Preview"
                        className="w-20 h-20 rounded object-cover"
                      />
                      <p className="text-sm text-muted-foreground">Preview</p>
                    </div>
                  )}
                  {form.formState.errors.image && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.image.message}
                    </p>
                  )}
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {editingId ? "Update" : "Add"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Image</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredCategories.map((cat) => (
            <TableRow key={cat.id}>
              <TableCell>{cat.id}</TableCell>
              <TableCell>
                {cat.image ? (
                  <Image width={40} height={40}
                    src={cat.image}
                    alt={cat.name}
                    className="w-10 h-10 rounded object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded bg-muted flex items-center justify-center">
                    No Image
                  </div>
                )}
              </TableCell>
              <TableCell>{cat.name}</TableCell>
              <TableCell>{cat.description}</TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openEditDialog(cat)}
                >
                  <Edit className="h-4 w-4 mr-1" /> Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteCategory(cat.id)}
                >
                  <Trash className="h-4 w-4 mr-1 text-destructive" /> Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
"use client";

import { useState } from "react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Edit, Trash, Search } from "lucide-react";
import { NURSES } from "@/lib/constants";
import { INurse } from "@/lib/types";
import Image from "next/image";

export default function Nurses() {
  const [nurses, setNurses] = useState<INurse[]>(NURSES);
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", role: "", status: "active", image: "" });

  // فلترة الممرضين
  const filteredNurses = nurses.filter((nurse) => {
    const matchesSearch = nurse.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          nurse.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || nurse.role === filterRole;
    const matchesStatus = filterStatus === "all" || nurse.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  // تحويل الملف إلى base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image (JPG or PNG).");
    }
  };

  const openAddDialog = () => {
    setFormData({ name: "", email: "", phone: "", role: "", status: "active", image: "" });
    setEditingId(null);
    setIsOpen(true);
  };

  const openEditDialog = (nurse: INurse) => {
    setFormData({ name: nurse.name, email: nurse.email, phone: nurse.phone, role: nurse.role, status: nurse.status, image: nurse.image });
    setEditingId(nurse.id);
    setIsOpen(true);
  };

  const addOrUpdateNurse = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.role) {
      alert("Please fill in all required fields.");
      return;
    }
    if (editingId) {
      // تحديث الممرض الموجود
      setNurses(nurses.map((nurse) =>
        nurse.id === editingId ? { ...nurse, ...formData } : nurse
      ));
    } else {
      // إضافة ممرض جديد
      setNurses([...nurses, { id: nurses.length + 1, ...formData }]);
    }
    setIsOpen(false);
  };

  const deleteNurse = (id: number) => {
    setNurses(nurses.filter((nurse) => nurse.id !== id));
  };

  return (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-primary">Manage Nurses</h1>
      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          {/* شريط البحث */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-[250px] pl-10"
            />
          </div>
          {/* فلاتر */}
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="RN">RN</SelectItem>
              <SelectItem value="LPN">LPN</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button onClick={openAddDialog}>
                <Plus className="mr-2 h-4 w-4" /> Add Nurse
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit Nurse" : "Add New Nurse"}</DialogTitle>
                <DialogDescription>{editingId ? "Update nurse details." : "Enter nurse details."}</DialogDescription>
              </DialogHeader>
              <Input
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mb-4"
              />
              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mb-4"
              />
              <Input
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="mb-4"
              />
              <Input
                type="file"
                accept="image/jpeg,image/png,image/jpg"
                onChange={handleFileChange}
                className="mb-4"
              />
              {formData.image && (
                <div className="mb-4">
                  <Image width={80} height={80}
                    src={formData.image} 
                    alt="Preview" 
                    className="w-20 h-20 rounded-full object-cover" 
                  />
                  <p className="text-sm text-muted-foreground">Preview</p>
                </div>
              )}
              <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                <SelectTrigger className="mb-4">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="RN">Registered Nurse (RN)</SelectItem>
                  <SelectItem value="LPN">Licensed Practical Nurse (LPN)</SelectItem>
                </SelectContent>
              </Select>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger className="mb-4">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <DialogFooter>
                <Button onClick={addOrUpdateNurse}>
                  {editingId ? "Update" : "Add"}
                </Button>
              </DialogFooter>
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
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredNurses.map((nurse) => (
            <TableRow key={nurse.id}>
              <TableCell>{nurse.id}</TableCell>
              <TableCell>
                <Image width={40} height={40}  src={nurse.image} alt={nurse.name} className="w-10 h-10 rounded-full object-cover" />
              </TableCell>
              <TableCell>{nurse.name}</TableCell>
              <TableCell>{nurse.email}</TableCell>
              <TableCell>{nurse.phone}</TableCell>
              <TableCell>{nurse.role}</TableCell>
              <TableCell>
                <span className={`px-2 py-1 rounded-full text-xs ${nurse.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {nurse.status}
                </span>
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="sm" onClick={() => openEditDialog(nurse)}>
                  <Edit className="h-4 w-4 mr-1" /> Edit
                </Button>
                <Button variant="ghost" size="sm" onClick={() => deleteNurse(nurse.id)}>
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
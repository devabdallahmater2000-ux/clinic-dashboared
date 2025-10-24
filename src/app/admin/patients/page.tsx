"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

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
import { PATIENTS } from "@/lib/constants";
import { IPatient } from "@/lib/types";
import Image from "next/image";

export default function Patients() {
  const [patients, setPatients] = useState<IPatient[]>(PATIENTS);
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState(""); // بحث بالاسم أو البريد
  const [filterStatus, setFilterStatus] = useState("all");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    lastVisit: "",
    status: "active",
    image: "",
  });
  const router = useRouter();
  // فلترة المرضى
  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || patient.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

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
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image (JPG or PNG).");
    }
  };

  const openAddDialog = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      lastVisit: "",
      status: "active",
      image: "",
    });
    setEditingId(null);
    setIsOpen(true);
  };

  const openEditDialog = (patient: IPatient) => {
    setFormData({
      name: patient.name,
      email: patient.email,
      phone: patient.phone,
      dateOfBirth: patient.dateOfBirth,
      lastVisit: patient.lastVisit,
      status: patient.status,
      image: patient.image,
    });
    setEditingId(patient.id);
    setIsOpen(true);
  };

  const addOrUpdatePatient = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.dateOfBirth
    ) {
      alert("Please fill in all required fields.");
      return;
    }
    if (editingId) {
      // تحديث المريض الموجود
      setPatients(
        patients.map((patient) =>
          patient.id === editingId ? { ...patient, ...formData } : patient
        )
      );
    } else {
      // إضافة مريض جديد
      setPatients([...patients, { id: patients.length + 1, ...formData }]);
    }
    setIsOpen(false);
  };

  const deletePatient = (id: number) => {
    setPatients(patients.filter((patient) => patient.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">Manage Patients</h1>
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
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button onClick={openAddDialog}>
                <Plus className="mr-2 h-4 w-4" /> Add Patient
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingId ? "Edit Patient" : "Add New Patient"}
                </DialogTitle>
                <DialogDescription>
                  {editingId
                    ? "Update patient details."
                    : "Enter patient details."}
                </DialogDescription>
              </DialogHeader>
              <Input
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="mb-4"
              />
              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="mb-4"
              />
              <Input
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="mb-4"
              />
              <Input
                type="date"
                placeholder="Date of Birth"
                value={formData.dateOfBirth}
                onChange={(e) =>
                  setFormData({ ...formData, dateOfBirth: e.target.value })
                }
                className="mb-4"
              />
              <Input
                type="date"
                placeholder="Last Visit"
                value={formData.lastVisit}
                onChange={(e) =>
                  setFormData({ ...formData, lastVisit: e.target.value })
                }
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
                  <Image width={40} height={40} 
                    src={formData.image}
                    alt="Preview"
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <p className="text-sm text-muted-foreground">Preview</p>
                </div>
              )}
              <Select
                value={formData.status}
                onValueChange={(value) =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger className="mb-4">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <DialogFooter>
                <Button onClick={addOrUpdatePatient}>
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
            <TableHead>Date of Birth</TableHead>
            <TableHead>Last Visit</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredPatients.map((patient) => (
            <TableRow key={patient.id}>
              <TableCell>{patient.id}</TableCell>
              <TableCell>
                <Image width={40} height={40} 
                  src={patient.image}
                  alt={patient.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              </TableCell>
              <TableCell
                className="cursor-pointer hover:underline hover:text-primary"
                key={patient.id}
                onClick={() => {
                  router.push(`/patients/${patient.id}`);
                }}
              >
                {patient.name}
              </TableCell>
              <TableCell>{patient.email}</TableCell>
              <TableCell>{patient.phone}</TableCell>
              <TableCell>{patient.dateOfBirth}</TableCell>
              <TableCell>{patient.lastVisit}</TableCell>
              <TableCell>
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    patient.status === "active"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {patient.status}
                </span>
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openEditDialog(patient)}
                >
                  <Edit className="h-4 w-4 mr-1" /> Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deletePatient(patient.id)}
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

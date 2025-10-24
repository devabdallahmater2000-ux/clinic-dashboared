"use client"

import type React from "react"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Edit, Trash, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { type DoctorFormData, doctorSchema } from "@/lib/validations/doctors"
import { DOCTORS } from "@/lib/constants"
import Image from "next/image"

interface IDoctor {
  id: number
  name: string
  email: string
  phone: string
  specialty: string
  status: string
  image: string
}

export default function Doctors() {
  const [doctors, setDoctors] = useState<IDoctor[]>(DOCTORS)
  const [isOpen, setIsOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterSpecialty, setFilterSpecialty] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const form = useForm<DoctorFormData>({
    resolver: zodResolver(doctorSchema),
    defaultValues: { name: "", email: "", phone: "", specialty: "", status: "active", image: "" },
  })

  // فلترة الأطباء
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialty = filterSpecialty === "all" || doc.specialty === filterSpecialty
    const matchesStatus = filterStatus === "all" || doc.status === filterStatus
    return matchesSearch && matchesSpecialty && matchesStatus
  })

  // تحويل الملف إلى base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && (file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/jpg")) {
      const reader = new FileReader()
      reader.onloadend = () => {
        form.setValue("image", reader.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      alert("Please select a valid image (JPG or PNG).")
    }
  }

  const onSubmit = (data: DoctorFormData) => {
    if (editingId) {
      setDoctors(doctors.map((doc) => (doc.id === editingId ? { ...doc, ...data } : doc)))
    } else {
      setDoctors([...doctors, { id: doctors.length + 1, ...data }])
    }
    form.reset()
    setIsOpen(false)
    setEditingId(null)
  }

  const openAddDialog = () => {
    form.reset()
    setEditingId(null)
    setIsOpen(true)
  }

  const openEditDialog = (doc: IDoctor) => {
    form.reset()
    setEditingId(doc.id)
    setIsOpen(true)
  }

  const deleteDoctor = (id: number) => {
    setDoctors(doctors.filter((doc) => doc.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">Manage Doctors</h1>
        <div className="flex space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-[250px] pl-10"
            />
          </div>
          <Select value={filterSpecialty} onValueChange={setFilterSpecialty}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Specialty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Specialties</SelectItem>
              <SelectItem value="Cardiology">Cardiology</SelectItem>
              <SelectItem value="Dermatology">Dermatology</SelectItem>
              <SelectItem value="Pediatrics">Pediatrics</SelectItem>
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
              <Button type="button" onClick={openAddDialog}>
                <Plus className="mr-2 h-4 w-4" /> Add Doctor
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit Doctor" : "Add New Doctor"}</DialogTitle>
                <DialogDescription>{editingId ? "Update doctor details." : "Enter doctor details."}</DialogDescription>
              </DialogHeader>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <Input
                    {...form.register("name")}
                    placeholder="Full Name"
                    className={cn(form.formState.errors.name && "border-destructive")}
                  />
                  {form.formState.errors.name && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.name.message}</p>
                  )}
                </div>
                <div>
                  <Input
                    {...form.register("email")}
                    type="email"
                    placeholder="Email"
                    className={cn(form.formState.errors.email && "border-destructive")}
                  />
                  {form.formState.errors.email && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.email.message}</p>
                  )}
                </div>
                <div>
                  <Input
                    {...form.register("phone")}
                    placeholder="Phone"
                    className={cn(form.formState.errors.phone && "border-destructive")}
                  />
                  {form.formState.errors.phone && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <Input
                    type="file"
                    accept="image/jpeg,image/png,image/jpg"
                    onChange={handleFileChange}
                    className={cn(form.formState.errors.image && "border-destructive")}
                  />
                  {form.watch("image") && (
                    <div className="mt-2">
                      <Image
                        width={80}
                        height={80}
                        src={form.watch("image") || "/placeholder.svg"}
                        alt="Preview"
                        className="w-20 h-20 rounded-full object-cover"
                      />
                      <p className="text-sm text-muted-foreground">Preview</p>
                    </div>
                  )}
                  {form.formState.errors.image && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.image.message}</p>
                  )}
                </div>
                <div>
                  <Select value={form.watch("specialty")} onValueChange={(value) => form.setValue("specialty", value)}>
                    <SelectTrigger className={cn(form.formState.errors.specialty && "border-destructive")}>
                      <SelectValue placeholder="Specialty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cardiology">Cardiology</SelectItem>
                      <SelectItem value="Dermatology">Dermatology</SelectItem>
                      <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                    </SelectContent>
                  </Select>
                  {form.formState.errors.specialty && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.specialty.message}</p>
                  )}
                </div>
                <div>
                  <Select
                    value={form.watch("status")}
                    onValueChange={(value) => form.setValue("status", value as "active" | "inactive")}
                  >
                    <SelectTrigger className={cn(form.formState.errors.status && "border-destructive")}>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                  {form.formState.errors.status && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.status.message}</p>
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
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Specialty</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredDoctors.map((doc) => (
            <TableRow key={doc.id}>
              <TableCell>{doc.id}</TableCell>
              <TableCell>
                <Image
                  width={40}
                  height={40}
                  src={doc.image || "/placeholder.svg"}
                  alt={doc.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              </TableCell>
              <TableCell>{doc.name}</TableCell>
              <TableCell>{doc.email}</TableCell>
              <TableCell>{doc.phone}</TableCell>
              <TableCell>{doc.specialty}</TableCell>
              <TableCell>
                <span
                  className={`px-2 py-1 rounded-full text-xs ${doc.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                >
                  {doc.status}
                </span>
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="sm" onClick={() => openEditDialog(doc)}>
                  <Edit className="h-4 w-4 mr-1" /> Edit
                </Button>
                <Button variant="ghost" size="sm" onClick={() => deleteDoctor(doc.id)}>
                  <Trash className="h-4 w-4 mr-1 text-destructive" /> Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

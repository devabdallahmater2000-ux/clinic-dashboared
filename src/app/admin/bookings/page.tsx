"use client"

import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CardHeader, CardTitle } from "@/components/ui/card"
import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import timeGridPlugin from "@fullcalendar/timegrid"
import interactionPlugin from "@fullcalendar/interaction"
import type { EventClickArg } from "@fullcalendar/core"
import { Calendar, Clock, UserCheck, X, UserPlus, FileText, User } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { type BookingFormData, booking_schema, type PatientFormData, patient_schema } from "@/lib/validations/booking"
import type { IBooking } from "@/lib/types"
import { BOOKING, DOCTORS, PATIENTS } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface Patient {
  id: number
  name: string
  email: string
  phone: string
  dateOfBirth: string
}

export default function Bookings() {
  const [bookings, setBookings] = useState<IBooking[]>(BOOKING)
  const [patients, setPatients] = useState<Patient[]>(PATIENTS)
  const [view] = useState("dayGridMonth")
  const [filterStatus, setFilterStatus] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBooking, setSelectedBooking] = useState<IBooking | null>(null)
  const [isAddBookingOpen, setIsAddBookingOpen] = useState(false)
  const [isNewPatientOpen, setIsNewPatientOpen] = useState(false)

  const router = useRouter()

  const bookingForm = useForm<BookingFormData>({
    resolver: zodResolver(booking_schema),
    defaultValues: {
      patientId: 0,
      doctorName: "",
      date: "",
      time: "",
      status: "pending",
      notes: "",
    },
  })

  const patientForm = useForm<PatientFormData>({
    resolver: zodResolver(patient_schema),
    defaultValues: { name: "", email: "", phone: "", dateOfBirth: "" },
  })

  const handleAddBooking = (data: BookingFormData) => {
    const patient = patients.find((p) => p.id === data.patientId)
    if (!patient) return
    const newBooking = { id: bookings.length + 1, patientName: patient.name, ...data }
    setBookings([...bookings, newBooking])
    bookingForm.reset()
    setIsAddBookingOpen(false)
  }

  const handleAddPatient = (data: PatientFormData) => {
    const newId = patients.length + 101
    const newPatient = { id: newId, ...data }
    setPatients([...patients, newPatient])
    patientForm.reset()
    setIsNewPatientOpen(false)
    bookingForm.setValue("patientId", newId)
  }

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.doctorName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || booking.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const calendarEvents = filteredBookings.map((booking) => {
    const timeISO = booking.time.includes(":") ? booking.time + ":00" : booking.time
    return {
      id: booking.id.toString(),
      title: `${booking.patientName} (${booking.time})`,
      start: `${booking.date}T${timeISO}`,
      backgroundColor:
        booking.status === "confirmed" ? "#10B981" : booking.status === "pending" ? "#F59E0B" : "#EF4444",
      borderColor: booking.status === "confirmed" ? "#10B981" : booking.status === "pending" ? "#F59E0B" : "#EF4444",
      extendedProps: { ...booking },
    }
  })

  const handleEventClick = (info: EventClickArg) => {
    setSelectedBooking(info.event.extendedProps as IBooking)
  }

  const closeModal = () => setSelectedBooking(null)

  const startSession = () => {
    if (selectedBooking) {
      router.push(`/admin/patients/${selectedBooking.patientId}`)
      closeModal()
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="p-4 space-y-4 flex-1">
        <CardHeader className="p-4 border-b">
          <CardTitle className="text-lg font-bold flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Appointments
          </CardTitle>
        </CardHeader>

        {/* Search + Filter */}
        <div className="flex justify-between mb-3">
          <div className="space-y-2 flex gap-5 flex-1">
            <Input
              placeholder="Search patient or doctor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-[500px]"
            />
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={() => setIsAddBookingOpen((a) => !a)}>Add Booking</Button>
        </div>
      </div>

      <div className="flex h-screen bg-background">
        <main className="flex-1 p-4 overflow-hidden">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView={view}
            events={calendarEvents}
            eventClick={handleEventClick}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            height="100%"
            editable
            selectable
            selectMirror
            dayMaxEvents
            slotMinTime="08:00:00"
            slotMaxTime="20:00:00"
            eventDisplay="block"
            eventContent={(arg) => (
              <div className="p-1 text-xs font-medium">
                {arg.event.title}
                <div className="text-[10px] opacity-75">{arg.event.extendedProps.doctorName}</div>
              </div>
            )}
          />
        </main>

        {/* Add Booking Dialog */}
        <Dialog open={isAddBookingOpen} onOpenChange={setIsAddBookingOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Booking</DialogTitle>
              <DialogDescription>Enter booking details. If the patient is new, add their info first.</DialogDescription>
            </DialogHeader>
            <form onSubmit={bookingForm.handleSubmit(handleAddBooking)} className="space-y-4">
              {/* Patient Select */}
              <div>
                <Select
                  value={bookingForm.watch("patientId").toString()}
                  onValueChange={(value) => bookingForm.setValue("patientId", Number.parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id.toString()}>
                        {patient.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {bookingForm.formState.errors.patientId && (
                  <p className="text-sm text-destructive mt-1">{bookingForm.formState.errors.patientId.message}</p>
                )}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsNewPatientOpen(true)}
                  className="w-full mt-2"
                >
                  <UserPlus className="h-4 w-4 mr-2" /> Add New Patient
                </Button>
              </div>

              {/* Doctor Select */}
              <div>
                <Controller
                  name="doctorName"
                  control={bookingForm.control}
                  rules={{ required: "Doctor is required" }}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className={cn(bookingForm.formState.errors.doctorName && "border-destructive")}>
                        <SelectValue placeholder="Select Doctor" />
                      </SelectTrigger>
                      <SelectContent>
                        {DOCTORS.map((doctor) => (
                          <SelectItem key={doctor.id} value={doctor.name}>
                            {doctor.name} ({doctor.specialty})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {bookingForm.formState.errors.doctorName && (
                  <p className="text-sm text-destructive mt-1">{bookingForm.formState.errors.doctorName.message}</p>
                )}
              </div>

              {/* Date */}
              <Input
                type="date"
                {...bookingForm.register("date")}
                className={cn(bookingForm.formState.errors.date && "border-destructive")}
              />
              {bookingForm.formState.errors.date && (
                <p className="text-sm text-destructive mt-1">{bookingForm.formState.errors.date.message}</p>
              )}

              {/* Time */}
              <Input
                type="time"
                {...bookingForm.register("time")}
                className={cn(bookingForm.formState.errors.time && "border-destructive")}
              />
              {bookingForm.formState.errors.time && (
                <p className="text-sm text-destructive mt-1">{bookingForm.formState.errors.time.message}</p>
              )}

              {/* Status */}
              <Select
                value={bookingForm.watch("status")}
                onValueChange={(value) =>
                  bookingForm.setValue("status", value as "confirmed" | "pending" | "cancelled")
                }
              >
                <SelectTrigger className={cn(bookingForm.formState.errors.status && "border-destructive")}>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              {bookingForm.formState.errors.status && (
                <p className="text-sm text-destructive mt-1">{bookingForm.formState.errors.status.message}</p>
              )}

              {/* Notes */}
              <Textarea {...bookingForm.register("notes")} placeholder="Notes" />

              <DialogFooter>
                <Button type="submit" disabled={bookingForm.formState.isSubmitting}>
                  Add Booking
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* New Patient Dialog */}
        <Dialog open={isNewPatientOpen} onOpenChange={setIsNewPatientOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Patient</DialogTitle>
              <DialogDescription>Enter patient details for the booking.</DialogDescription>
            </DialogHeader>
            <form onSubmit={patientForm.handleSubmit(handleAddPatient)} className="space-y-4">
              <Input
                {...patientForm.register("name")}
                placeholder="Full Name"
                className={cn(patientForm.formState.errors.name && "border-destructive")}
              />
              {patientForm.formState.errors.name && (
                <p className="text-sm text-destructive mt-1">{patientForm.formState.errors.name.message}</p>
              )}

              <Input
                type="email"
                {...patientForm.register("email")}
                placeholder="Email"
                className={cn(patientForm.formState.errors.email && "border-destructive")}
              />
              {patientForm.formState.errors.email && (
                <p className="text-sm text-destructive mt-1">{patientForm.formState.errors.email.message}</p>
              )}

              <Input
                {...patientForm.register("phone")}
                placeholder="Phone"
                className={cn(patientForm.formState.errors.phone && "border-destructive")}
              />
              {patientForm.formState.errors.phone && (
                <p className="text-sm text-destructive mt-1">{patientForm.formState.errors.phone.message}</p>
              )}

              <Input
                type="date"
                {...patientForm.register("dateOfBirth")}
                placeholder="Date of Birth"
                className={cn(patientForm.formState.errors.dateOfBirth && "border-destructive")}
              />
              {patientForm.formState.errors.dateOfBirth && (
                <p className="text-sm text-destructive mt-1">{patientForm.formState.errors.dateOfBirth.message}</p>
              )}

              <DialogFooter>
                <Button type="submit" disabled={patientForm.formState.isSubmitting}>
                  Add Patient
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Booking Details Modal */}
        {selectedBooking && (
          <Dialog open onOpenChange={closeModal}>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  {selectedBooking.patientName}
                </DialogTitle>
                <DialogDescription>Appointment details</DialogDescription>
              </DialogHeader>
              <div className="space-y-2">
                <span className="flex items-center text-sm">
                  <Clock className="h-4 w-4 mr-1" /> {selectedBooking.time} on {selectedBooking.date}
                </span>
                <span className="flex items-center text-sm">
                  <UserCheck className="h-4 w-4 mr-1" /> Doctor: {selectedBooking.doctorName}
                </span>
                <span className="flex items-center text-sm">
                  <Calendar className="h-4 w-4 mr-1" /> Status:{" "}
                  <span
                    className={cn(
                      "ml-1 px-2 py-1 rounded-full text-xs capitalize",
                      selectedBooking.status === "confirmed" && "bg-green-100 text-green-800",
                      selectedBooking.status === "pending" && "bg-yellow-100 text-yellow-800",
                      selectedBooking.status === "cancelled" && "bg-red-100 text-red-800",
                    )}
                  >
                    {selectedBooking.status}
                  </span>
                </span>
                {selectedBooking.notes && <p className="text-sm">Notes: {selectedBooking.notes}</p>}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={closeModal}>
                  <X className="h-4 w-4 mr-1" /> Close
                </Button>
                <Button onClick={startSession}>
                  <FileText className="h-4 w-4 mr-1" /> Start Session
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}

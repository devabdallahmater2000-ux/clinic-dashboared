"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";  // npx shadcn-ui@latest add textarea
import { useRouter } from "next/navigation";
import {  Calendar, Clock, FileText, Plus, Save, ArrowLeft } from "lucide-react";
import { DialogTrigger } from "@radix-ui/react-dialog";
import Image from "next/image";

interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  lastVisit: string;
  status: string;
  image: string;
}

interface Prescription {
  id: number;
  medication: string;
  dosage: string;
  instructions: string;
}

interface Test {
  id: number;
  testType: string;
  scheduledDate: string;
  notes: string;
}

export default function PatientProfile() {
  const params = useParams();
  const patientId = parseInt(params.id as string);
  const router = useRouter();

  // بيانات المريض التجريبية (يمكن جلبها من API)
  const patient: Patient = {
    id: patientId,
    name: "Ali Ahmed",  // يمكن جلب ديناميكي
    email: "ali@patient.com",
    phone: "123-456-7890",
    dateOfBirth: "1990-05-15",
    lastVisit: "2025-10-01",
    status: "active",
    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiM0QjJFMkMiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5BPC90ZXh0Pgo8L3N2Zz4=",
  };

  // بيانات الحجز (من الـ query أو state، هنا تجريبي)
  const currentAppointment = {
    date: "2025-10-15",
    time: "10:00 AM",
    notes: "New session started",
  };

  const [sessionNotes, setSessionNotes] = useState("");
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([
    { id: 1, medication: "Aspirin", dosage: "100mg daily", instructions: "Take with food" },
  ]);
  const [tests, setTests] = useState<Test[]>([
    { id: 1, testType: "Blood Test", scheduledDate: "2025-10-20", notes: "Full panel" },
  ]);

  const [isPrescriptionDialogOpen, setIsPrescriptionDialogOpen] = useState(false);
  const [isTestDialogOpen, setIsTestDialogOpen] = useState(false);
  const [newPrescription, setNewPrescription] = useState({ medication: "", dosage: "", instructions: "" });
  const [newTest, setNewTest] = useState({ testType: "", scheduledDate: "", notes: "" });

  const addPrescription = () => {
    setPrescriptions([...prescriptions, { id: prescriptions.length + 1, ...newPrescription }]);
    setNewPrescription({ medication: "", dosage: "", instructions: "" });
    setIsPrescriptionDialogOpen(false);
  };

  const addTest = () => {
    setTests([...tests, { id: tests.length + 1, ...newTest }]);
    setNewTest({ testType: "", scheduledDate: "", notes: "" });
    setIsTestDialogOpen(false);
  };

  const saveSession = () => {
    // هنا حفظ الملاحظات (API call)
    alert(`Session notes saved for ${patient.name}: ${sessionNotes}`);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Appointments
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Profile Card */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Image width={64} height={64}  src={patient.image} alt={patient.name} className="w-16 h-16 rounded-full mr-3" />
              {patient.name}
            </CardTitle>
            <CardDescription>Patient ID: {patient.id}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">Email</p>
              <p className="text-muted-foreground">{patient.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Phone</p>
              <p className="text-muted-foreground">{patient.phone}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Date of Birth</p>
              <p className="text-muted-foreground">{patient.dateOfBirth}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Last Visit</p>
              <p className="text-muted-foreground">{patient.lastVisit}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Status</p>
              <span className={`px-2 py-1 rounded-full text-xs ${patient.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {patient.status}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Current Appointment Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Current Appointment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <p className="text-sm font-medium">Time: {currentAppointment.time}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <p className="text-sm font-medium">Date: {currentAppointment.date}</p>
            </div>
            <Textarea
              placeholder="Add session notes..."
              value={sessionNotes}
              onChange={(e) => setSessionNotes(e.target.value)}
              className="min-h-[100px]"
            />
            <Button onClick={saveSession} className="w-full">
              <Save className="h-4 w-4 mr-2" />
              Save Session Notes
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Prescriptions Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Prescriptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">
              {prescriptions.map((pres) => (
                <div key={pres.id} className="p-3 bg-muted rounded-lg">
                  <p className="font-medium">{pres.medication} - {pres.dosage}</p>
                  <p className="text-sm text-muted-foreground">{pres.instructions}</p>
                </div>
              ))}
            </div>
            <Dialog open={isPrescriptionDialogOpen} onOpenChange={setIsPrescriptionDialogOpen}>
              <DialogTrigger asChild>
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Prescription
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Prescription</DialogTitle>
                  <DialogDescription>Enter prescription details.</DialogDescription>
                </DialogHeader>
                <Input
                  placeholder="Medication"
                  value={newPrescription.medication}
                  onChange={(e) => setNewPrescription({ ...newPrescription, medication: e.target.value })}
                  className="mb-4"
                />
                <Input
                  placeholder="Dosage"
                  value={newPrescription.dosage}
                  onChange={(e) => setNewPrescription({ ...newPrescription, dosage: e.target.value })}
                  className="mb-4"
                />
                <Textarea
                  placeholder="Instructions"
                  value={newPrescription.instructions}
                  onChange={(e) => setNewPrescription({ ...newPrescription, instructions: e.target.value })}
                  className="mb-4"
                />
                <DialogFooter>
                  <Button onClick={addPrescription}>Add</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Tests Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Tests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">
              {tests.map((test) => (
                <div key={test.id} className="p-3 bg-muted rounded-lg">
                  <p className="font-medium">{test.testType} - {test.scheduledDate}</p>
                  <p className="text-sm text-muted-foreground">{test.notes}</p>
                </div>
              ))}
            </div>
            <Dialog open={isTestDialogOpen} onOpenChange={setIsTestDialogOpen}>
              <DialogTrigger asChild>
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Test
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Test</DialogTitle>
                  <DialogDescription>Enter test details.</DialogDescription>
                </DialogHeader>
                <Input
                  placeholder="Test Type"
                  value={newTest.testType}
                  onChange={(e) => setNewTest({ ...newTest, testType: e.target.value })}
                  className="mb-4"
                />
                <Input
                  type="date"
                  placeholder="Scheduled Date"
                  value={newTest.scheduledDate}
                  onChange={(e) => setNewTest({ ...newTest, scheduledDate: e.target.value })}
                  className="mb-4"
                />
                <Textarea
                  placeholder="Notes"
                  value={newTest.notes}
                  onChange={(e) => setNewTest({ ...newTest, notes: e.target.value })}
                  className="mb-4"
                />
                <DialogFooter>
                  <Button onClick={addTest}>Add</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
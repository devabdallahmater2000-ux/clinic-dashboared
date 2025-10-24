import { IAdmin, IBooking, ICategory, IDoctor, INurse } from "./types";

export const ADMIN_INFO = {
  email: "admin@clinic.com",
  password: "admin123",
  name: "Dr. Ahmed",
  phone: "123-456-7890",
  image: "/admin.png",
  birth : "01/01/1990"
};

export const CATEGORIES : ICategory[]= [
  {
    id: 1,
    name: "Cardiology",
    description: "Heart diseases",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiM0QjJFMkMiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5IZWFydDwvdGV4dD4KPC9zdmc+",
  },
  {
    id: 2,
    name: "Dermatology",
    description: "Skin care",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiNGRkQ1MDAiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Ta2luPC90ZXh0Pgo8L3N2Zz4=",
  },
];

export const DOCTORS :IDoctor[] = [
  {
    id: 1,
    name: "Dr. Ahmed Ali",
    email: "ahmed@clinic.com",
    phone: "123-456-7890",
    specialty: "Cardiology",
    status: "active",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiM0QjJFMkMiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5BPC90ZXh0Pgo8L3N2Zz4=",
  },
  {
    id: 2,
    name: "Dr. Sara Hassan",
    email: "sara@clinic.com",
    phone: "098-765-4321",
    specialty: "Dermatology",
    status: "inactive",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiNGRkQ1MDAiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TPC90ZXh0Pgo8L3N2Zz4=",
  },
];

export const NURSES : INurse[] = [
  {
    id: 1,
    name: "Nurse Fatima",
    email: "fatima@clinic.com",
    phone: "111-222-3333",
    role: "RN",
    status: "active",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiM0QjJFMkMiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5GPC90ZXh0Pgo8L3N2Zz4=",
  },
  {
    id: 2,
    name: "Nurse Omar",
    email: "omar@clinic.com",
    phone: "444-555-6666",
    role: "LPN",
    status: "active",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiNGRkQ1MDAiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5PPC90ZXh0Pgo8L3N2Zz4=",
  },
];

export const ADMINS : IAdmin[] = [
  {
    id: 1,
    name: "Admin John",
    email: "john@clinic.com",
    phone: "777-888-9999",
    role: "Manager",
    status: "active",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiM0QjJFMkMiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5KPC90ZXh0Pgo8L3N2Zz4=",
  },
  {
    id: 2,
    name: "Admin Lisa",
    email: "lisa@clinic.com",
    phone: "000-111-2222",
    role: "Receptionist",
    status: "active",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiNGRkQ1MDAiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5MPC90ZXh0Pgo8L3N2Zz4=",
  },
];

export const BOOKING: IBooking[] = [
  {
    id: 1,
    patientName: "Ali Ahmed",
    doctorName: "Dr. Ahmed Ali",
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "10:00",
    status: "confirmed",
    notes: "Routine checkup",
    patientId: 101,
  },
  {
    id: 2,
    patientName: "Sara Hassan",
    doctorName: "Dr. Sara Hassan",
    date: new Date(Date.now()).toISOString().split("T")[0],
    time: "14:00",
    status: "pending",
    notes: "Skin consultation",
    patientId: 101,
  },
  {
    id: 3,
    patientName: "Omar Khan",
    doctorName: "Dr. Ahmed Ali",
    date: new Date(Date.now() -5* 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "11:30",
    status: "cancelled",
    notes: "Illness cancellation",
    patientId: 101,
  },
  {
    id: 4,
    patientName: "Layla Ali",
    doctorName: "Dr. Sara Hassan",
    date: new Date(Date.now() +5* 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "15:00",
    status: "confirmed",
    notes: "Follow-up",
    patientId: 101,
  },
  {
    id: 5,
    patientName: "Mohammed Salem",
    doctorName: "Dr. Ahmed Ali",
    date: new Date(Date.now() - 2*24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "09:00",
    status: "pending",
    notes: "New patient",
    patientId: 101,
  },
  {
    id: 6,
    patientName: "Fatima Omar",
    doctorName: "Dr. Sara Hassan",
    date: new Date(Date.now() +2*24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "13:00",
    status: "confirmed",
    notes: "Dermatology review",
    patientId: 101,
  },
  {
    id: 7,
    patientName: "Khalid Nasser",
    doctorName: "Dr. Ahmed Ali",
    date: new Date(Date.now() - 10*24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "16:00",
    status: "cancelled",
    notes: "Rescheduled",
    patientId: 101,
  },
  {
    id: 8,
    patientName: "Aisha Rahman",
    doctorName: "Dr. Sara Hassan",
    date: new Date(Date.now() + 10*24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "10:30",
    status: "confirmed",
    notes: "Allergy check",
    patientId: 101,
  },
  {
    id: 9,
    patientName: "Youssef Karim",
    doctorName: "Dr. Ahmed Ali",
    date: "2025-10-19",
    time: "12:00",
    status: "pending",
    notes: "Cardiology exam",
    patientId: 101,
  },
  {
    id: 10,
    patientName: "Nadia Faisal",
    doctorName: "Dr. Sara Hassan",
    date: new Date(Date.now() -7* 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "17:00",
    status: "confirmed",
    notes: "Skin treatment",
    patientId: 101,
  },
  {
    id: 11,
    patientName: "Hassan Malik",
    doctorName: "Dr. Ahmed Ali",
    date: new Date(Date.now() +7* 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "08:00",
    status: "pending",
    notes: "Heart scan",
    patientId: 101,
  },
  {
    id: 12,
    patientName: "Hassan Malik",
    doctorName: "Dr. Ahmed Ali",
    date: new Date(Date.now() ).toISOString().split("T")[0],
    time: "12:00",
    status: "pending",
    notes: "Heart scan",
    patientId: 101,
  },
  {
    id: 13,
    patientName: "Hassan Malik",
    doctorName: "Dr. Ahmed Ali",
    date: new Date(Date.now()).toISOString().split("T")[0],
    time: "08:00",
    status: "pending",
    notes: "Heart scan",
    patientId: 101,
  },
];

export const PATIENTS = [
  {
    id: 1,
    name: "Ali Ahmed",
    email: "ali@patient.com",
    phone: "123-456-7890",
    dateOfBirth: "1990-05-15",
    lastVisit: "2025-10-01",
    status: "active",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiM0QjJFMkMiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5BPC90ZXh0Pgo8L3N2Zz4=",
  },
  {
    id: 2,
    name: "Sara Hassan",
    email: "sara@patient.com",
    phone: "098-765-4321",
    dateOfBirth: "1985-12-20",
    lastVisit: "2025-09-25",
    status: "active",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiNGRkQ1MDAiLz4KPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TPC90ZXh0Pgo8L3N2Zz4=",
  },
  {
    id: 3,
    name: "Omar Khan",
    email: "omar@patient.com",
    phone: "555-666-7777",
    dateOfBirth: "2000-03-10",
    lastVisit: "2025-10-10",
    status: "inactive",
    image:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMjUiIGZpbGw9IiNGRjMzMCIvPgoKPHRleHQgeD0iMjUiIHk9IjMyIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5PPC90ZXh0Pgo8L3N2Zz4=",
  },
];

export interface ICategory {
  id: number;
  name: string;
  description: string;
  image: string;
}

export interface IDoctor {
  id: number;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  status: "active" | "inactive"
  image: string;
}

export interface INurse {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: string;
  image: string;
}

export interface IAdmin {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: string;
  image: string;
}

export interface IBooking {
  id: number;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  // status: string;
  notes?: string;
  status: "confirmed" | "pending" | "cancelled";

  patientId?: number;
}

export interface IPatient {
  id: number;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  lastVisit: string;
  status: string;
  image: string;
}

export interface IADMIN_INFO {
  email: string;
  password: string;
  name: string;
  phone: string;
  image: string;
  birth: string;
}

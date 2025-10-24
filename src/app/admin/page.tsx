import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { LayoutList, User, Calendar, Shield, UserCog } from "lucide-react";

export default function AdminPanel() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">Admin Panel</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card text-card-foreground shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <LayoutList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Link href="/admin/categories">
              <Button variant="outline" className="w-full">Manage</Button>
            </Link>
          </CardContent>
        </Card>
        <Card className="bg-card text-card-foreground shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Doctors</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Link href="/admin/doctors">
              <Button variant="outline" className="w-full">Manage</Button>
            </Link>
          </CardContent>
        </Card>
        <Card className="bg-card text-card-foreground shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nurses</CardTitle>
            <UserCog className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Link href="/admin/nurses">
              <Button variant="outline" className="w-full">Manage</Button>
            </Link>
          </CardContent>
        </Card>
        <Card className="bg-card text-card-foreground shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admins</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Link href="/admin/admins">
              <Button variant="outline" className="w-full">Manage</Button>
            </Link>
          </CardContent>
        </Card>
        <Card className="bg-card text-card-foreground shadow-sm border-0 md:col-span-2 lg:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Link href="/admin/bookings">
              <Button variant="outline" className="w-full">View & Manage</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
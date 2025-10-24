"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"; // للـ mobile
import Link from "next/link";
import {
  Users,
  FileText,
  Settings,
  Menu,
  HelpCircle,
  Shield,
  Tag,
  User,
  UserCog,
  ShieldUser,
  CalendarCheck,
} from "lucide-react";

const sidebarNavItems: {
  title: string;
  href: string;
  icon: React.ReactNode;
}[] = [
  {
    title: "Admin Panel",
    href: "/admin",
    icon: <Shield className="h-4 w-4" />,
  },
  {
    title: "Categories",
    href: "/admin/categories",
    icon: <Tag className="h-4 w-4" />,
  },
  {
    title: "Doctors",
    href: "/admin/doctors",
    icon: <User className="h-4 w-4" />,
  },
  {
    title: "Nurses",
    href: "/admin/nurses",
    icon: <UserCog className="h-4 w-4" />,
  },
  {
    title: "Admins",
    href: "/admin/admins",
    icon: <ShieldUser className="h-4 w-4" />,
  },
  {
    title: "Bookings",
    href: "/admin/bookings",
    icon: <CalendarCheck className="h-4 w-4" />,
  },
  {
    title: "Patients",
    href: "/admin/patients",
    icon: <Users className="h-4 w-4" />,
  },
  {
    title: "Reports",
    href: "/admin/reports",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: <Settings className="h-4 w-4" />,
  },
];
export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-gray-800  min-h-screen">
      {/* للـ mobile: Sheet */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" className="mr-2 md:hidden text-white">
            <Menu className="h-4 w-4" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[300px] p-0 bg-gray-800">
          <SheetHeader className="p-4 border-b">
            <SheetTitle className="text-white">Menu</SheetTitle>
          </SheetHeader>
          <div className="flex h-full flex-col space-y-2 text-white p-4">
            <nav className="flex flex-col space-y-2">
              {sidebarNavItems.map((item) => (
                <Button
                  key={item.href}
                  asChild
                  variant="ghost"
                  className="justify-start text-white hover:bg-primary hover:text-white transition-colors"
                >
                  <Link
                    href={item.href}
                    className="flex items-center space-x-2"
                  >
                    {item.icon}
                    <span>{item.title}</span>
                  </Link>
                </Button>
              ))}
            </nav>
            <Separator className="my-4 bg-gray-600" />
            <Button
              variant="ghost"
              className="text-white hover:bg-accent justify-start"
            >
              <HelpCircle className="h-4 w-4 mr-2" />
              Help
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* للـ desktop: Collapsible */}
      <div
        className={`h-full md:block hidden flex-col space-y-2 bg-gray-800 text-white transition-all duration-300 ${
          isOpen ? "w-64 p-4" : "w-16 p-2"
        }`}
      >
        <Button
          variant="ghost"
          size="sm"
          className="justify-start text-white hover:bg-primary mb-4"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu className="h-4 w-4" />
          {isOpen && <span className="ml-2">Menu</span>}
        </Button>
        <nav className="flex flex-col space-y-2">
          {sidebarNavItems.map((item) => (
            <Button
              key={item.href}
              asChild
              variant="ghost"
              className={`justify-start text-white hover:bg-primary hover:text-white transition-all hover:shadow-sm ${
                !isOpen ? "p-2" : ""
              }`}
            >
              <Link href={item.href} className="flex items-center space-x-2">
                {item.icon}
                {isOpen && <span>{item.title}</span>}
              </Link>
            </Button>
          ))}
         
        </nav>
        <Separator className={`my-4 bg-gray-600 ${!isOpen ? "hidden" : ""}`} />
        {isOpen && (
          <Button
            variant="ghost"
            className="text-white hover:bg-accent justify-start"
          >
            <HelpCircle className="h-4 w-4 mr-2" />
            Help
          </Button>
        )}
      </div>
    </div>
  );
}

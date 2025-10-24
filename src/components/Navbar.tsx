"use client";

import { useTheme } from "next-themes";
import { useState, useEffect } from "react";  // إضافة useState و useEffect
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, Bell, Moon, Sun } from "lucide-react";
import { useAdminStore } from "@/store/auth";
import { ADMIN_INFO } from "@/lib/constants";
import LogoutButton from "./LogoutButton";
import { logoutAction } from "@/lib/logout";

export  function  Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);  
  
  const {admin, loadAdminFromCookie, setAdmin} = useAdminStore();
   useEffect(() => {
    setMounted(true);  // تعيين mounted إلى true بعد التحميل على العميل فقط
    // تحميل بيانات الـ admin من الـ cookie
    loadAdminFromCookie();
    // تشخيص البيانات
  }, [loadAdminFromCookie]);

  // إضافة useEffect إضافي لضمان وجود البيانات
  useEffect(() => {
    if (mounted && !admin) {
      console.log("No admin data found, using default data");
      setAdmin(ADMIN_INFO);
    }
  }, [mounted, admin, setAdmin]);

  useEffect(() => {
    console.log({admin}); 
  }, [admin]);

  if (!mounted) {
    // عرض placeholder (مثل دائرة رمادية) حتى يتم التحميل لتجنب الـ flash أو mismatch
    return (
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold text-primary">Medical Clinic</h1>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients or appointments..."
                className="w-[300px] pl-10 bg-secondary"
              />
            </div>
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            {/* Placeholder لزر الثيم حتى mounted */}
            <div className="h-8 w-8 bg-muted rounded-full" />
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/avatar.jpg" alt="Doctor" />
                  <AvatarFallback>D</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Dr. Ahmed</p>
                    <p className="text-xs leading-none text-muted-foreground">admin@clinic.com</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>الإعدادات</DropdownMenuItem>
                <DropdownMenuItem onClick={() => window.location.href = "/login"}>
                  تسجيل الخروج
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    );
  }

  // عرض الزر الحقيقي بعد التحميل
  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-bold text-primary">Medical Clinic</h1>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search patients or appointments..."
              className="w-[300px] pl-10 bg-secondary"
            />
          </div>
          <Button variant="ghost" size="sm">
            <Bell className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Avatar className="h-10 w-10">
                <AvatarImage src={admin?.image} alt="Doctor" />
                <AvatarFallback>D</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{admin?.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">{admin?.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="w-full text-left px-2 py-1.5 hover:bg-blue-500 rounded-md mt-1 text-sm  cursor-pointer"
                >
                  Sign Out
                </button>
              </form>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
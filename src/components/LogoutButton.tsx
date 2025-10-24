'use server'
import { cookies } from "next/headers";
import React from "react";
import { redirect } from "next/navigation";

const LogoutButton = async () => {
  const cookieStore = await cookies();
  const logout = async () => {
    cookieStore.delete("admin"); // حذف الكوكي
    redirect("/login");
  };
  return (
    <form action={logout}>
      <button type="submit" className="w-full text-left">
        Sign Out
      </button>
    </form>
  );
};

export default LogoutButton;

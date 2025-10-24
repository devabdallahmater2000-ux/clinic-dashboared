"use server"

import { redirect } from "next/navigation"
import { ADMIN_INFO } from "./constants"
import { cookies } from "next/headers"

export interface LoginState {
  error?: string
  success?: boolean
}

export const login = async (prevState: LoginState | undefined, formData: FormData): Promise<LoginState> => {
  const cookieStore = await cookies()

  const email = formData.get("email") as string | null
  const password = formData.get("password") as string | null

  if (!email || !password) {
    return { error: "Email and password are required" }
  }

  if (email === ADMIN_INFO.email && password === ADMIN_INFO.password) {
    cookieStore.set("admin", JSON.stringify(ADMIN_INFO), { path: "/" })
    redirect("/admin")
    // This code won't execute due to redirect, but TypeScript needs it for type consistency
    return { success: true }
  } else {
    return { error: "Invalid email or password" }
  }
}

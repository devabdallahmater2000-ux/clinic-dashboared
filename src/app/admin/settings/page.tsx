"use client";

import {  useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileFormData, profileSchema } from "@/lib/validations/settings";
import { PasswordFormData, passwordSchema } from "@/lib/validations/settings";
import { ClinicFormData, clinicSchema } from "@/lib/validations/settings";
import { useAdminStore } from "@/store/auth";
import { ADMIN_INFO } from "@/lib/constants";
import ProfileSettings from "./components/ProfileSettings";
import SecuritySettings from "./components/SecuritySettings";
import ClinicSettings from "./components/ClinicSettings";
import SystemSettings from "./components/SystemSettings";
export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [language, setLanguage] = useState("en");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [isBackupOpen, setIsBackupOpen] = useState(false);

  const { admin, setAdmin } = useAdminStore();
  // Form للملف الشخصي
  const profileForm = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: admin?.name ?? ADMIN_INFO.name,
      email: admin?.email ?? ADMIN_INFO.email,
      phone: admin?.phone ?? ADMIN_INFO.phone,
      dateOfBirth: admin?.birth ?? ADMIN_INFO.birth,
      image: admin?.image ?? ADMIN_INFO.image,
    },
  });

  // Form لكلمة المرور
  const passwordForm = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { current: "", new: "", confirm: "" },
  });

  // Form لمعلومات العيادة
  const clinicForm = useForm<ClinicFormData>({
    resolver: zodResolver(clinicSchema),
    defaultValues: {
      clinicName: "Medical Clinic",
      address: "123 Main St",
      hours: "9 AM - 5 PM",
      logo: "",
    },
  });


  const onProfileSubmit = (data: ProfileFormData) => {
    console.log("Profile updated:", data); // API call هنا
    const imageToSave: string = (data.image ?? admin?.image ?? ADMIN_INFO.image);
    setAdmin({
      email: data.email,
      password: "",
      name: data.name,
      phone: data.phone,
      image: imageToSave,
      birth: data.dateOfBirth,
    });
    
    profileForm.reset({ ...data, image: imageToSave });
  };

  const onPasswordSubmit = (data: PasswordFormData) => {
    if (data.new === data.confirm) {
      console.log("Password updated:", data); // API call
      passwordForm.reset();
      setIsPasswordOpen(false);
    }
  };

  const onClinicSubmit = (data: ClinicFormData) => {
    console.log("Clinic updated:", data); // API call
    clinicForm.reset(data);
  };

  const exportBackup = () => {
    const data = {
      profile: profileForm.getValues(),
      clinic: clinicForm.getValues(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "clinic-backup.json";
    a.click();
    setIsBackupOpen(false);
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: keyof ProfileFormData | keyof ClinicFormData
  ) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (fieldName === "image") {
          profileForm.setValue("image", reader.result as string, { shouldDirty: true });
        } else if (fieldName === "logo") {
          clinicForm.setValue("logo", reader.result as string, { shouldDirty: true });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">Settings</h1>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="clinic">Clinic Info</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <ProfileSettings
            profileForm={profileForm}
            onSubmit={onProfileSubmit}
            onFileChange={(e) => handleFileChange(e, "image")}
          />
        </TabsContent>

        <TabsContent value="security">
          <SecuritySettings
            twoFactorEnabled={twoFactorEnabled}
            setTwoFactorEnabled={setTwoFactorEnabled}
            isPasswordOpen={isPasswordOpen}
            setIsPasswordOpen={setIsPasswordOpen}
            passwordForm={passwordForm}
            onPasswordSubmit={onPasswordSubmit}
          />
        </TabsContent>

        <TabsContent value="clinic">
          <ClinicSettings
            clinicForm={clinicForm}
            onSubmit={onClinicSubmit}
            onFileChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFileChange(e, "logo")}
          />
        </TabsContent>

        <TabsContent value="system">
          <SystemSettings
            notificationsEnabled={notificationsEnabled}
            setNotificationsEnabled={setNotificationsEnabled}
            language={language}
            setLanguage={setLanguage}
            isBackupOpen={isBackupOpen}
            setIsBackupOpen={setIsBackupOpen}
            exportBackup={exportBackup}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";
import { ADMIN_INFO } from "@/lib/constants";
import { UseFormReturn } from "react-hook-form";
import { ProfileFormData } from "@/lib/validations/settings";

type Props = {
  profileForm: UseFormReturn<ProfileFormData>;
  onSubmit: (data: ProfileFormData) => void;
  onFileChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: keyof ProfileFormData
  ) => void;
};

export default function ProfileSettings({ profileForm, onSubmit, onFileChange }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <User className="h-5 w-5 mr-2" />
          Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={profileForm.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label className="mb-2 ms-1">Profile Image</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => onFileChange(e, "image")}
              className={cn(profileForm.formState.errors.image && "border-destructive")}
            />
            {profileForm.watch("image") && (
              <div className="mt-2">
                <Image
                  width={80}
                  height={80}
                  src={profileForm.watch("image") || ADMIN_INFO.image}
                  alt="Preview"
                  className="w-20 h-20 rounded-full object-cover"
                />
              </div>
            )}
            {profileForm.formState.errors.image && (
              <p className="text-sm text-destructive mt-1">
                {profileForm.formState.errors.image.message}
              </p>
            )}
          </div>
          <div>
            <Label className="mb-2 ms-1">Full Name</Label>
            <Input
              {...profileForm.register("name")}
              className={cn(profileForm.formState.errors.name && "border-destructive")}
            />
            {profileForm.formState.errors.name && (
              <p className="text-sm text-destructive mt-1">
                {profileForm.formState.errors.name.message}
              </p>
            )}
          </div>
          <div>
            <Label className="mb-2 ms-1">Email</Label>
            <Input
              type="email"
              {...profileForm.register("email")}
              className={cn(profileForm.formState.errors.email && "border-destructive")}
            />
            {profileForm.formState.errors.email && (
              <p className="text-sm text-destructive mt-1">
                {profileForm.formState.errors.email.message}
              </p>
            )}
          </div>
          <div>
            <Label className="mb-2 ms-1">Phone</Label>
            <Input
              {...profileForm.register("phone")}
              className={cn(profileForm.formState.errors.phone && "border-destructive")}
            />
            {profileForm.formState.errors.phone && (
              <p className="text-sm text-destructive mt-1">
                {profileForm.formState.errors.phone.message}
              </p>
            )}
          </div>
          <div>
            <Label className="mb-2 ms-1">Date of Birth</Label>
            <Input
              type="date"
              {...profileForm.register("dateOfBirth")}
              className={cn(
                profileForm.formState.errors.dateOfBirth && "border-destructive"
              )}
            />
            {profileForm.formState.errors.dateOfBirth && (
              <p className="text-sm text-destructive mt-1">
                {profileForm.formState.errors.dateOfBirth.message}
              </p>
            )}
          </div>
          <Button type="submit" className="w-full">
            Save Profile
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}



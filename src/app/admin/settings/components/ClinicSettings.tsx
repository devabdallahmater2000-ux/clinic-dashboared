"use client";

import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ClinicFormData } from "@/lib/validations/settings";
import { Upload, Building2, MapPin, Clock, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

interface ClinicSettingsProps {
  clinicForm: UseFormReturn<ClinicFormData>;
  onSubmit: (data: ClinicFormData) => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function ClinicSettings({
  clinicForm,
  onSubmit,
  onFileChange,
}: ClinicSettingsProps) {
  const { formState: {  isSubmitting } } = clinicForm;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-primary" />
          Clinic Information
        </CardTitle>
        <CardDescription>
          Update your clinics basic information and branding
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...clinicForm}>
          <form onSubmit={clinicForm.handleSubmit(onSubmit)} className="space-y-6">
            {/* Clinic Logo */}
            <FormField
              control={clinicForm.control}
              name="logo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <ImageIcon className="h-4 w-4" />
                    Clinic Logo
                  </FormLabel>
                  <FormControl>
                    <div className="space-y-4">
                      {field.value && (
                        <div className="flex items-center gap-4">
                          <Image width={80} height={80}
                            src={field.value}
                            alt="Clinic Logo"
                            className="h-20 w-20 rounded-lg object-cover border"
                          />
                          <div className="text-sm text-muted-foreground">
                            Current logo
                          </div>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={onFileChange}
                          className="hidden"
                          id="clinic-logo"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => document.getElementById('clinic-logo')?.click()}
                          className="flex items-center gap-2"
                        >
                          <Upload className="h-4 w-4" />
                          {field.value ? "Change Logo" : "Upload Logo"}
                        </Button>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Clinic Name */}
            <FormField
              control={clinicForm.control}
              name="clinicName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Clinic Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter clinic name"
                      {...field}
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Address */}
            <FormField
              control={clinicForm.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Address
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter clinic address"
                      {...field}
                      className="w-full min-h-[80px]"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Operating Hours */}
            <FormField
              control={clinicForm.control}
              name="hours"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Operating Hours
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., 9:00 AM - 5:00 PM, Monday - Friday"
                      {...field}
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => clinicForm.reset()}
                disabled={isSubmitting}
              >
                Reset
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="min-w-[120px]"
              >
                {isSubmitting ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

export default ClinicSettings;

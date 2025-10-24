"use client";


import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { UseFormReturn } from "react-hook-form";
import { PasswordFormData } from "@/lib/validations/settings";

type Props = {
  twoFactorEnabled: boolean;
  setTwoFactorEnabled: (value: boolean) => void;
  isPasswordOpen: boolean;
  setIsPasswordOpen: (value: boolean) => void;
  passwordForm: UseFormReturn<PasswordFormData>;
  onPasswordSubmit: (data: PasswordFormData) => void;
};


export default function SecuritySettings({
  twoFactorEnabled,
  setTwoFactorEnabled,
  isPasswordOpen,
  setIsPasswordOpen,
  passwordForm,
  onPasswordSubmit,
}: Props) {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Lock className="h-5 w-5 mr-2" />
            Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="mb-2 ms-1">Two-Factor Authentication</Label>
              <p className="text-sm text-muted-foreground">Enable 2FA for extra security.</p>
            </div>
            <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
          </div>
          <Button onClick={() => setIsPasswordOpen(true)} variant="outline">
            Change Password
          </Button>
        </CardContent>
      </Card>

      <Dialog open={isPasswordOpen} onOpenChange={setIsPasswordOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>Enter your current password and new one.</DialogDescription>
          </DialogHeader>
          <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
            <div>
              <Label className="mb-2 ms-1">Current Password</Label>
              <Input
                type="password"
                {...passwordForm.register("current")}
                className={cn(passwordForm.formState.errors.current && "border-destructive")}
              />
              {passwordForm.formState.errors.current && (
                <p className="text-sm text-destructive mt-1">
                  {passwordForm.formState.errors.current.message}
                </p>
              )}
            </div>
            <div>
              <Label className="mb-2 ms-1">New Password</Label>
              <Input
                type="password"
                {...passwordForm.register("new")}
                className={cn(passwordForm.formState.errors.new && "border-destructive")}
              />
              {passwordForm.formState.errors.new && (
                <p className="text-sm text-destructive mt-1">
                  {passwordForm.formState.errors.new.message}
                </p>
              )}
            </div>
            <div>
              <Label className="mb-2 ms-1">Confirm New Password</Label>
              <Input
                type="password"
                {...passwordForm.register("confirm")}
                className={cn(passwordForm.formState.errors.confirm && "border-destructive")}
              />
              {passwordForm.formState.errors.confirm && (
                <p className="text-sm text-destructive mt-1">
                  {passwordForm.formState.errors.confirm.message}
                </p>
              )}
            </div>
            <DialogFooter>
              <Button type="submit">Update Password</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}



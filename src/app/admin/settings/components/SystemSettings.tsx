"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Download } from "lucide-react";

type Props = {
  notificationsEnabled: boolean;
  setNotificationsEnabled: (value: boolean) => void;
  language: string;
  setLanguage: (value: string) => void;
  isBackupOpen: boolean;
  setIsBackupOpen: (value: boolean) => void;
  exportBackup: () => void;
};

export default function SystemSettings({
  notificationsEnabled,
  setNotificationsEnabled,
  language,
  setLanguage,
  isBackupOpen,
  setIsBackupOpen,
  exportBackup,
}: Props) {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">System Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="mb-2 ms-1">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">Enable email notifications for new bookings.</p>
            </div>
            <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
          </div>
          <div>
            <Label className="mb-2 ms-1">Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger>
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ar">Arabic</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="mb-2 ms-1">Dark Mode</Label>
              <p className="text-sm text-muted-foreground">Enable dark theme for better night viewing.</p>
            </div>
          </div>
          <Button onClick={() => setIsBackupOpen(true)} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Data Backup
          </Button>
        </CardContent>
      </Card>

      <Dialog open={isBackupOpen} onOpenChange={setIsBackupOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Export Data</DialogTitle>
            <DialogDescription>Download your clinic data as JSON.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={exportBackup}>Download Backup</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}




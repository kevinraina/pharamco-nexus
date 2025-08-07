import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { 
  Settings, 
  Database, 
  Bell, 
  Shield, 
  Trash2, 
  Download,
  Upload,
  RefreshCw
} from "lucide-react";
import { useState } from "react";

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    autoBackup: true,
    maintenanceMode: false,
    sessionTimeout: 30,
    maxLoginAttempts: 3,
  });

  const handleSave = () => {
    // In a real app, this would save to backend
    localStorage.setItem('pharmacy_settings', JSON.stringify(settings));
    alert('Settings saved successfully!');
  };

  const handleExportData = () => {
    // Export all data as JSON
    const allData = {
      users: localStorage.getItem('pharmaco_users'),
      patients: localStorage.getItem('pharmaco_patients'),
      prescriptions: localStorage.getItem('pharmaco_prescriptions'),
      orders: localStorage.getItem('pharmaco_orders'),
      notifications: localStorage.getItem('pharmaco_notifications'),
      prescriptionRequests: localStorage.getItem('pharmaco_prescription_requests'),
    };
    
    const dataStr = JSON.stringify(allData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pharmacy-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClearAllData = () => {
    if (window.confirm('⚠️ WARNING: This will delete ALL data including users, prescriptions, orders, and notifications. This action cannot be undone. Are you absolutely sure?')) {
      if (window.confirm('This is your final confirmation. All data will be permanently deleted. Continue?')) {
        localStorage.clear();
        alert('All data has been cleared. The page will now reload.');
        window.location.reload();
      }
    }
  };

  const handleResetDemo = () => {
    if (window.confirm('Reset to demo data? This will clear current data and restore default test accounts.')) {
      localStorage.clear();
      alert('Demo data reset complete. The page will now reload.');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">System Settings</h1>
        <Button onClick={handleSave}>
          <Settings className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notification Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="emailNotifications">Email Notifications</Label>
              <Switch
                id="emailNotifications"
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => setSettings({...settings, emailNotifications: checked})}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="smsNotifications">SMS Notifications</Label>
              <Switch
                id="smsNotifications"
                checked={settings.smsNotifications}
                onCheckedChange={(checked) => setSettings({...settings, smsNotifications: checked})}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="autoBackup">Automatic Backups</Label>
              <Switch
                id="autoBackup"
                checked={settings.autoBackup}
                onCheckedChange={(checked) => setSettings({...settings, autoBackup: checked})}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
              <Input
                id="sessionTimeout"
                type="number"
                value={settings.sessionTimeout}
                onChange={(e) => setSettings({...settings, sessionTimeout: parseInt(e.target.value)})}
              />
            </div>
            <div>
              <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
              <Input
                id="maxLoginAttempts"
                type="number"
                value={settings.maxLoginAttempts}
                onChange={(e) => setSettings({...settings, maxLoginAttempts: parseInt(e.target.value)})}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
              <Switch
                id="maintenanceMode"
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) => setSettings({...settings, maintenanceMode: checked})}
              />
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Data Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={handleExportData} variant="outline" className="w-full">
              <Download className="h-4 w-4 mr-2" />
              Export All Data
            </Button>
            
            <Button variant="outline" className="w-full" disabled>
              <Upload className="h-4 w-4 mr-2" />
              Import Data (Coming Soon)
            </Button>

            <Separator />
            
            <Button onClick={handleResetDemo} variant="outline" className="w-full">
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset to Demo Data
            </Button>

            <Button 
              onClick={handleClearAllData} 
              variant="destructive" 
              className="w-full"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All Data
            </Button>
            
            <p className="text-xs text-muted-foreground">
              ⚠️ Clearing all data will permanently delete all users, prescriptions, orders, and settings.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* System Information */}
      <Card>
        <CardHeader>
          <CardTitle>System Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <Label>Version</Label>
              <p className="font-mono">v1.0.0</p>
            </div>
            <div>
              <Label>Database Version</Label>
              <p className="font-mono">3.0</p>
            </div>
            <div>
              <Label>Last Backup</Label>
              <p className="font-mono">Manual Only</p>
            </div>
            <div>
              <Label>Uptime</Label>
              <p className="font-mono">Session Based</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSettings;

"use client";

import * as React from "react";
import {
  User, Bell, Shield, Key, Palette, FileText,
  Save, RefreshCw, Copy, Eye, EyeOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import {
  SettingsSection,
  FieldRow,
  Toggle,
  TextInput,
  SelectInput,
} from "@/components/settings/SettingsSection";
import { useThemeContext } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "profile",        label: "Profile",         icon: User },
  { id: "verification",   label: "Verification",    icon: Shield },
  { id: "notifications",  label: "Notifications",   icon: Bell },
  { id: "appearance",     label: "Appearance",      icon: Palette },
  { id: "compliance",     label: "Compliance",      icon: FileText },
  { id: "api",            label: "API & Webhooks",  icon: Key },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function IdentitySettingsPage() {
  const [activeTab, setActiveTab] = React.useState<TabId>("profile");
  const { resolvedTheme, setTheme } = useThemeContext();

  // Profile
  const [profile, setProfile] = React.useState({
    name: "Jane Doe",
    email: "jane.doe@identityguard.io",
    department: "Compliance",
    role: "Verification Admin",
    timezone: "America/New_York",
  });

  // Verification settings
  const [verif, setVerif] = React.useState({
    autoApprove: false,
    requireFaceMatch: true,
    requireDocScan: true,
    allowRetry: true,
    maxRetries: "3",
    expiryDays: "30",
    strictMode: false,
  });

  // Notifications
  const [notifs, setNotifs] = React.useState({
    verificationComplete: true,
    verificationFailed: true,
    pendingReview: true,
    dailyDigest: false,
    suspiciousActivity: true,
    complianceAlerts: true,
  });

  // API key visibility
  const [showKey, setShowKey] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const apiKey = "ig_live_mK7pQ3rS8nL5vT9wY2jH4cB1xZ6";

  const copyKey = () => {
    navigator.clipboard.writeText(apiKey).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Settings"
        description="Manage your IdentityGuard account and verification preferences"
      />

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* ── Sidebar tabs ── */}
        <nav className="flex shrink-0 flex-row gap-1 overflow-x-auto lg:w-44 lg:flex-col">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={cn(
                "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                activeTab === id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        {/* ── Tab content ── */}
        <div className="min-w-0 flex-1 space-y-5">

          {/* ── PROFILE ── */}
          {activeTab === "profile" && (
            <>
              <SettingsSection
                title="Personal Information"
                description="Update your account details"
              >
                <FieldRow label="Full Name">
                  <TextInput
                    value={profile.name}
                    onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                  />
                </FieldRow>
                <FieldRow label="Email Address">
                  <TextInput
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                  />
                </FieldRow>
                <FieldRow label="Department">
                  <TextInput
                    value={profile.department}
                    onChange={(e) => setProfile((p) => ({ ...p, department: e.target.value }))}
                  />
                </FieldRow>
                <FieldRow label="Role" hint="Contact your admin to change your role">
                  <TextInput value={profile.role} disabled />
                </FieldRow>
                <FieldRow label="Timezone">
                  <SelectInput
                    value={profile.timezone}
                    onChange={(e) => setProfile((p) => ({ ...p, timezone: e.target.value }))}
                    options={[
                      { value: "America/New_York",    label: "Eastern Time (ET)" },
                      { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
                      { value: "Europe/London",       label: "GMT / London" },
                      { value: "Asia/Kolkata",        label: "India Standard Time" },
                    ]}
                  />
                </FieldRow>
              </SettingsSection>
              <div className="flex justify-end">
                <Button size="sm" className="gap-2">
                  <Save className="size-4" /> Save Changes
                </Button>
              </div>
            </>
          )}

          {/* ── VERIFICATION ── */}
          {activeTab === "verification" && (
            <>
              <SettingsSection
                title="Verification Rules"
                description="Configure how identity verification is performed"
              >
                <FieldRow label="Require Document Scan" hint="ID card or driver's licence required">
                  <Toggle
                    checked={verif.requireDocScan}
                    onChange={(v) => setVerif((s) => ({ ...s, requireDocScan: v }))}
                  />
                </FieldRow>
                <FieldRow label="Require Face Match" hint="Compare selfie against document photo">
                  <Toggle
                    checked={verif.requireFaceMatch}
                    onChange={(v) => setVerif((s) => ({ ...s, requireFaceMatch: v }))}
                  />
                </FieldRow>
                <FieldRow label="Strict Mode" hint="Reject borderline matches automatically">
                  <Toggle
                    checked={verif.strictMode}
                    onChange={(v) => setVerif((s) => ({ ...s, strictMode: v }))}
                    label={verif.strictMode ? "On" : "Off"}
                  />
                </FieldRow>
                <FieldRow label="Auto-Approve Verified Users" hint="Skip manual review for high-confidence matches">
                  <Toggle
                    checked={verif.autoApprove}
                    onChange={(v) => setVerif((s) => ({ ...s, autoApprove: v }))}
                  />
                </FieldRow>
              </SettingsSection>

              <SettingsSection
                title="Retry & Expiry"
                description="Control retry limits and verification expiry"
              >
                <FieldRow label="Allow Retry on Failure">
                  <Toggle
                    checked={verif.allowRetry}
                    onChange={(v) => setVerif((s) => ({ ...s, allowRetry: v }))}
                  />
                </FieldRow>
                <FieldRow label="Max Retries" hint="Maximum attempts before locking">
                  <SelectInput
                    value={verif.maxRetries}
                    onChange={(e) => setVerif((s) => ({ ...s, maxRetries: e.target.value }))}
                    options={[
                      { value: "1", label: "1 attempt" },
                      { value: "2", label: "2 attempts" },
                      { value: "3", label: "3 attempts" },
                      { value: "5", label: "5 attempts" },
                    ]}
                  />
                </FieldRow>
                <FieldRow label="Verification Expiry" hint="Days before re-verification is required">
                  <SelectInput
                    value={verif.expiryDays}
                    onChange={(e) => setVerif((s) => ({ ...s, expiryDays: e.target.value }))}
                    options={[
                      { value: "7",   label: "7 days" },
                      { value: "30",  label: "30 days" },
                      { value: "90",  label: "90 days" },
                      { value: "365", label: "1 year" },
                      { value: "0",   label: "Never expires" },
                    ]}
                  />
                </FieldRow>
              </SettingsSection>

              <div className="flex justify-end">
                <Button size="sm" className="gap-2">
                  <Save className="size-4" /> Save Rules
                </Button>
              </div>
            </>
          )}

          {/* ── NOTIFICATIONS ── */}
          {activeTab === "notifications" && (
            <SettingsSection
              title="Notification Preferences"
              description="Choose which events trigger notifications"
            >
              {(
                [
                  { key: "verificationComplete",  label: "Verification Complete",    hint: "Notify when a user is successfully verified" },
                  { key: "verificationFailed",    label: "Verification Failed",      hint: "Alert when verification fails" },
                  { key: "pendingReview",         label: "Pending Manual Review",    hint: "Notify when a case needs human review" },
                  { key: "suspiciousActivity",    label: "Suspicious Activity",      hint: "Alert on potential identity fraud" },
                  { key: "complianceAlerts",      label: "Compliance Alerts",        hint: "Regulatory and compliance notifications" },
                  { key: "dailyDigest",           label: "Daily Digest Email",       hint: "Summary of all verifications each day" },
                ] as const
              ).map(({ key, label, hint }) => (
                <FieldRow key={key} label={label} hint={hint}>
                  <Toggle
                    checked={notifs[key]}
                    onChange={(v) => setNotifs((n) => ({ ...n, [key]: v }))}
                  />
                </FieldRow>
              ))}
              <div className="flex justify-end pt-2">
                <Button size="sm" className="gap-2">
                  <Save className="size-4" /> Save Preferences
                </Button>
              </div>
            </SettingsSection>
          )}

          {/* ── APPEARANCE ── */}
          {activeTab === "appearance" && (
            <SettingsSection
              title="Appearance"
              description="Customise the look and feel of your dashboard"
            >
              <FieldRow label="Theme" hint="Choose your preferred colour scheme">
                <div className="flex gap-3">
                  {(["light", "dark", "system"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-xl border-2 p-3 text-xs font-medium capitalize transition-colors",
                        resolvedTheme === t
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-muted-foreground"
                      )}
                    >
                      <div className={cn(
                        "h-10 w-16 rounded-md border border-border",
                        t === "dark"  ? "bg-[#111827]" :
                        t === "light" ? "bg-white" :
                        "bg-gradient-to-br from-white to-[#111827]"
                      )} />
                      {t}
                    </button>
                  ))}
                </div>
              </FieldRow>
              <FieldRow label="Table Row Density">
                <SelectInput
                  defaultValue="comfortable"
                  options={[
                    { value: "compact",     label: "Compact" },
                    { value: "comfortable", label: "Comfortable" },
                    { value: "spacious",    label: "Spacious" },
                  ]}
                />
              </FieldRow>
            </SettingsSection>
          )}

          {/* ── COMPLIANCE ── */}
          {activeTab === "compliance" && (
            <SettingsSection
              title="Compliance & Data Retention"
              description="Configure data handling to meet regulatory requirements"
            >
              <FieldRow label="Data Retention Period" hint="How long verification records are stored">
                <SelectInput
                  defaultValue="365"
                  options={[
                    { value: "90",  label: "90 days" },
                    { value: "180", label: "6 months" },
                    { value: "365", label: "1 year" },
                    { value: "730", label: "2 years" },
                    { value: "0",   label: "Indefinite" },
                  ]}
                />
              </FieldRow>
              <FieldRow label="GDPR Compliance Mode" hint="Automatically anonymise PII after retention period">
                <Toggle checked={true} onChange={() => {}} label="Enabled" />
              </FieldRow>
              <FieldRow label="Audit Log Retention" hint="Keep detailed audit trails">
                <SelectInput
                  defaultValue="730"
                  options={[
                    { value: "365", label: "1 year" },
                    { value: "730", label: "2 years" },
                    { value: "0",   label: "Indefinite" },
                  ]}
                />
              </FieldRow>
              <FieldRow label="Export User Data" hint="Download all stored data for a user (GDPR Article 20)">
                <Button size="sm" variant="outline">Request Export</Button>
              </FieldRow>
              <FieldRow label="Delete User Data" hint="Permanently erase all data for a user">
                <Button size="sm" variant="destructive">Request Deletion</Button>
              </FieldRow>
            </SettingsSection>
          )}

          {/* ── API ── */}
          {activeTab === "api" && (
            <>
              <SettingsSection
                title="API Key"
                description="Use this key to authenticate IdentityGuard API requests"
              >
                <FieldRow label="Live API Key">
                  <div className="flex items-center gap-2">
                    <code className="flex-1 rounded bg-muted px-2 py-1.5 font-mono text-xs">
                      {showKey ? apiKey : apiKey.slice(0, 10) + "•".repeat(20) + apiKey.slice(-4)}
                    </code>
                    <button
                      onClick={() => setShowKey((v) => !v)}
                      className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      {showKey ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                    </button>
                    <button
                      onClick={copyKey}
                      className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <Copy className="size-3.5" />
                    </button>
                    {copied && <span className="text-xs text-green-500">Copied!</span>}
                  </div>
                </FieldRow>
                <div className="flex justify-end">
                  <Button size="sm" variant="outline" className="gap-2">
                    <RefreshCw className="size-4" /> Regenerate Key
                  </Button>
                </div>
              </SettingsSection>

              <SettingsSection
                title="Webhook"
                description="Receive real-time verification events at your endpoint"
              >
                <FieldRow label="Webhook URL">
                  <TextInput
                    placeholder="https://your-server.com/webhook/identity"
                    defaultValue="https://api.example.com/hooks/identity"
                  />
                </FieldRow>
                <FieldRow label="Events to Send">
                  <div className="space-y-2">
                    {[
                      "identity.verified",
                      "identity.failed",
                      "identity.pending",
                      "identity.expired",
                    ].map((ev) => (
                      <label key={ev} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="rounded border-border accent-primary"
                        />
                        <code className="text-xs text-muted-foreground">{ev}</code>
                      </label>
                    ))}
                  </div>
                </FieldRow>
                <div className="flex justify-end">
                  <Button size="sm" className="gap-2">
                    <Save className="size-4" /> Save Webhook
                  </Button>
                </div>
              </SettingsSection>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

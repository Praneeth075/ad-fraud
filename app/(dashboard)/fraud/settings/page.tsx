"use client";

import * as React from "react";
import {
  User, Bell, Shield, Key, Palette, Globe,
  Save, RefreshCw, Copy, Eye, EyeOff, Trash2,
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

// ── Mock API keys ─────────────────────────────────────────────────────────────
const mockApiKeys = [
  { id: "key_1", name: "Production Key",   key: "fs_live_xK9mP2qR7nL4vT8wY3jH6cB", created: "Oct 1, 2024",  lastUsed: "Today" },
  { id: "key_2", name: "Development Key",  key: "fs_test_aZ5dW1eU9oI2sN6fG0hJ4kM", created: "Sep 15, 2024", lastUsed: "Yesterday" },
];

// ── Tabs ──────────────────────────────────────────────────────────────────────
const tabs = [
  { id: "profile",       label: "Profile",       icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance",   label: "Appearance",    icon: Palette },
  { id: "security",     label: "Security",      icon: Shield },
  { id: "api",          label: "API Keys",      icon: Key },
  { id: "integrations", label: "Integrations",  icon: Globe },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function FraudSettingsPage() {
  const [activeTab, setActiveTab] = React.useState<TabId>("profile");
  const { resolvedTheme, setTheme } = useThemeContext();

  // Profile state
  const [profile, setProfile] = React.useState({
    name: "Admin User",
    email: "admin@fraudshield.io",
    company: "FraudShield Inc.",
    role: "Super Admin",
    timezone: "America/New_York",
    language: "en",
  });

  // Notification toggles
  const [notifs, setNotifs] = React.useState({
    emailAlerts: true,
    highIvtAlerts: true,
    weeklyReport: true,
    campaignAlerts: false,
    systemUpdates: true,
    slackAlerts: false,
  });

  // Security state
  const [twoFactor, setTwoFactor] = React.useState(false);
  const [sessionTimeout, setSessionTimeout] = React.useState("30");

  // API key visibility
  const [visibleKeys, setVisibleKeys] = React.useState<Record<string, boolean>>({});
  const [copied, setCopied] = React.useState<string | null>(null);

  const toggleKeyVisibility = (id: string) =>
    setVisibleKeys((prev) => ({ ...prev, [id]: !prev[id] }));

  const copyKey = (id: string, key: string) => {
    navigator.clipboard.writeText(key).catch(() => {});
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const maskKey = (key: string) =>
    key.slice(0, 10) + "•".repeat(20) + key.slice(-4);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Settings"
        description="Manage your FraudShield account and preferences"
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
                description="Update your name, email and account details"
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
                <FieldRow label="Company">
                  <TextInput
                    value={profile.company}
                    onChange={(e) => setProfile((p) => ({ ...p, company: e.target.value }))}
                  />
                </FieldRow>
                <FieldRow label="Role" hint="Contact your admin to change your role">
                  <TextInput value={profile.role} disabled />
                </FieldRow>
              </SettingsSection>

              <SettingsSection
                title="Regional Settings"
                description="Set your timezone and language preferences"
              >
                <FieldRow label="Timezone">
                  <SelectInput
                    value={profile.timezone}
                    onChange={(e) => setProfile((p) => ({ ...p, timezone: e.target.value }))}
                    options={[
                      { value: "America/New_York",    label: "Eastern Time (ET)" },
                      { value: "America/Chicago",     label: "Central Time (CT)" },
                      { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
                      { value: "Europe/London",       label: "GMT / London" },
                      { value: "Europe/Berlin",       label: "Central European Time" },
                      { value: "Asia/Kolkata",        label: "India Standard Time" },
                      { value: "Asia/Shanghai",       label: "China Standard Time" },
                    ]}
                  />
                </FieldRow>
                <FieldRow label="Language">
                  <SelectInput
                    value={profile.language}
                    onChange={(e) => setProfile((p) => ({ ...p, language: e.target.value }))}
                    options={[
                      { value: "en", label: "English" },
                      { value: "es", label: "Spanish" },
                      { value: "fr", label: "French" },
                      { value: "de", label: "German" },
                      { value: "zh", label: "Chinese" },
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

          {/* ── NOTIFICATIONS ── */}
          {activeTab === "notifications" && (
            <SettingsSection
              title="Notification Preferences"
              description="Choose how and when you receive alerts"
            >
              {(
                [
                  { key: "emailAlerts",    label: "Email Alerts",          hint: "Receive fraud alerts via email" },
                  { key: "highIvtAlerts",  label: "High IVT Alerts",       hint: "Alert when IVT exceeds threshold" },
                  { key: "weeklyReport",   label: "Weekly Summary Report",  hint: "Auto-send weekly digest every Monday" },
                  { key: "campaignAlerts", label: "Campaign Alerts",        hint: "Notify on campaign anomalies" },
                  { key: "systemUpdates",  label: "System Updates",         hint: "Platform maintenance and release notes" },
                  { key: "slackAlerts",    label: "Slack Notifications",    hint: "Send alerts to your Slack workspace" },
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
                        resolvedTheme === t || (t === "system" && !["light","dark"].includes(resolvedTheme ?? ""))
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-muted-foreground"
                      )}
                    >
                      {/* Mini preview swatch */}
                      <div className={cn(
                        "h-10 w-16 rounded-md border border-border",
                        t === "dark"   ? "bg-[#111827]" :
                        t === "light"  ? "bg-white" :
                        "bg-gradient-to-br from-white to-[#111827]"
                      )} />
                      {t}
                    </button>
                  ))}
                </div>
              </FieldRow>

              <FieldRow label="Dashboard Density" hint="Control how compact the UI feels">
                <SelectInput
                  defaultValue="comfortable"
                  options={[
                    { value: "compact",     label: "Compact" },
                    { value: "comfortable", label: "Comfortable" },
                    { value: "spacious",    label: "Spacious" },
                  ]}
                />
              </FieldRow>

              <FieldRow label="Chart Animation" hint="Animate charts on load">
                <Toggle checked={true} onChange={() => {}} label="Enabled" />
              </FieldRow>
            </SettingsSection>
          )}

          {/* ── SECURITY ── */}
          {activeTab === "security" && (
            <>
              <SettingsSection
                title="Account Security"
                description="Manage your password and authentication settings"
              >
                <FieldRow label="Current Password">
                  <TextInput type="password" placeholder="••••••••" />
                </FieldRow>
                <FieldRow label="New Password">
                  <TextInput type="password" placeholder="••••••••" />
                </FieldRow>
                <FieldRow label="Confirm New Password">
                  <TextInput type="password" placeholder="••••••••" />
                </FieldRow>
                <div className="flex justify-end">
                  <Button size="sm" variant="outline" className="gap-2">
                    <RefreshCw className="size-4" /> Update Password
                  </Button>
                </div>
              </SettingsSection>

              <SettingsSection
                title="Two-Factor Authentication"
                description="Add an extra layer of security to your account"
              >
                <FieldRow
                  label="Enable 2FA"
                  hint="Use an authenticator app (Google Authenticator, Authy)"
                >
                  <Toggle
                    checked={twoFactor}
                    onChange={setTwoFactor}
                    label={twoFactor ? "Enabled" : "Disabled"}
                  />
                </FieldRow>
                {twoFactor && (
                  <div className="rounded-lg border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
                    Scan the QR code with your authenticator app to complete setup.
                    <div className="mt-3 flex h-24 w-24 items-center justify-center rounded-lg border border-border bg-white text-xs text-black">
                      QR Code
                    </div>
                  </div>
                )}
              </SettingsSection>

              <SettingsSection
                title="Session Settings"
                description="Control how long your session stays active"
              >
                <FieldRow label="Session Timeout" hint="Auto-logout after inactivity">
                  <SelectInput
                    value={sessionTimeout}
                    onChange={(e) => setSessionTimeout(e.target.value)}
                    options={[
                      { value: "15",  label: "15 minutes" },
                      { value: "30",  label: "30 minutes" },
                      { value: "60",  label: "1 hour" },
                      { value: "240", label: "4 hours" },
                      { value: "0",   label: "Never" },
                    ]}
                  />
                </FieldRow>
              </SettingsSection>
            </>
          )}

          {/* ── API KEYS ── */}
          {activeTab === "api" && (
            <>
              <SettingsSection
                title="API Keys"
                description="Manage keys used to access the FraudShield API"
              >
                <div className="space-y-3">
                  {mockApiKeys.map((k) => (
                    <div
                      key={k.id}
                      className="rounded-lg border border-border bg-muted/20 p-4"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">{k.name}</p>
                          <p className="text-xs text-muted-foreground">
                            Created {k.created} · Last used {k.lastUsed}
                          </p>
                        </div>
                        <Button
                          variant="destructive"
                          size="xs"
                          className="gap-1"
                        >
                          <Trash2 className="size-3" /> Revoke
                        </Button>
                      </div>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 rounded bg-muted px-2 py-1.5 font-mono text-xs">
                          {visibleKeys[k.id] ? k.key : maskKey(k.key)}
                        </code>
                        <button
                          onClick={() => toggleKeyVisibility(k.id)}
                          className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                          aria-label="Toggle visibility"
                        >
                          {visibleKeys[k.id] ? (
                            <EyeOff className="size-3.5" />
                          ) : (
                            <Eye className="size-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => copyKey(k.id, k.key)}
                          className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                          aria-label="Copy key"
                        >
                          <Copy className="size-3.5" />
                        </button>
                        {copied === k.id && (
                          <span className="text-xs text-green-500">Copied!</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Button size="sm" className="gap-2">
                    <Key className="size-4" /> Generate New Key
                  </Button>
                </div>
              </SettingsSection>

              <SettingsSection
                title="Webhook Settings"
                description="Configure endpoints to receive real-time fraud events"
              >
                <FieldRow label="Webhook URL" hint="POST requests will be sent here">
                  <TextInput
                    placeholder="https://your-server.com/webhook/fraud"
                    defaultValue="https://api.example.com/hooks/fraudshield"
                  />
                </FieldRow>
                <FieldRow label="Secret Token" hint="Used to verify webhook signatures">
                  <TextInput type="password" defaultValue="whsec_mocktoken123" />
                </FieldRow>
                <FieldRow label="Active Events">
                  <div className="space-y-2">
                    {["fraud.detected", "ivt.threshold_exceeded", "campaign.anomaly", "report.generated"].map((ev) => (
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

          {/* ── INTEGRATIONS ── */}
          {activeTab === "integrations" && (
            <SettingsSection
              title="Integrations"
              description="Connect FraudShield with your existing tools"
            >
              {(
                [
                  { name: "Google Analytics",  desc: "Sync traffic data with GA4",              connected: true,  logo: "GA" },
                  { name: "Slack",             desc: "Send fraud alerts to Slack channels",      connected: false, logo: "SL" },
                  { name: "Salesforce",        desc: "Sync campaign data with Salesforce CRM",   connected: false, logo: "SF" },
                  { name: "Google Ads",        desc: "Block fraudulent traffic in Google Ads",   connected: true,  logo: "GD" },
                  { name: "Meta Ads",          desc: "Protect Meta ad campaigns from fraud",     connected: false, logo: "FB" },
                  { name: "Zapier",            desc: "Automate workflows with 5000+ apps",       connected: false, logo: "ZP" },
                ]
              ).map((integration) => (
                <div
                  key={integration.name}
                  className="flex items-center justify-between gap-4 rounded-lg border border-border p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-xs font-bold text-muted-foreground">
                      {integration.logo}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{integration.name}</p>
                      <p className="text-xs text-muted-foreground">{integration.desc}</p>
                    </div>
                  </div>
                  <Button
                    size="xs"
                    variant={integration.connected ? "outline" : "default"}
                  >
                    {integration.connected ? "Disconnect" : "Connect"}
                  </Button>
                </div>
              ))}
            </SettingsSection>
          )}

        </div>
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import { Phone, FileText, Upload, CheckCircle2, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useVerification } from "@/hooks/useVerification";

export function ScanPanel() {
  const {
    phoneNumber,
    setPhoneNumber,
    scanState,
    documentProgress,
    isVerified,
    userProfile,
    startPhoneVerification,
    startDocumentScan,
  } = useVerification();

  return (
    <Card>
      <CardHeader className="border-b border-border pb-3">
        <CardTitle className="text-sm">Identity Scanning &amp; Verification</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {/* Phone Verification */}
        <div className="flex items-center justify-between rounded-lg border border-border p-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
              <Phone className="size-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">Phone Number Verification</p>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="mt-1 w-full rounded border border-border bg-background px-2 py-1 text-xs outline-none focus:border-ring"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isVerified && <StatusBadge status="Active" />}
            <Button
              size="xs"
              onClick={() => startPhoneVerification(phoneNumber)}
              disabled={!phoneNumber || scanState === "scanning"}
            >
              {scanState === "scanning" ? (
                <Loader2 className="size-3 animate-spin" />
              ) : (
                "Verify"
              )}
            </Button>
          </div>
        </div>

        {/* Document Scan */}
        <div className="rounded-lg border border-border p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                <FileText className="size-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">
                  Document Scan (ID Card/Driver&apos;s License)
                </p>
                {documentProgress > 0 && documentProgress < 100 && (
                  <p className="text-xs text-muted-foreground">
                    Processing – {documentProgress}% Complete
                  </p>
                )}
                {documentProgress === 100 && (
                  <p className="flex items-center gap-1 text-xs text-green-600">
                    <CheckCircle2 className="size-3" /> Scan complete
                  </p>
                )}
              </div>
            </div>
          </div>
          {documentProgress > 0 && documentProgress < 100 && (
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${documentProgress}%` }}
              />
            </div>
          )}
        </div>

        {/* Upload */}
        <div className="flex items-center justify-between rounded-lg border border-dashed border-border p-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
              <Upload className="size-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">Upload ID Document</p>
              <p className="text-xs text-muted-foreground">
                Document Scan (ID Card/Driver&apos;s License)
              </p>
            </div>
          </div>
          <Button size="xs" variant="outline" onClick={startDocumentScan}>
            Upload ID Document
          </Button>
        </div>

        {/* User Profile (shown after scan) */}
        {userProfile && (
          <div className="rounded-lg border border-border p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-medium">User Profile Information</p>
              <StatusBadge status="Verified" />
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
              <dt className="text-muted-foreground">Full Name:</dt>
              <dd className="font-medium">{userProfile.fullName}</dd>
              <dt className="text-muted-foreground">Date of Birth:</dt>
              <dd className="font-medium">{userProfile.dateOfBirth}</dd>
              <dt className="text-muted-foreground">Address:</dt>
              <dd className="font-medium">{userProfile.address}</dd>
              <dt className="text-muted-foreground">National ID:</dt>
              <dd className="font-mono font-medium">{userProfile.nationalId}</dd>
            </dl>
          </div>
        )}

        {/* Scanning placeholder */}
        {!userProfile && (
          <div className="rounded-lg border border-border p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-medium">User Profile Information</p>
              <Button size="xs" variant="outline">
                Verifying Profile
              </Button>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
              {["Full Name", "Date of Birth", "Address", "National ID"].map((field) => (
                <React.Fragment key={field}>
                  <dt className="text-muted-foreground">{field}:</dt>
                  <dd className="italic text-muted-foreground">[Scanning...]</dd>
                </React.Fragment>
              ))}
            </dl>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

"use client";

import { useState, useCallback } from "react";
import { mockUserProfile, scanResults } from "@/data/identity";

type ScanState = "idle" | "scanning" | "complete" | "error";

export function useVerification() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [scanState, setScanState] = useState<ScanState>("idle");
  const [documentProgress, setDocumentProgress] = useState(0);
  const [isVerified, setIsVerified] = useState(false);
  const [userProfile, setUserProfile] = useState<typeof mockUserProfile | null>(null);

  const startPhoneVerification = useCallback((phone: string) => {
    setPhoneNumber(phone);
    setScanState("scanning");

    // Simulate async verification
    setTimeout(() => {
      setScanState("complete");
      setIsVerified(true);
    }, 2000);
  }, []);

  const startDocumentScan = useCallback(() => {
    setScanState("scanning");
    setDocumentProgress(0);

    const interval = setInterval(() => {
      setDocumentProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanState("complete");
          setUserProfile(mockUserProfile);
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  }, []);

  const reset = useCallback(() => {
    setPhoneNumber("");
    setScanState("idle");
    setDocumentProgress(0);
    setIsVerified(false);
    setUserProfile(null);
  }, []);

  return {
    phoneNumber,
    setPhoneNumber,
    scanState,
    documentProgress,
    isVerified,
    userProfile,
    scanResults,
    startPhoneVerification,
    startDocumentScan,
    reset,
  };
}

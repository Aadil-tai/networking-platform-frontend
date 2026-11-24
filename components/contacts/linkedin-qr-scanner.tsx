"use client";

import jsQR from "jsqr";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button, ErrorState, Panel } from "@/components/ui/ui";

const LINKEDIN_HOSTS = new Set([
  "linkedin.com",
  "www.linkedin.com",
  "m.linkedin.com",
  "lnkd.in",
]);

function linkedInUrlFromQr(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(candidate);
    if (!LINKEDIN_HOSTS.has(url.hostname.toLowerCase())) return null;
    if (!url.pathname || url.pathname === "/") return null;

    url.hash = "";
    const result = url.toString();
    return result.length <= 500 ? result : null;
  } catch {
    return null;
  }
}

export function LinkedInQrScanner({
  disabled,
  onScan,
}: {
  disabled: boolean;
  onScan: (url: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<number | null>(null);
  const activeRef = useRef(false);
  const scannedRef = useRef(false);
  const onScanRef = useRef(onScan);

  useEffect(() => {
    onScanRef.current = onScan;
  }, [onScan]);

  const stopCamera = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  const closeScanner = useCallback(() => {
    activeRef.current = false;
    scannedRef.current = true;
    stopCamera();
    setError(null);
    setOpen(false);
  }, [stopCamera]);

  const scanFrame = useCallback(() => {
    if (!activeRef.current || scannedRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas && video.readyState >= 2 && video.videoWidth && video.videoHeight) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const image = context.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(image.data, image.width, image.height, {
          inversionAttempts: "dontInvert",
        });

        if (code?.data) {
          const linkedInUrl = linkedInUrlFromQr(code.data);
          if (linkedInUrl) {
            scannedRef.current = true;
            onScanRef.current(linkedInUrl);
            closeScanner();
            return;
          }
          setError("That QR code is not a LinkedIn profile link. Try again.");
        }
      }
    }
  }, [closeScanner]);

  const startCamera = useCallback(async () => {
    setError(null);
    scannedRef.current = false;

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError("Camera scanning is not available in this browser. You can paste the LinkedIn link instead.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });

      if (!activeRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      stopCamera();
      streamRef.current = stream;

      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        await video.play().catch(() => undefined);
      }

      scanFrame();
      intervalRef.current = window.setInterval(scanFrame, 120);
    } catch {
      setError("Camera access was denied or unavailable. You can paste the LinkedIn link instead.");
    }
  }, [scanFrame, stopCamera]);

  useEffect(() => {
    return () => {
      activeRef.current = false;
      stopCamera();
    };
  }, [stopCamera]);

  function openScanner() {
    activeRef.current = true;
    setOpen(true);
    void startCamera();
  }

  if (!open) {
    return (
      <Button type="button" variant="secondary" size="sm" disabled={disabled} onClick={openScanner}>
        Scan QR code
      </Button>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Scan LinkedIn QR code"
    >
      <canvas ref={canvasRef} className="hidden" />
      <div className="w-full max-w-md">
        <Panel
          title="Scan LinkedIn QR code"
          description="Show the other person's LinkedIn QR code to your camera. We will fill the profile link automatically."
        >
          <div className="relative overflow-hidden rounded-md bg-black">
            <video ref={videoRef} autoPlay playsInline muted className="h-72 w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-48 w-48 rounded-lg border-2 border-white/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.25)]" />
            </div>
          </div>

          <p className="mt-3 text-xs text-subtle">
            Camera scanning needs HTTPS or localhost and camera permission.
          </p>

          {error ? (
            <div className="mt-3">
              <ErrorState message={error} onRetry={() => void startCamera()} />
            </div>
          ) : null}

          <div className="mt-4 flex gap-2">
            <Button type="button" variant="secondary" className="flex-1" onClick={closeScanner}>
              Cancel
            </Button>
          </div>
        </Panel>
      </div>
    </div>
  );
}

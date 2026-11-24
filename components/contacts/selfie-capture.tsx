"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button, ErrorState, Panel } from "@/components/ui/ui";

export function SelfieCapture({
  disabled,
  onCapture,
}: {
  disabled: boolean;
  onCapture: (photo: File) => void;
}) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const activeRef = useRef(false);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  const startCamera = useCallback(async () => {
    setError(null);
    setReady(false);

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError("Camera capture is not available in this browser. Upload a photo instead.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: "user",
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
      setReady(true);
    } catch {
      setError("Camera access was denied or unavailable. You can upload a photo instead.");
    }
  }, [stopCamera]);

  useEffect(() => {
    return () => {
      activeRef.current = false;
      stopCamera();
    };
  }, [stopCamera]);

  function openCamera() {
    activeRef.current = true;
    setOpen(true);
    void startCamera();
  }

  function closeCamera() {
    activeRef.current = false;
    stopCamera();
    setReady(false);
    setError(null);
    setOpen(false);
  }

  function capture() {
    const video = videoRef.current;
    if (!ready || !video?.videoWidth || !video.videoHeight) {
      setError("The camera is still starting. Try again in a moment.");
      return;
    }

    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);

    const context = canvas.getContext("2d");
    if (!context) {
      setError("This browser could not capture the camera image. Upload a photo instead.");
      return;
    }

    context.translate(canvas.width, 0);
    context.scale(-1, 1);
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError("This browser could not save the selfie. Upload a photo instead.");
          return;
        }
        onCapture(new File([blob], "contact-selfie.jpg", { type: "image/jpeg" }));
        closeCamera();
      },
      "image/jpeg",
      0.9,
    );
  }

  if (!open) {
    return (
      <Button
        type="button"
        variant="secondary"
        size="sm"
        disabled={disabled}
        onClick={openCamera}
      >
        Take selfie
      </Button>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Take selfie"
    >
      <div className="w-full max-w-md">
        <Panel
          title="Take selfie"
          description="Allow camera access, center your face, then capture the photo."
        >
          <div className="relative overflow-hidden rounded-md bg-black">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-72 w-full object-cover"
              style={{ transform: "scaleX(-1)" }}
            />
            {!ready && !error ? (
              <p className="absolute inset-0 flex items-center justify-center text-sm text-white">
                Starting camera…
              </p>
            ) : null}
          </div>

          {error ? (
            <div className="mt-3">
              <ErrorState message={error} onRetry={() => void startCamera()} />
            </div>
          ) : null}

          <div className="mt-4 flex gap-2">
            <Button
              type="button"
              className="flex-1"
              onClick={capture}
              disabled={!ready || Boolean(error)}
            >
              Use this photo
            </Button>
            <Button type="button" variant="secondary" onClick={closeCamera}>
              Cancel
            </Button>
          </div>
        </Panel>
      </div>
    </div>
  );
}

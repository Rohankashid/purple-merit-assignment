"use client";

import React, { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

interface PhotoCropModalProps {
  open: boolean;
  imageSrc: string | null;
  onCancel: () => void;
  onSave: (croppedUrl: string) => void;
}

export function PhotoCropModal({
  open,
  imageSrc,
  onCancel,
  onSave,
}: PhotoCropModalProps) {
  const [zoom, setZoom] = useState(1);

  return (
    <Modal
      open={open}
      onClose={onCancel}
      hideCloseButton
      maxWidthClass="max-w-[390px]"
    >
      <div className="text-center">
        <h2 className="text-[16px] font-semibold text-gray-900">
          Crop your photo
        </h2>
        <p className="mt-1 text-[12px] text-gray-500 leading-relaxed">
          For best results, use a PNG or JPG image at least 300 × 300px.
        </p>

        <div className="mt-5 relative mx-auto h-[230px] w-full overflow-hidden rounded-xl bg-gray-950 flex items-center justify-center">
          {imageSrc && (
            <img
              src={imageSrc}
              alt="Upload preview"
              style={{ transform: `scale(${zoom})` }}
              className="h-full w-full object-cover transition-transform duration-100"
            />
          )}
          {/* Circular crop vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-[170px] w-[170px] rounded-full border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 px-2">
          <ImageIcon className="h-4 w-4 text-gray-400 shrink-0" />
          <input
            type="range"
            min={1}
            max={2.2}
            step={0.05}
            value={zoom}
            aria-label="Zoom photo"
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            className="w-full accent-gray-900 cursor-pointer"
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={() => {
              if (imageSrc) onSave(imageSrc);
            }}
          >
            Save Photo
          </Button>
        </div>
      </div>
    </Modal>
  );
}

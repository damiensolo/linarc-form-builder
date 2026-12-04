"use client";

import React from "react";
import ResizableInput from "@/components/form-builder/ui/resizable-input";
import ResizableCheckbox from "@/components/form-builder/ui/resizable-checkbox";
import { Button } from "@/components/ui/button";

export default function ResizePlaygroundPage() {
  const [preview, setPreview] = React.useState(false);
  const [imgSize, setImgSize] = React.useState<{ width: number; height: number } | null>(null);
  const backgroundSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/resize-bg.png`; // Place your screenshot at public/resize-bg.png

  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Drag & Resize Components</h1>
        <Button variant={preview ? "secondary" : "default"} onClick={() => setPreview((p) => !p)}>
          {preview ? "Exit Preview" : "Preview"}
        </Button>
      </div>

      <div className="rounded-md border bg-white p-4">
        {/* Invisible image to measure natural size, then we use that to size the canvas */}
        <img
          src={backgroundSrc}
          alt="Background form"
          className="hidden"
          onLoad={(e) => {
            const el = e.currentTarget;
            setImgSize({ width: el.naturalWidth, height: el.naturalHeight });
          }}
        />

        <div
          className="relative overflow-hidden rounded-md border border-dashed border-neutral-400"
          aria-label="Canvas"
          style={{
            width: imgSize?.width ?? 768,
            height: imgSize?.height ?? 990,
            backgroundImage: `url(${backgroundSrc})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "100% 100%",
            backgroundPosition: "center",
          }}
        >
          {/* The resizable input is constrained to this parent */}
          <ResizableInput preview={preview} />
          <ResizableCheckbox preview={preview} />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Tip: Drag the element by its body. Resize via side and corner handles.
        </p>
      </div>
    </main>
  );
}



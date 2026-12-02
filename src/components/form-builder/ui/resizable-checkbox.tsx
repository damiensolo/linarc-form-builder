"use client";

import React, { useMemo, useState } from "react";
import { Rnd, RndResizeCallback, RndResizeStartCallback } from "react-rnd";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface ResizableCheckboxProps {
  id?: string;
  label?: string;
  defaultWidth?: number;
  defaultHeight?: number;
  defaultX?: number;
  defaultY?: number;
  preview?: boolean;
}

const handleBaseClass =
  "absolute bg-white border border-gray-400 shadow-sm rounded-sm";

const cornerHandleSize = 12;
const sideHandleSize = 8;

export const ResizableCheckbox: React.FC<ResizableCheckboxProps> = ({
  id,
  label = "Accept Terms",
  defaultWidth = 220,
  defaultHeight = 40,
  defaultX = 120,
  defaultY = 120,
  preview = false,
}) => {
  const [isResizing, setIsResizing] = useState(false);
  const [checked, setChecked] = useState(false);

  const enableResizing = useMemo(
    () => ({
      top: true,
      right: true,
      bottom: true,
      left: true,
      topRight: true,
      bottomRight: true,
      bottomLeft: true,
      topLeft: true,
    }),
    []
  );

  const onResizeStart: RndResizeStartCallback = () => setIsResizing(true);
  const onResizeStop: RndResizeCallback = () => setIsResizing(false);

  return (
    <Rnd
      bounds="parent"
      default={{ x: defaultX, y: defaultY, width: defaultWidth, height: defaultHeight }}
      enableResizing={preview ? { top:false, right:false, bottom:false, left:false, topRight:false, bottomRight:false, bottomLeft:false, topLeft:false } : enableResizing}
      onResizeStart={onResizeStart}
      onResizeStop={onResizeStop}
      dragHandleClassName={preview ? undefined : "resizable-checkbox-drag"}
      disableDragging={preview}
      style={{ zIndex: isResizing ? 20 : 10 }}
      resizeHandleComponent={preview ? undefined : {
        topLeft: (
          <div className={`${handleBaseClass}`} style={{ width: cornerHandleSize, height: cornerHandleSize, left: -cornerHandleSize / 2, top: -cornerHandleSize / 2 }} />
        ),
        topRight: (
          <div className={`${handleBaseClass}`} style={{ width: cornerHandleSize, height: cornerHandleSize, right: -cornerHandleSize / 2, top: -cornerHandleSize / 2 }} />
        ),
        bottomRight: (
          <div className={`${handleBaseClass}`} style={{ width: cornerHandleSize, height: cornerHandleSize, right: -cornerHandleSize / 2, bottom: -cornerHandleSize / 2 }} />
        ),
        bottomLeft: (
          <div className={`${handleBaseClass}`} style={{ width: cornerHandleSize, height: cornerHandleSize, left: -cornerHandleSize / 2, bottom: -cornerHandleSize / 2 }} />
        ),
        top: (
          <div className={`${handleBaseClass}`} style={{ height: sideHandleSize, width: 28, top: -sideHandleSize / 2, left: "calc(50% - 14px)" }} />
        ),
        right: (
          <div className={`${handleBaseClass}`} style={{ width: sideHandleSize, height: 28, right: -sideHandleSize / 2, top: "calc(50% - 14px)" }} />
        ),
        bottom: (
          <div className={`${handleBaseClass}`} style={{ height: sideHandleSize, width: 28, bottom: -sideHandleSize / 2, left: "calc(50% - 14px)" }} />
        ),
        left: (
          <div className={`${handleBaseClass}`} style={{ width: sideHandleSize, height: 28, left: -sideHandleSize / 2, top: "calc(50% - 14px)" }} />
        ),
      }}
    >
      <div
        id={id}
        className={`${preview ? "h-full w-full" : "resizable-checkbox-drag h-full w-full select-none"} flex items-center gap-2 rounded-md`}
        style={preview ? undefined : { borderStyle: "dashed", borderWidth: 1, borderColor: "rgba(0,0,0,0.8)", backgroundColor: "#d1fadf" }}
      >
        {preview ? (
          <div className="flex items-center gap-2">
            <Checkbox id={`${id ?? "checkbox"}-control`} checked={checked} onCheckedChange={(v) => setChecked(Boolean(v))} />
            <Label htmlFor={`${id ?? "checkbox"}-control`} className="text-sm">
              {label}
            </Label>
          </div>
        ) : (
          <div className="flex w-full items-center gap-2 px-3 text-sm text-black/80">
            <div className="h-4 w-4 rounded border border-black/50 bg-white" />
            <span>{label}</span>
          </div>
        )}
      </div>
    </Rnd>
  );
};

export default ResizableCheckbox;



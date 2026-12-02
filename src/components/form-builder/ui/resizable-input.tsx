"use client";

import React, { useMemo, useState } from "react";
import { Rnd, RndResizeCallback, RndResizeStartCallback } from "react-rnd";
import { Input } from "@/components/ui/input";

interface ResizableInputProps {
  // Unique id to differentiate multiple instances if needed
  id?: string;
  // Initial position and size
  defaultWidth?: number;
  defaultHeight?: number;
  defaultX?: number;
  defaultY?: number;
  // Placeholder text inside the input
  placeholder?: string;
  // If true, disables drag/resize and makes input editable
  preview?: boolean;
}

// Small square handle used on sides and corners
const handleBaseClass =
  "absolute bg-white border border-gray-400 shadow-sm rounded-sm";

const cornerHandleSize = 12; // px
const sideHandleSize = 8; // px (thinner on the smaller dimension)

export const ResizableInput: React.FC<ResizableInputProps> = ({
  id,
  defaultWidth = 380,
  defaultHeight = 44,
  defaultX = 80,
  defaultY = 40,
  placeholder = "Given Name",
  preview = false,
}) => {
  const [isResizing, setIsResizing] = useState(false);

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
      dragHandleClassName={preview ? undefined : "resizable-input-drag"}
      disableDragging={preview}
      style={{ zIndex: isResizing ? 20 : 10 }}
      resizeHandleComponent={preview ? undefined : {
        topLeft: (
          <div
            className={`${handleBaseClass}`}
            style={{ width: cornerHandleSize, height: cornerHandleSize, left: -cornerHandleSize / 2, top: -cornerHandleSize / 2 }}
          />
        ),
        topRight: (
          <div
            className={`${handleBaseClass}`}
            style={{ width: cornerHandleSize, height: cornerHandleSize, right: -cornerHandleSize / 2, top: -cornerHandleSize / 2 }}
          />
        ),
        bottomRight: (
          <div
            className={`${handleBaseClass}`}
            style={{ width: cornerHandleSize, height: cornerHandleSize, right: -cornerHandleSize / 2, bottom: -cornerHandleSize / 2 }}
          />
        ),
        bottomLeft: (
          <div
            className={`${handleBaseClass}`}
            style={{ width: cornerHandleSize, height: cornerHandleSize, left: -cornerHandleSize / 2, bottom: -cornerHandleSize / 2 }}
          />
        ),
        top: (
          <div
            className={`${handleBaseClass}`}
            style={{ height: sideHandleSize, width: 28, top: -sideHandleSize / 2, left: "calc(50% - 14px)" }}
          />
        ),
        right: (
          <div
            className={`${handleBaseClass}`}
            style={{ width: sideHandleSize, height: 28, right: -sideHandleSize / 2, top: "calc(50% - 14px)" }}
          />
        ),
        bottom: (
          <div
            className={`${handleBaseClass}`}
            style={{ height: sideHandleSize, width: 28, bottom: -sideHandleSize / 2, left: "calc(50% - 14px)" }}
          />
        ),
        left: (
          <div
            className={`${handleBaseClass}`}
            style={{ width: sideHandleSize, height: 28, left: -sideHandleSize / 2, top: "calc(50% - 14px)" }}
          />
        ),
      }}
    >
      <div
        id={id}
        className={`${preview ? "h-full w-full" : "resizable-input-drag h-full w-full select-none"} rounded-md`}
        style={preview ? undefined : { borderStyle: "dashed", borderWidth: 1, borderColor: "rgba(0,0,0,0.8)", backgroundColor: "#d1fadf" }}
      >
        {preview ? (
          <Input placeholder={placeholder} className="h-full w-full" />
        ) : (
          <div className="flex h-full items-center px-3 text-sm text-black/80">{placeholder}</div>
        )}
      </div>
    </Rnd>
  );
};

export default ResizableInput;



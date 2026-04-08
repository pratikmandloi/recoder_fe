"use client";

import React, { useEffect, useRef } from "react";
import { Button, Dialog } from "@ui5/webcomponents-react";

export interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={isOpen}
      headerText={title}
      footer={
        <div className="flex w-full justify-end items-center px-4 py-2 gap-2 border-t border-[#d9dde3] bg-[#f7f8fa]">
          <Button onClick={onConfirm} design="Emphasized">
            {confirmText}
          </Button>
          <Button onClick={onCancel} design="Transparent">
            {cancelText}
          </Button>
        </div>
      }
    >
      <div className="p-5 text-[#1f2d3d] text-[14px] leading-relaxed whitespace-pre-wrap">
        {message}
      </div>
    </Dialog>
  );
}

"use client";

import { useState } from "react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import Link from "next/link";
import { X } from "lucide-react";

interface FormNotificationProps {
  title?: string;
  message?: string;
  linkText?: string;
  linkHref?: string;
}

export function FormNotification({
  title,
  message,
  linkText,
  linkHref,
}: FormNotificationProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <Alert className="bg-blue-50 border-blue-300 text-blue-900 flex flex-col gap-2 relative">
      {/* Close button */}
      <button
        onClick={() => setVisible(false)}
        className="absolute top-2 right-2 text-blue-700 hover:text-blue-900"
      >
        <X className="h-4 w-4" />
      </button>

      <AlertTitle className="font-semibold">{title}</AlertTitle>
      <AlertDescription className="text-sm">
        {message}{" "}
        {linkHref && (
          <Link
            href={linkHref}
            className="font-medium underline text-blue-700 hover:text-blue-900"
          >
            {linkText}
          </Link>
        )}
      </AlertDescription>
    </Alert>
  );
}

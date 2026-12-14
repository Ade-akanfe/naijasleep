"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Profile } from "./dashboard";

export default function FormNotifications({
  formHeader,
}: {
  formHeader: Profile;
}) {
  const formList = [
    { key: "registration_pdf", label: "Registration Form", required: true },
    {
      key: "sleep_history_questionnaire_pdf",
      label: "Sleep History Questionnaire",
      required: true,
    },
    { key: "consent_pdf", label: "Consent Form", required: true },
    { key: "hippa_pdf", label: "HIPAA Privacy Notice", required: true },
    { key: "sleep_bang_pdf", label: "STOP-BANG Questionnaire", required: true },
    { key: "sleep_auth_pdf", label: "Sleep Authorization Release", required: true },
    { key: "sleep_epworth_pdf", label: "Epworth Sleepiness Scale", required: true },
    { key: "insurance_card", label: "Insurance Card", required: false },
  ];

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Form Completion Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left py-3 px-4">Form</th>
              <th className="text-left py-3 px-4">Status</th>
              <th className="text-left py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {formList.map((form) => {
              const isCompleted = !!formHeader[form.key as keyof Profile];
              return (
                <tr
                  key={form.key}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="py-1 px-4 font-medium">{form.label}</td>
                  <td className="py-1 px-4">
                    {isCompleted ? (
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                        Completed
                      </Badge>
                    ) : (
                      <Badge
                        className={
                          form.required
                            ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                            : "bg-slate-100 text-slate-700"
                        }
                      >
                        {form.required ? "Required" : "Optional"}
                      </Badge>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <Link
                      href={`/dashboard/consents/${form.key}`}
                      className="text-blue-600 font-medium hover:underline"
                    >
                      {isCompleted ? "Edit" : "Fill now"}
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

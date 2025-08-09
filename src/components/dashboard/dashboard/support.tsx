"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SupportHelp() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Support & Help</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <Button
            className="w-full"
            onClick={() => window.location.assign("/support/chat")}
          >
            Live chat
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => window.location.assign("/support/faqs")}
          >
            FAQs
          </Button>
          <div className="mt-2">
            <p className="text-sm text-muted-foreground">Emergency contact:</p>
            <p className="font-medium">+1 (555) 555-5555</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

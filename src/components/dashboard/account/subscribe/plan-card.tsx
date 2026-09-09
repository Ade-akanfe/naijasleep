"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PlanCardProps {
  title: string;
  description: string;
  price: string;
  onSelect: () => void;
}

export default function PlanCard({
  title,
  description,
  price,
  onSelect,
}: PlanCardProps) {
  return (
    <Card className="w-full max-w-sm shadow-sm border rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
        <div>
          <div className="text-2xl font-bold">{price}</div>
          <p className="text-xs text-muted-foreground">one-time fee</p>
        </div>
        <Button
          className="w-full bg-emerald-600 hover:bg-emerald-700"
          onClick={onSelect}
        >
          Get Started
        </Button>
      </CardContent>
    </Card>
  );
}

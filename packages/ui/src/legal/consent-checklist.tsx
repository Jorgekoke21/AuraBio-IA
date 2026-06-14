"use client";

import { Checkbox } from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cn } from "@aurabio/ui/utils";

const items = [
  "Acepto términos y condiciones.",
  "Acepto la política de privacidad.",
  "Consiento el tratamiento de datos relacionados con salud.",
  "Entiendo que AuraBio AI no realiza diagnóstico médico.",
];

export function ConsentChecklist() {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <label key={item} className="flex items-center gap-3 rounded-lg border border-outline-variant bg-clinical-white p-3 text-sm">
          <Checkbox className={cn("flex h-5 w-5 items-center justify-center rounded border border-outline-variant data-[state=checked]:bg-primary data-[state=checked]:text-white")}>
            <Check className="h-3.5 w-3.5" />
          </Checkbox>
          {item}
        </label>
      ))}
    </div>
  );
}

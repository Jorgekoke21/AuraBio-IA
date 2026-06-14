"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { Button, type ButtonProps } from "@aurabio/ui/ui/button";

// Aún no hay carrito ni checkout reales: el botón solo guarda un estado demo,
// por eso el copy por defecto habla de "plan" y no de compra.
export function AddToCartButton({
  label = "Guardar en mi plan",
  addedLabel = "Guardado en tu plan",
  note = "Guardado como referencia en tu plan de ejemplo.",
  size,
  className,
}: {
  label?: string;
  addedLabel?: string;
  /** Mensaje bajo el botón tras añadir; null para ocultarlo (p. ej. en la barra sticky). */
  note?: string | null;
  size?: ButtonProps["size"];
  className?: string;
}) {
  const [added, setAdded] = useState(false);

  return (
    <div className={className}>
      <Button onClick={() => setAdded(true)} aria-live="polite" size={size} className="w-full">
        {added ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
        {added ? addedLabel : label}
      </Button>
      {added && note ? <p className="mt-3 text-xs font-semibold text-leaf-green">{note}</p> : null}
    </div>
  );
}

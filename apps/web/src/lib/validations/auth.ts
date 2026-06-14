import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().min(2, "Introduce tu nombre"),
  email: z.string().email("Correo electrónico no válido"),
  password: z.string().min(8, "Mínimo 8 caracteres"),
  termsAccepted: z.literal(true, { error: "Debes aceptar los términos" }),
  privacyAccepted: z.literal(true, { error: "Debes aceptar la política de privacidad" }),
  healthDataAccepted: z.literal(true, { error: "Debes aceptar el tratamiento de datos de salud" }),
  medicalDisclaimerAccepted: z.literal(true, { error: "Debes aceptar el aviso médico" }),
});

export const loginSchema = z.object({
  email: z.string().email("Correo electrónico no válido"),
  password: z.string().min(1, "Introduce tu contraseña"),
});

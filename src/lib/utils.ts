import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Une clases de Tailwind sin que se peleen entre sí (la usan los componentes de Magic UI).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

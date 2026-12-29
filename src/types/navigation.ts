import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon | ComponentType<{ className?: string }>;
}

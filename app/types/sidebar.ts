import { LucideIcon } from "lucide-react"

export interface SubLink {
    name: string;
    icon: string;
    href: string;
}

export interface NavLink {
    name: string;
    icon: string;
    href?: string;
    type?: "parent";
    SubLink?: SubLink[];
    permission?: string[];
}
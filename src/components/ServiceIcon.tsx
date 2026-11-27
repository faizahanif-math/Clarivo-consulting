import {
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  ClipboardCheck,
  Cpu,
  Factory,
  FileText,
  Globe,
  GraduationCap,
  HardHat,
  Headset,
  HeartPulse,
  KeyRound,
  Landmark,
  Laptop,
  Layers,
  Lock,
  Plane,
  Receipt,
  Scale,
  ShieldCheck,
  Ship,
  ShoppingBag,
  ShoppingCart,
  Store,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';

const iconMap = {
  FileText,
  Receipt,
  Building2,
  Calculator,
  BookOpen,
  Users,
  Scale,
  ShieldCheck,
  ClipboardCheck,
  Briefcase,
  Award,
  Cpu,
  BadgeCheck,
  Lock,
  Zap,
  Headset,
  Laptop,
  Globe,
  Store,
  Factory,
  ShoppingBag,
  HeartPulse,
  GraduationCap,
  HardHat,
  Landmark,
  KeyRound,
  Plane,
  Ship,
  ShoppingCart,
  TrendingUp,
  Layers,
};

export type IconName = keyof typeof iconMap;

interface DynamicIconProps {
  name: IconName;
  className?: string;
}

export function DynamicIcon({ name, className = 'h-5 w-5' }: DynamicIconProps) {
  const IconComponent = iconMap[name] ?? FileText;
  return <IconComponent className={className} strokeWidth={1.75} aria-hidden="true" />;
}

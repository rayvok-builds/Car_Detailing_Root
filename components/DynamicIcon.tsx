import {
  AlertTriangle,
  Armchair,
  Award,
  Car,
  CheckCircle2,
  Clock,
  DollarSign,
  Droplets,
  Layers,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Sun,
  Wind,
  Wrench,
  type LucideProps,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Sparkles,
  ShieldCheck,
  Layers,
  Armchair,
  Lock,
  Droplets,
  Car,
  Sun,
  Wind,
  Award,
  Clock,
  CheckCircle2,
  MapPin,
  Wrench,
  AlertTriangle,
  DollarSign,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const IconComponent = ICON_MAP[name] ?? Sparkles;
  return <IconComponent {...props} />;
}

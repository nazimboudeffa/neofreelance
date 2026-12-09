import { Building2, Globe2, Laptop } from "lucide-react";

interface WorkModeIconProps {
  workMode: string;
  size?: number;
  className?: string;
}

export default function WorkModeIcon({
  workMode,
  size = 16,
  className,
}: Readonly<WorkModeIconProps>) {
  if (workMode === "Remote") {
    return <Globe2 size={size} className={className} />;
  }

  if (workMode === "Hybrid") {
    return <Laptop size={size} className={className} />;
  }

  return <Building2 size={size} className={className} />;
}

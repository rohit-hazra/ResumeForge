import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  ChevronDown,
  TriangleAlert,
  CircleHelp,
  CirclePlus,
  SquareUserRound,
  Download,
  FileText,
  Globe,
  Mail,
  MapPin,
  PanelsTopLeft,
  Phone,
  Rocket,
  ScanEye,
  UserRoundPen,
  Trash2,
  Type,
  WandSparkles,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const icons = {
  spark: WandSparkles,
  resume: Rocket,
  arrow: ArrowUpRight,
  arrowUp: ArrowUp,
  arrowDown: ArrowDown,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  check: BadgeCheck,
  plus: CirclePlus,
  file: FileText,
  template: PanelsTopLeft,
  user: SquareUserRound,
  eye: ScanEye,
  pdf: Download,
  notice: TriangleAlert,
  chev: ChevronDown,
  edit: UserRoundPen,
  globe: Globe,
  github: FaGithub,
  linkedin: FaLinkedin,
  mail: Mail,
  phone: Phone,
  pin: MapPin,
  trash: Trash2,
  type: Type,
};

export default function Icon({ name, size = 18, className = '', ...props }) {
  const LucideIcon = icons[name] || CircleHelp;

  return (
    <LucideIcon
      aria-hidden="true"
      className={`icon ${className}`.trim()}
      focusable="false"
      size={size}
      strokeWidth={1.9}
      {...props}
    />
  );
}

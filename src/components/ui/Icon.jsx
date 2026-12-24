import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  ChevronDown,
  TriangleAlert,
  CircleHelp,
  CirclePlus,
  SquareUserRound,
  Download,
  FileText,
  Globe,
  GraduationCap,
  Link,
  Mail,
  MapPin,
  Menu,
  PanelsTopLeft,
  Phone,
  Printer,
  Rocket,
  Save,
  ScanEye,
  UserRoundPen,
  Trash2,
  Type,
  WandSparkles,
  X,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const icons = {
  spark: WandSparkles,
  resume: Rocket,
  // arrow: ArrowUpRight,
  arrowUpRight: ArrowUpRight,
  arrowUp: ArrowUp,
  arrowDown: ArrowDown,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  check: BadgeCheck,
  plus: CirclePlus,
  file: FileText,
  brief: BriefcaseBusiness,
  cap: GraduationCap,
  grid: PanelsTopLeft,
  template: PanelsTopLeft,
  user: SquareUserRound,
  eye: ScanEye,
  download: Download,
  pdf: Download,
  notice: TriangleAlert,
  chev: ChevronDown,
  menu: Menu,
  close: X,
  edit: UserRoundPen,
  save: Save,
  wand: WandSparkles,
  globe: Globe,
  github: FaGithub,
  linkedin: FaLinkedin,
  mail: Mail,
  phone: Phone,
  print: Printer,
  pin: MapPin,
  link: Link,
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

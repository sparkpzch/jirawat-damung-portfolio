import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  MdOutlineEmail,
  MdOutlinePhone,
  MdOutlineLocationOn,
  MdCode,
  MdAutoStories,
  MdGroups,
  MdArrowOutward,
  MdLightMode,
  MdDarkMode,
  MdKeyboardArrowDown,
} from "react-icons/md";

interface IconProps {
  size?: number;
  className?: string;
}

export function IconGitHub({ size = 24, className }: IconProps) {
  return <FaGithub size={size} className={className} />;
}

export function IconLinkedIn({ size = 24, className }: IconProps) {
  return <FaLinkedinIn size={size} className={className} />;
}

export function IconEmail({ size = 24, className }: IconProps) {
  return <MdOutlineEmail size={size} className={className} />;
}

export function IconPhone({ size = 24, className }: IconProps) {
  return <MdOutlinePhone size={size} className={className} />;
}

export function IconLocation({ size = 24, className }: IconProps) {
  return <MdOutlineLocationOn size={size} className={className} />;
}

export function IconCoding({ size = 24, className }: IconProps) {
  return <MdCode size={size} className={className} />;
}

export function IconLearning({ size = 24, className }: IconProps) {
  return <MdAutoStories size={size} className={className} />;
}

export function IconTeamwork({ size = 24, className }: IconProps) {
  return <MdGroups size={size} className={className} />;
}

export function IconArrowUpRight({ size = 24, className }: IconProps) {
  return <MdArrowOutward size={size} className={className} />;
}

export function IconSun({ size = 24, className }: IconProps) {
  return <MdLightMode size={size} className={className} />;
}

export function IconMoon({ size = 24, className }: IconProps) {
  return <MdDarkMode size={size} className={className} />;
}

export function IconArrowDown({ size = 24, className }: IconProps) {
  return <MdKeyboardArrowDown size={size} className={className} />;
}

/* ── Icon lookup by name ── */
const iconMap: Record<string, React.ComponentType<IconProps>> = {
  github: IconGitHub,
  linkedin: IconLinkedIn,
  email: IconEmail,
  phone: IconPhone,
  location: IconLocation,
  coding: IconCoding,
  learning: IconLearning,
  teamwork: IconTeamwork,
  "arrow-up-right": IconArrowUpRight,
  "arrow-down": IconArrowDown,
};

export function Icon({
  name,
  size = 24,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const Comp = iconMap[name];
  if (!Comp) return null;
  return <Comp size={size} className={className} />;
}

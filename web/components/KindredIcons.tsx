import React from 'react';
import {
  Leaf,
  Briefcase,
  Storefront,
  House,
  PawPrint,
  Globe,
  QrCode,
  Broadcast,
  ShieldCheck,
  ArrowUpRight,
} from '@phosphor-icons/react/dist/ssr';

interface IconProps {
  size?: number;
  className?: string;
}

export function LeafEmblemIcon({ size = 18, className }: IconProps) {
  return <Leaf size={size} weight="duotone" className={className} aria-hidden="true" />;
}

export function BriefcaseIcon({ size = 18, className }: IconProps) {
  return <Briefcase size={size} weight="duotone" className={className} aria-hidden="true" />;
}

export function StorefrontIcon({ size = 18, className }: IconProps) {
  return <Storefront size={size} weight="duotone" className={className} aria-hidden="true" />;
}

export function HouseIcon({ size = 18, className }: IconProps) {
  return <House size={size} weight="duotone" className={className} aria-hidden="true" />;
}

export function PawIcon({ size = 18, className }: IconProps) {
  return <PawPrint size={size} weight="duotone" className={className} aria-hidden="true" />;
}

export function GlobeIcon({ size = 18, className }: IconProps) {
  return <Globe size={size} weight="duotone" className={className} aria-hidden="true" />;
}

export function QrCardIcon({ size = 18, className }: IconProps) {
  return <QrCode size={size} weight="duotone" className={className} aria-hidden="true" />;
}

export function BroadcastIcon({ size = 18, className }: IconProps) {
  return <Broadcast size={size} weight="duotone" className={className} aria-hidden="true" />;
}

export function ShieldCheckIcon({ size = 18, className }: IconProps) {
  return <ShieldCheck size={size} weight="duotone" className={className} aria-hidden="true" />;
}

export function ArrowUpRightIcon({ size = 16, className }: IconProps) {
  return <ArrowUpRight size={size} weight="bold" className={className} aria-hidden="true" />;
}

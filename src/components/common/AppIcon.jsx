import { Package } from 'lucide-react';
import { ICON_REGISTRY } from '../../constants/iconRegistry';

function normalizeIconKey(name) {
  if (!name || typeof name !== 'string') return 'fa-box';
  const tokens = name.trim().split(/\s+/);
  const faToken = tokens.find((t) => t.startsWith('fa-') && !['fa-solid', 'fa-regular', 'fa-brands'].includes(t));
  return faToken || name.trim();
}

export const AppIcon = ({ name, size = 16, className = '', style, color, strokeWidth = 2 }) => {
  const key = normalizeIconKey(name);
  const IconComponent = ICON_REGISTRY[key] || Package;
  return <IconComponent size={size} className={className} style={style} color={color} strokeWidth={strokeWidth} aria-hidden="true" />;
};

export default AppIcon;

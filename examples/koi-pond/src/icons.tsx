import type { ReactNode } from "react";

const Icon = ({ children, size = 22 }: { children: ReactNode; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const spokes = (n: number, d: string) => Array.from({ length: n }, (_, i) => <path key={i} d={d} transform={`rotate(${(i * 360) / n} 12 12)`} />);

export const Blossom = () => <Icon size={26}>{spokes(5, "M12 12C8.6 9.4 8.6 5 10.8 3.2L12 4.4l1.2-1.2C15.4 5 15.4 9.4 12 12Z")}</Icon>;
export const Sun = () => <Icon size={26}><circle cx="12" cy="12" r="4.4" />{spokes(8, "M12 2.4v2.2")}</Icon>;
export const Maple = () => <Icon size={26}><path d="M12 21v-5.2l-5.4.9 1-2.4L3 10.6l2.4-.7-.5-2.8 3.2 1.2L9.5 7l2.5-4.4L14.500 7l1.400 1.300 3.200-1.200-.5 2.800 2.400.7-4.600 3.700 1 2.400-5.400-.9" /></Icon>;
export const Flake = () => <Icon size={26}>{spokes(6, "M12 12V2.800M9.700 4.600 12 6.900l2.300-2.300")}</Icon>;
export const Loupe = () => <Icon><circle cx="10.500" cy="10.500" r="6.500" /><path d="m15.500 15.500 5 5" /></Icon>;
export const Plus = () => <Icon><path d="M12 5v14M5 12h14" /></Icon>;
export const Sliders = () => <Icon><path d="M4 8h8M18 8h2M4 16h2M12 16h8" /><circle cx="15" cy="8" r="2.600" /><circle cx="9" cy="16" r="2.600" /></Icon>;
export const Close = () => <Icon size={18}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const Pellets = () => <Icon><circle cx="8" cy="8" r="2.400" /><circle cx="16" cy="7" r="1.700" /><circle cx="14.500" cy="14" r="2.600" /><circle cx="7" cy="16.500" r="1.700" /></Icon>;

import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Eiesta Organic — The True Taste of Heritage',
  description: 'Traditional Sri Lankan pantry staples, seasonal harvest and local craft from a family-run marketplace.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

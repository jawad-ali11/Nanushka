// app/pages/giving-back/layout.tsx
import type { ReactNode } from 'react';
import LayoutAbout from '@/src/components/About/layout';
import GivingBack from '@/src/components/Layout/giving-back';
export default function Layout({ children }: { children: ReactNode }) {
  return <GivingBack>
    <LayoutAbout>
    {children}
    </LayoutAbout>
    </GivingBack>;
}

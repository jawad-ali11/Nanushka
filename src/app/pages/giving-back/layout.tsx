// app/pages/giving-back/layout.tsx
import type { ReactNode } from 'react';
import GivingBack from '../../../components/Layout/giving-back';
import LayoutAbout from '@/src/components/About/layout';
export default function Layout({ children }: { children: ReactNode }) {
  return <GivingBack>
    <LayoutAbout>
    {children}
    </LayoutAbout>
    </GivingBack>;
}

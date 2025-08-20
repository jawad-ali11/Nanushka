import type { ReactNode } from 'react';
import Privacy from '@/src/components/Layout/privacy';
export default function Layout({ children }: { children: ReactNode }) {
  return <Privacy>
    {children}
    </Privacy>;
}

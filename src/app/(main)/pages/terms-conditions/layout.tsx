import TermsAndConditions from '@/src/components/Layout/TermsAndConditions';
import type { ReactNode } from 'react';
export default function Layout({ children }: { children: ReactNode }) {
  return <TermsAndConditions>
    {children}
    </TermsAndConditions>;
}

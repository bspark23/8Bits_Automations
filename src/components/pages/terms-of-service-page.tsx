'use client';

import { useAppSelector } from '@/store/hooks';
import LegalPageTemplate from '@/components/pages/legal-page-template';

export default function TermsOfServicePage() {
  const { siteContent } = useAppSelector((s) => s.content.content);

  return (
    <LegalPageTemplate
      intro={siteContent?.termsOfService?.section1}
      policies={siteContent?.termsOfService?.policies}
      contactLabel='Ask a question'
    />
  );
}

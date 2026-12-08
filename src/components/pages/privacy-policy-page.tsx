'use client';

import { useAppSelector } from '@/store/hooks';
import LegalPageTemplate from '@/components/pages/legal-page-template';

export default function PrivacyPolicyPage() {
  const { siteContent } = useAppSelector((s) => s.content.content);

  return (
    <LegalPageTemplate
      intro={siteContent?.privacyPolicy?.section1}
      policies={siteContent?.privacyPolicy?.policies}
      contactLabel='Ask about your data'
    />
  );
}

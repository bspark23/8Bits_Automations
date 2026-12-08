import { Suspense } from 'react';

import BlogPage from '@/components/pages/blog-page';

export default function Blog() {
  return (
    <Suspense>
      <BlogPage />
    </Suspense>
  );
}

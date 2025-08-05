'use client'

import { ClerkProvider } from "@clerk/nextjs";
import { PostHogProvider } from './providers'

export function ProvidersWrapper({ children }: { children: React.ReactNode }) {
  return (
    // @ts-expect-error ClerkProvider type issue with Next.js 14
    <ClerkProvider>
      <PostHogProvider>
        {children}
      </PostHogProvider>
    </ClerkProvider>
  );
}
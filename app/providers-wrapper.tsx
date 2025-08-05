'use client'

import { ClerkProvider } from "@clerk/nextjs";
import { PostHogProvider } from './providers'

export function ProvidersWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <PostHogProvider>
        {children}
      </PostHogProvider>
    </ClerkProvider>
  );
}
'use client';

import React, { useEffect, useState } from 'react';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { MotionConfig } from 'motion/react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

export function WebProviders({ children }: { children: React.ReactNode }) {
  const [enableVercelTelemetry, setEnableVercelTelemetry] = useState(false);

  useEffect(() => {
    const host = window.location.hostname;
    const isLocalHost =
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.endsWith('.local') ||
      /^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(host);

    // Vercel edge /_vercel/* telemetry scripts only resolve on hosted deployments, not local next start.
    if (!isLocalHost) {
      setEnableVercelTelemetry(true);
    }
  }, []);

  return (
    <NuqsAdapter>
      <MotionConfig reducedMotion="user">
        {children}
        {enableVercelTelemetry ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </MotionConfig>
    </NuqsAdapter>
  );
}

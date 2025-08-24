'use client';

import { useEffect, useRef } from 'react';
import { Amplify } from 'aws-amplify';
import awsconfig from '@/lib/aws-exports';

export function AmplifyConfig() {
  const configuredRef = useRef(false);

  useEffect(() => {
    // Only configure once
    if (configuredRef.current) {
      return;
    }

    try {
      console.log('Configuring Amplify...');
      Amplify.configure(awsconfig);
      configuredRef.current = true;
      console.log('Amplify configured successfully');
      
      // Verify configuration
      const config = Amplify.getConfig();
      console.log('Amplify config verified:', !!config.Auth);
    } catch (error) {
      console.error('Error configuring Amplify:', error);
    }
  }, []);

  return null; // This component doesn't render anything
}

// components/LoginButton.tsx
import React from 'react';

import { getGoogleAuthURL } from '@/lib/google-auth';

export function LoginButton() {
  return (
    <a 
      href={getGoogleAuthURL()} 
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
    >
      Googleでログイン
    </a>
  );
}
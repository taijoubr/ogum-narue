/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Configuration from firebase-applet-config.json
const firebaseConfig = {
  apiKey: "AIzaSyBO3g6rrhS9E6PHf29vNlI-HuJg68FAMj4",
  authDomain: "gen-lang-client-0922767410.firebaseapp.com",
  projectId: "gen-lang-client-0922767410",
  storageBucket: "gen-lang-client-0922767410.firebasestorage.app",
  messagingSenderId: "135785097945",
  appId: "1:135785097945:web:a17e3fcf4ebbd111fb6cc8"
};

// Initialize App
const app = initializeApp(firebaseConfig);

// Initialize Firestore with the custom database ID
const db = getFirestore(app, "ai-studio-centroespritaogu-c63fc019-e7b7-4ccf-a00e-cd17b91a7135");

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
      tenantId: null,
      providerInfo: []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export { db };

import { Networks } from '@stellar/stellar-sdk';

/**
 * Canonical Stellar network passphrase used across Pactum wallet adapters.
 * Kept in a leaf module with no internal imports to prevent circular evaluation
 * cycles between `wallet.ts` and `wallet-adapters/*`.
 */
export const PACTUM_NETWORK_PASSPHRASE =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_STELLAR_NETWORK_PASSPHRASE) ||
  Networks.TESTNET;

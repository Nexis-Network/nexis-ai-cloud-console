import { DstackClient } from '@nexis/dstack-sdk';

/**
 * Dstack SDK Client Initialization
 * 
 * This client connects to the TEE environment via /var/run/dstack.sock (production)
 * or http://localhost:8090 (simulator).
 * 
 * Usage:
 * import { dstack } from '@/lib/dstack';
 * const info = await dstack.info();
 */

// Allow overriding endpoint via env var (e.g. for simulator)
const endpoint = process.env.DSTACK_SIMULATOR_ENDPOINT;

export const dstack = new DstackClient(endpoint);

export async function checkTeeAvailability(): Promise<boolean> {
  try {
    return await dstack.isReachable();
  } catch (error) {
    console.warn('Dstack TEE not reachable:', error);
    return false;
  }
}

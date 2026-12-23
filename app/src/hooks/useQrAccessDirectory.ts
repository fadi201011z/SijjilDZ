import { useSyncExternalStore } from 'react';
import {
  getQrAccessDirectory,
  subscribeToQrAccessDirectory,
} from '../services/qrAccessService';

export function useQrAccessDirectory() {
  return useSyncExternalStore(
    subscribeToQrAccessDirectory,
    getQrAccessDirectory,
    getQrAccessDirectory,
  );
}

import { useContext } from 'react';
import { DeliveriesContext } from '../context/deliveriesContextDef';

export function useDeliveries() {
  const ctx = useContext(DeliveriesContext);
  if (!ctx) {
    throw new Error('useDeliveries must be used within a DeliveriesProvider');
  }
  return ctx;
}

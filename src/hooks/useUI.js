import { useContext } from 'react';
import {
  ModalContext,
  NotificationContext,
  ToastActionsContext,
  ToastStateContext,
} from '../context/uiContextDef';

export function useToasts() {
  const ctx = useContext(ToastStateContext);
  if (!ctx) throw new Error('useToasts must be used within UIProvider');
  return ctx;
}

export function useToastActions() {
  const ctx = useContext(ToastActionsContext);
  if (!ctx) throw new Error('useToastActions must be used within UIProvider');
  return ctx;
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within UIProvider');
  return ctx;
}

export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModals must be used within UIProvider');
  return ctx;
}

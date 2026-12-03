import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { useToasts } from '../../hooks/useUI';

export const ToastContainer = () => {
  const { toasts } = useToasts();

  return (
    <div className="toast-container" id="toastContainer">
      {toasts.map((toast) => {
        let Icon = Info;
        if (toast.type === 'success') Icon = CheckCircle2;
        if (toast.type === 'warning') Icon = AlertTriangle;

        return (
          <div key={toast.id} className={`toast-msg ${toast.type}`}>
            <Icon size={18} className="shrink-0" />
            <div className="toast-content">
              <h5>{toast.title}</h5>
              <p>{toast.message}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;

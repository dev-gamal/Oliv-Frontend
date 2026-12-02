import React from 'react';
import { useApp } from '../../context/AppContext';

export const ToastContainer = () => {
  const { toasts } = useApp();

  return (
    <div className="toast-container" id="toastContainer">
      {toasts.map((toast) => {
        let iconClass = 'fa-solid fa-circle-info';
        if (toast.type === 'success') iconClass = 'fa-solid fa-circle-check';
        if (toast.type === 'warning') iconClass = 'fa-solid fa-triangle-exclamation';

        return (
          <div key={toast.id} className={`toast-msg ${toast.type}`}>
            <i className={iconClass}></i>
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

import React from 'react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-900/80 border-2 border-fuchsia-500/50 rounded-lg shadow-2xl shadow-fuchsia-500/20 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <h3 className="text-xl font-bold text-fuchsia-500 mb-4 tracking-wider" style={{textShadow: '0 0 5px #f0f'}}>{title}</h3>
          <p className="text-slate-300">{message}</p>
        </div>
        <div className="bg-black/30 px-6 py-4 flex justify-end gap-4 rounded-b-lg">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-600/80 text-white font-semibold rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-500/50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-fuchsia-600/80 text-white font-semibold rounded-lg hover:bg-fuchsia-600 focus:outline-none focus:ring-4 focus:ring-fuchsia-500/50 transition-colors"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
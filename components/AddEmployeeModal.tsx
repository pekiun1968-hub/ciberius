import React, { useState, useEffect } from 'react';
import { ROLES } from '../constants';
import { Role } from '../types';

interface AddEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, role: Role) => void;
}

const AddEmployeeModal: React.FC<AddEmployeeModalProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('employee');

  useEffect(() => {
    if (isOpen) {
      setName('');
      setRole('employee');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (name.trim()) {
      onSave(name.trim(), role);
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-900/80 border-2 border-green-500/50 rounded-lg shadow-2xl shadow-green-500/20 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 space-y-4">
          <h3 className="text-xl font-bold text-green-400 tracking-wider" style={{textShadow: '0 0 5px #0f0'}}>Reclutar Nuevo Agente</h3>
          
          <div>
            <label htmlFor="employeeName" className="block text-slate-300 mb-2 font-semibold">Nombre de Agente:</label>
            <input
              id="employeeName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-slate-800 border border-slate-600 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Ej. 'Zero' o 'Asuka Langley'"
              autoFocus
            />
          </div>
          
          <div>
             <label className="block text-slate-300 mb-2 font-semibold">Puesto:</label>
             <div className="flex gap-2 rounded-lg bg-black/30 p-1">
                {Object.entries(ROLES).map(([key, { label }]) => (
                    <button 
                        key={key}
                        onClick={() => setRole(key as Role)}
                        className={`w-full text-center p-2 rounded-md font-semibold transition-all duration-300 ${role === key ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' : 'bg-transparent hover:bg-slate-700/50'}`}
                    >
                        {label}
                    </button>
                ))}
             </div>
          </div>

        </div>
        <div className="bg-black/30 px-6 py-4 flex justify-end gap-4 rounded-b-lg">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-600/80 text-white font-semibold rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-500/50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600/80 text-white font-semibold rounded-lg hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-500/50 transition-colors disabled:bg-slate-500 disabled:cursor-not-allowed disabled:hover:bg-slate-500"
            disabled={!name.trim()}
          >
            Reclutar
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddEmployeeModal;
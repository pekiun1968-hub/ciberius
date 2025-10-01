import React, { useState, useMemo, useCallback } from 'react';
import { Employee, Day, AdjustedPerformance, Role } from '../types';
import { DAYS_OF_WEEK, ROLES, POWER_UPS } from '../constants';

interface EmployeeCardProps {
  employee: Employee;
  adjustedPerformance: AdjustedPerformance;
  onRemove: (id: string) => void;
  onUpdateName: (id: string, newName: string) => void;
  onUpdateRole: (id: string, role: Role) => void;
  onUpdatePerformance: (id: string, day: Day, accounts: number) => void;
  calculateDailyStats: (accounts: number, role: Role) => { earnings: number; bonus: number };
}

const NameEditor: React.FC<{ name: string; onNameUpdate: (newName: string) => void }> = ({ name, onNameUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [currentName, setCurrentName] = useState(name);

    const handleSave = () => {
        if (currentName.trim()) {
            onNameUpdate(currentName.trim());
        } else {
            setCurrentName(name); // revert if empty
        }
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <input
                type="text"
                value={currentName}
                onChange={(e) => setCurrentName(e.target.value)}
                onBlur={handleSave}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                className="bg-slate-900/80 text-xl font-bold p-1 rounded-md w-full focus:outline-none ring-2 ring-fuchsia-500"
                autoFocus
            />
        );
    }

    return (
        <h2 onClick={() => setIsEditing(true)} className="text-2xl font-bold text-white cursor-pointer hover:bg-slate-800/50 p-1 rounded-md transition-colors" style={{ textShadow: '0 0 8px #0ff' }}>
            {name}
        </h2>
    );
};


const EmployeeCard: React.FC<EmployeeCardProps> = ({ employee, adjustedPerformance, onRemove, onUpdateName, onUpdateRole, onUpdatePerformance, calculateDailyStats }) => {
  const [powerUpMap, setPowerUpMap] = useState<Record<Day, string | null>>({ monday: null, tuesday: null, wednesday: null, thursday: null, friday: null });

  const getPowerUp = useCallback((day: Day) => {
    if (!powerUpMap[day]) {
      const randomPowerUp = POWER_UPS[Math.floor(Math.random() * POWER_UPS.length)];
      setPowerUpMap(prev => ({ ...prev, [day]: randomPowerUp }));
      return randomPowerUp;
    }
    return powerUpMap[day];
  }, [powerUpMap]);

  const weeklyStats = useMemo(() => {
    let totalAccounts = 0;
    let totalBaseEarnings = 0;
    let totalBonus = 0;

    for (const day of DAYS_OF_WEEK) {
      const { original, adjusted } = adjustedPerformance[day.key];
      const { earnings, bonus } = calculateDailyStats(adjusted, employee.role);
      totalAccounts += original;
      totalBaseEarnings += earnings;
      totalBonus += bonus;
    }

    return { totalAccounts, totalBaseEarnings, totalBonus, grandTotal: totalBaseEarnings + totalBonus };
  }, [adjustedPerformance, calculateDailyStats, employee.role]);
  
  const handlePerformanceChange = useCallback((day: Day, value: string) => {
    const accounts = parseInt(value, 10);
    if (!isNaN(accounts) && accounts >= 0) {
      onUpdatePerformance(employee.id, day, accounts);
    } else if (value === '') {
      onUpdatePerformance(employee.id, day, 0);
    }
  }, [employee.id, onUpdatePerformance]);

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden border-2 border-slate-700/80 transition-all hover:border-cyan-500/80 hover:shadow-cyan-500/20 flex flex-col">
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start mb-1">
          <NameEditor name={employee.name} onNameUpdate={(newName) => onUpdateName(employee.id, newName)} />
          <button onClick={() => onRemove(employee.id)} className="text-slate-500 hover:text-fuchsia-500 transition-colors p-1 rounded-full hover:bg-fuchsia-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        <div className="mb-4">
          <select 
            value={employee.role} 
            onChange={(e) => onUpdateRole(employee.id, e.target.value as Role)}
            className="bg-slate-800 border border-slate-600 rounded-md p-1.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-fuchsia-500 font-semibold"
          >
            {Object.entries(ROLES).map(([key, { label }]) => (
                <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>
        
        <div className="space-y-3">
          {DAYS_OF_WEEK.map(({ key, label }) => {
            const { original, adjusted } = adjustedPerformance[key];
            const { earnings, bonus } = calculateDailyStats(adjusted, employee.role);
            const carryOver = adjusted - original;

            return (
              <div key={key} className="grid grid-cols-3 items-center gap-3 bg-black/30 p-3 rounded-md border border-slate-700">
                <label htmlFor={`${employee.id}-${key}`} className="font-semibold text-slate-300 col-span-1 flex items-center">
                  {label}
                  {carryOver > 0 && (
                    <span className="ml-2 text-xs font-bold text-cyan-300 bg-cyan-900/70 px-1.5 py-0.5 rounded-full" title={`+${carryOver} de días con superávit`}>
                      +{carryOver}
                    </span>
                  )}
                </label>
                <input
                  id={`${employee.id}-${key}`}
                  type="number"
                  min="0"
                  value={original === 0 ? '' : original}
                  onChange={(e) => handlePerformanceChange(key, e.target.value)}
                  placeholder="---"
                  className="bg-slate-800 border border-slate-600 rounded-md p-2 text-center focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 w-full col-span-1 font-mono"
                />
                <div className="text-right text-sm col-span-1">
                  <span className="font-bold text-lime-400 text-base block">${earnings + bonus}</span>
                  {bonus > 0 && 
                    <span className="text-xs text-yellow-400 block font-bold" style={{textShadow: '0 0 4px #ff0'}}>
                      {getPowerUp(key)}
                    </span>
                  }
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="bg-black/20 p-4 border-t-2 border-slate-700/80 mt-auto">
        <h3 className="font-bold text-lg mb-3 text-slate-300 tracking-wider">RESUMEN DE MISIÓN</h3>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <span className="text-slate-400">Cuentas (Reales):</span>
          <span className="font-mono text-right font-semibold">{weeklyStats.totalAccounts}</span>
          
          <span className="text-slate-400">Ganancia Base:</span>
          <span className="font-mono text-right font-semibold text-lime-400">${weeklyStats.totalBaseEarnings}</span>

          <span className="text-slate-400">Bonos (Optimizados):</span>
          <span className="font-mono text-right font-semibold text-yellow-400">${weeklyStats.totalBonus}</span>

          <span className="text-slate-200 text-base font-bold border-t border-slate-600 pt-2 mt-1 col-span-1">Recompensa Total:</span>
          <span className="font-mono text-right text-base font-bold text-lime-300 border-t border-slate-600 pt-2 mt-1 col-span-1">${weeklyStats.grandTotal}</span>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
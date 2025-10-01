import React, { useMemo } from 'react';
import { Employee, AdjustedPerformance, Role } from '../types';
import { DAYS_OF_WEEK, ROLES } from '../constants';

interface EmployeeWithAdjustedPerformance extends Employee {
    adjustedPerformance: AdjustedPerformance;
}

interface WeeklySummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  employees: EmployeeWithAdjustedPerformance[];
  calculateDailyStats: (accounts: number, role: Role) => { earnings: number; bonus: number };
}

const WeeklySummaryModal: React.FC<WeeklySummaryModalProps> = ({ isOpen, onClose, employees, calculateDailyStats }) => {
  if (!isOpen) return null;

  const summaryData = useMemo(() => {
    return employees.map(emp => {
      let totalAccounts = 0;
      let totalBaseEarnings = 0;
      let totalBonus = 0;

      for (const day of DAYS_OF_WEEK) {
        const { original, adjusted } = emp.adjustedPerformance[day.key];
        const { earnings, bonus } = calculateDailyStats(adjusted, emp.role);
        totalAccounts += original;
        totalBaseEarnings += earnings;
        totalBonus += bonus;
      }
      return {
        id: emp.id,
        name: emp.name,
        role: emp.role,
        totalAccounts,
        totalBaseEarnings,
        totalBonus,
        grandTotal: totalBaseEarnings + totalBonus,
      };
    });
  }, [employees, calculateDailyStats]);
  
  const grandTotals = useMemo(() => {
    return summaryData.reduce((acc, curr) => {
        acc.accounts += curr.totalAccounts;
        acc.baseEarnings += curr.totalBaseEarnings;
        acc.bonuses += curr.totalBonus;
        acc.total += curr.grandTotal;
        return acc;
    }, { accounts: 0, baseEarnings: 0, bonuses: 0, total: 0 });
  }, [summaryData]);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-900/80 border-2 border-cyan-500/50 rounded-lg shadow-2xl shadow-cyan-500/20 w-full max-w-5xl max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="p-5 border-b-2 border-cyan-500/50 flex justify-between items-center">
          <h2 className="text-2xl font-bold uppercase tracking-widest" style={{ textShadow: '0 0 6px #0ff' }}>Informe de Misión</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="overflow-y-auto p-5">
            <div className="overflow-x-auto">
                <table className="w-full text-left table-auto">
                <thead className="bg-black/30">
                    <tr>
                    <th className="p-3 text-sm font-semibold tracking-wider text-slate-300 rounded-l-lg">Agente</th>
                    <th className="p-3 text-sm font-semibold tracking-wider text-slate-300">Puesto</th>
                    <th className="p-3 text-sm font-semibold tracking-wider text-slate-300 text-right">Cuentas (Reales)</th>
                    <th className="p-3 text-sm font-semibold tracking-wider text-slate-300 text-right">Ganancia Base</th>
                    <th className="p-3 text-sm font-semibold tracking-wider text-slate-300 text-right">Bonos (Optimizados)</th>
                    <th className="p-3 text-sm font-semibold tracking-wider text-slate-300 text-right rounded-r-lg">Recompensa Total</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                    {summaryData.map(data => (
                    <tr key={data.id} className="hover:bg-slate-800/50 transition-colors">
                        <td className="p-3 font-medium">{data.name}</td>
                        <td className="p-3 text-slate-400">{ROLES[data.role].label}</td>
                        <td className="p-3 text-right font-mono">{data.totalAccounts}</td>
                        <td className="p-3 text-right font-mono text-lime-400">${data.totalBaseEarnings}</td>
                        <td className="p-3 text-right font-mono text-yellow-400">${data.totalBonus}</td>
                        <td className="p-3 text-right font-mono font-bold text-lg text-lime-300">${data.grandTotal}</td>
                    </tr>
                    ))}
                </tbody>
                <tfoot className="border-t-2 border-cyan-500">
                    <tr className="text-slate-200 font-bold">
                        <td className="p-3" colSpan={2}>Totales de Escuadrón</td>
                        <td className="p-3 text-right font-mono">{grandTotals.accounts}</td>
                        <td className="p-3 text-right font-mono">${grandTotals.baseEarnings}</td>
                        <td className="p-3 text-right font-mono">${grandTotals.bonuses}</td>
                        <td className="p-3 text-right font-mono text-lg">${grandTotals.total}</td>
                    </tr>
                </tfoot>
                </table>
            </div>
        </div>
        <div className="p-4 border-t-2 border-cyan-500/50 text-right">
             <button
                onClick={onClose}
                className="px-6 py-2 bg-cyan-500/80 text-white font-bold rounded-lg shadow-md hover:bg-cyan-500 focus:outline-none focus:ring-4 focus:ring-cyan-500/50 shadow-cyan-500/30 transition-all"
             >
                Cerrar
            </button>
        </div>
      </div>
    </div>
  );
};

export default WeeklySummaryModal;
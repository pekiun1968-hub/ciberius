import React, { useState, useCallback, useMemo } from 'react';
import { Employee, Day, AdjustedPerformance, Role } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import Header from './components/Header';
import EmployeeCard from './components/EmployeeCard';
import WeeklySummaryModal from './components/WeeklySummaryModal';
import ConfirmationModal from './components/ConfirmationModal';
import AddEmployeeModal from './components/AddEmployeeModal';
import { DAILY_GOAL, ACCOUNTS_PER_BLOCK, PAYMENT_PER_BLOCK, ROLES } from './constants';
import { calculateAdjustedPerformance } from './performanceUtils';

interface EmployeeWithAdjustedPerformance extends Employee {
  adjustedPerformance: AdjustedPerformance;
}

const App: React.FC = () => {
  const [employees, setEmployees] = useLocalStorage<Employee[]>('employees', []);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<string | null>(null);

  const calculateDailyStats = useCallback((accounts: number, role: Role) => {
    const earningAccounts = Math.min(accounts, DAILY_GOAL);
    const baseEarnings = Math.floor(earningAccounts / ACCOUNTS_PER_BLOCK) * PAYMENT_PER_BLOCK;
    const bonus = accounts >= DAILY_GOAL ? ROLES[role].bonus : 0;
    return { earnings: baseEarnings, bonus };
  }, []);
  
  const employeesWithAdjustedPerformance: EmployeeWithAdjustedPerformance[] = useMemo(() => {
    return employees.map(emp => ({
        ...emp,
        adjustedPerformance: calculateAdjustedPerformance(emp.performance)
    }));
  }, [employees]);


  const handleSaveNewEmployee = useCallback((name: string, role: Role) => {
    if (name && name.trim() !== '') {
      const newEmployee: Employee = {
        id: crypto.randomUUID(),
        name: name.trim(),
        role: role,
        performance: {
          monday: 0,
          tuesday: 0,
          wednesday: 0,
          thursday: 0,
          friday: 0,
        },
      };
      setEmployees(prev => [...prev, newEmployee]);
      setIsAddModalOpen(false);
    }
  }, [setEmployees]);

  const handleRequestRemoveEmployee = useCallback((id: string) => {
    setEmployeeToDelete(id);
  }, []);

  const handleConfirmRemoveEmployee = useCallback(() => {
    if (employeeToDelete) {
      setEmployees(prev => prev.filter(emp => emp.id !== employeeToDelete));
      setEmployeeToDelete(null);
    }
  }, [employeeToDelete, setEmployees]);

  const handleUpdateEmployeeName = useCallback((id: string, newName: string) => {
    setEmployees(prev => prev.map(emp => emp.id === id ? { ...emp, name: newName } : emp));
  }, [setEmployees]);

  const handleUpdateEmployeeRole = useCallback((id: string, newRole: Role) => {
    setEmployees(prev => prev.map(emp => emp.id === id ? { ...emp, role: newRole } : emp));
  }, [setEmployees]);
  
  const handleUpdatePerformance = useCallback((id: string, day: Day, accounts: number) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === id) {
        const newPerformance = { ...emp.performance, [day]: accounts };
        return { ...emp, performance: newPerformance };
      }
      return emp;
    }));
  }, [setEmployees]);
  
  const handleResetWeek = useCallback(() => {
    setEmployees(prev => prev.map(emp => ({
      ...emp,
      performance: { monday: 0, tuesday: 0, wednesday: 0, thursday: 0, friday: 0 },
    })));
    setIsResetModalOpen(false);
  }, [setEmployees]);

  const memoizedEmployees = useMemo(() => employeesWithAdjustedPerformance.map(emp => (
    <EmployeeCard
      key={emp.id}
      employee={emp}
      adjustedPerformance={emp.adjustedPerformance}
      onRemove={handleRequestRemoveEmployee}
      onUpdateName={handleUpdateEmployeeName}
      onUpdateRole={handleUpdateEmployeeRole}
      onUpdatePerformance={handleUpdatePerformance}
      calculateDailyStats={calculateDailyStats}
    />
  )), [employeesWithAdjustedPerformance, handleRequestRemoveEmployee, handleUpdateEmployeeName, handleUpdateEmployeeRole, handleUpdatePerformance, calculateDailyStats]);

  return (
    <div className="min-h-screen text-gray-200">
      <Header
        onAddEmployee={() => setIsAddModalOpen(true)}
        onShowSummary={() => setIsSummaryModalOpen(true)}
        onResetWeek={() => setIsResetModalOpen(true)}
      />
      <main className="container mx-auto p-4 md:p-6">
        {employees.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-slate-400 tracking-wider">No hay agentes reclutados.</h2>
            <p className="text-slate-500 mt-2">Haga clic en "Reclutar Agente" para comenzar la misión.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {memoizedEmployees}
          </div>
        )}
      </main>

      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveNewEmployee}
      />

      <WeeklySummaryModal
        isOpen={isSummaryModalOpen}
        onClose={() => setIsSummaryModalOpen(false)}
        employees={employeesWithAdjustedPerformance}
        calculateDailyStats={calculateDailyStats}
      />

      <ConfirmationModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={handleResetWeek}
        title="Confirmar Reinicio de Misión"
        message="¿Está seguro de que desea reiniciar los datos de misión de todos los agentes? Los registros de esta semana serán borrados permanentemente."
      />



      <ConfirmationModal
        isOpen={!!employeeToDelete}
        onClose={() => setEmployeeToDelete(null)}
        onConfirm={handleConfirmRemoveEmployee}
        title="Confirmar Retiro de Agente"
        message="¿Está seguro de que desea retirar a este agente del servicio activo? Esta acción es permanente."
      />
    </div>
  );
};

export default App;
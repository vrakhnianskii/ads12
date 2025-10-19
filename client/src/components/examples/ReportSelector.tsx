import { useState } from 'react';
import ReportSelector from '../ReportSelector';

export default function ReportSelectorExample() {
  const [isOpen, setIsOpen] = useState(true);
  
  //todo: remove mock functionality
  const [reports, setReports] = useState([
    { id: '1', name: 'Название отчета 1', updated: '5 минут назад', pinned: true },
    { id: '2', name: 'Название отчета 2', updated: '1 час назад', pinned: true },
    { id: '3', name: 'Название отчета 3', updated: '3 часа назад', pinned: false },
    { id: '4', name: 'Название отчета 4', updated: '5 часов назад', pinned: false },
    { id: '5', name: 'Название отчета 5', updated: '1 день назад', pinned: false },
  ]);

  const handleTogglePin = (reportId: string) => {
    setReports(prev => prev.map(r => 
      r.id === reportId ? { ...r, pinned: !r.pinned } : r
    ));
  };

  return (
    <div className="h-screen bg-background">
      <button
        onClick={() => setIsOpen(true)}
        className="m-4 px-4 py-2 bg-primary text-primary-foreground rounded-md"
      >
        Open Selector
      </button>
      <ReportSelector
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        reports={reports}
        onTogglePin={handleTogglePin}
      />
    </div>
  );
}

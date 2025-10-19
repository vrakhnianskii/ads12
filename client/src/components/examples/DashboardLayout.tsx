import DashboardLayout from '../DashboardLayout';

export default function DashboardLayoutExample() {
  return (
    <DashboardLayout>
      <div className="flex-1 flex items-center justify-center">
        <p className="text-h1 text-muted-foreground">Content area</p>
      </div>
    </DashboardLayout>
  );
}

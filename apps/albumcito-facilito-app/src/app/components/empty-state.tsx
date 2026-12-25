interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <section
      aria-label="Empty state"
      className="rounded-lg border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800/50 p-8 text-center space-y-3"
    >
      <div className="mx-auto w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400">
        {icon}
      </div>
      <h3 className="font-bold text-primary dark:text-white">{title}</h3>
      <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">
        {description}
      </p>
      {action && <div className="justify-center">{action}</div>}
    </section>
  );
}

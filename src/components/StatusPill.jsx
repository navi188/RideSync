function StatusPill({ label, tone = 'slate' }) {
  const styles = {
    green: 'bg-teal-500/15 text-teal-200',
    orange: 'bg-orange-500/15 text-orange-200',
    blue: 'bg-blue-500/15 text-blue-200',
    slate: 'bg-slate-500/15 text-slate-200',
    red: 'bg-rose-500/15 text-rose-200',
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${styles[tone]}`}>
      {label}
    </span>
  );
}

export default StatusPill;

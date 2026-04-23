function SectionCard({ title, subtitle, action, children }) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-panel backdrop-blur">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          {subtitle ? <p className="text-sm text-slate-400">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export default SectionCard;

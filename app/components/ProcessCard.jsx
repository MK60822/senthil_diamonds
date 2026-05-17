export default function ProcessCard({ item, index, compact = false }) {
  return (
    <div className="glass-card rounded-[1.8rem] p-6 md:p-8">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gold/15 text-2xl font-semibold text-charcoal">{index}</div>
        <div>
          <p className="text-lg font-semibold text-charcoal">{item.step}</p>
          <p className={`mt-3 text-sm ${compact ? 'text-muted' : 'text-muted'}`}>{item.detail}</p>
        </div>
      </div>
    </div>
  );
}

export default function Spinner({ label }: { label?: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-10">
      <div className="flex gap-2" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-3 w-3 animate-bounce rounded-full bg-rose-300"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
      {label && <p className="text-sm text-stone-500">{label}</p>}
    </div>
  );
}

/** 숨 쉬듯 커졌다 작아지는 원. 분석을 기다리는 동안 마음을 가라앉히는 용도 */
export default function Spinner({ label }: { label?: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-6 py-12">
      <div className="relative h-16 w-16" aria-hidden>
        <span className="animate-breathe absolute inset-0 rounded-full bg-ink/10" />
        <span
          className="animate-breathe absolute inset-3 rounded-full bg-ink/20"
          style={{ animationDelay: "0.4s" }}
        />
        <span
          className="animate-breathe absolute inset-6 rounded-full bg-ink/40"
          style={{ animationDelay: "0.8s" }}
        />
      </div>
      {label && <p className="font-serif text-lg text-ink-soft">{label}</p>}
    </div>
  );
}

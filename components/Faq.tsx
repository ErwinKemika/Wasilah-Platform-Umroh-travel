import { faq } from "@/data/faq";

export default function Faq() {
  return (
    <div>
      <p className="text-sm font-semibold text-primary">FAQ</p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        Pertanyaan yang sering diajukan
      </h2>
      <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
        {faq.map((item) => (
          <details key={item.q} className="group px-5 py-4 sm:px-6">
            <summary className="flex cursor-pointer items-center justify-between font-medium text-foreground marker:content-none">
              {item.q}
              <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tint text-lg leading-none text-primary transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

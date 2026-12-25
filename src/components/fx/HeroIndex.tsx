import Link from "next/link";

export type HeroIndexItem = { label: string; value: string; href?: string; external?: boolean };

export function HeroIndex({ items }: { items: HeroIndexItem[] }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-white/10 bg-black/30 backdrop-blur-md md:block">
      <div className="container-page">
        <ul className="grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
          {items.map((item) => {
            const inner = (
              <>
                <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-canopux-signal transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-canopux-silver">{item.label}</span>
                <span className="mt-1.5 flex items-center justify-between gap-3 text-[14px] font-medium text-canopux-white">
                  <span className="truncate">{item.value}</span>
                  {item.href ? (
                    <span aria-hidden className="shrink-0 text-canopux-silver transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-canopux-white">
                      {item.external ? "↗" : "↓"}
                    </span>
                  ) : null}
                </span>
              </>
            );
            const cls = "group relative block border-l border-white/10 px-5 py-5 first:border-l-0 first:pl-0 transition-colors hover:bg-white/[0.03]";
            return (
              <li key={`${item.label}-${item.value}`} className="min-w-0">
                {item.href ? (
                  item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <Link href={item.href} className={cls}>
                      {inner}
                    </Link>
                  )
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

import { MorphingDropdown } from "@/registry/ui/morphing-dropdown";

const link = "rounded-lg p-2 transition hover:bg-zinc-900/[0.04] dark:hover:bg-white/5";
const title = "text-sm font-medium text-zinc-900 dark:text-white";
const hint = "text-xs text-zinc-500";

export default function MorphingDropdownDemo() {
  return (
    <div className="flex h-64 w-full justify-center">
      <MorphingDropdown
        items={[
          {
            label: "Products",
            content: (
              <div className="grid w-[340px] grid-cols-2 gap-1 p-2">
                {[
                  ["Analytics", "Know your traffic"],
                  ["Payments", "Get paid anywhere"],
                  ["Auth", "Sign-in in minutes"],
                  ["Storage", "Files at the edge"],
                ].map(([name, text]) => (
                  <a key={name} href="#" className={link}>
                    <div className={title}>{name}</div>
                    <div className={hint}>{text}</div>
                  </a>
                ))}
              </div>
            ),
          },
          {
            label: "Solutions",
            content: (
              <div className="flex w-[220px] flex-col p-2">
                {["Startups", "Enterprise", "Agencies"].map((name) => (
                  <a key={name} href="#" className={`${link} ${title}`}>
                    {name}
                  </a>
                ))}
              </div>
            ),
          },
          {
            label: "Resources",
            content: (
              <div className="flex w-[300px] gap-3 p-3">
                <div className="h-24 w-28 shrink-0 rounded-xl bg-gradient-to-br from-orange-400 to-rose-500" />
                <div>
                  <div className={title}>Changelog</div>
                  <p className={`${hint} mt-1`}>Everything we shipped this month, in one place.</p>
                </div>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}

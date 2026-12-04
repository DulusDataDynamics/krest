import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-black shadow-lg shadow-primary/20">
        KR
      </div>
       <span className="font-black text-xl text-foreground group-data-[collapsible=icon]:hidden whitespace-nowrap uppercase tracking-tighter">Krest</span>
    </div>
  );
}
import { Link as LinkIcon } from "lucide-react";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims = size === "lg" ? "size-14" : size === "sm" ? "size-9" : "size-11";
  const iconSize = size === "lg" ? "size-7" : size === "sm" ? "size-4" : "size-5";
  return (
    <div className="flex items-center gap-3">
      <div
        className={`${dims} rounded-2xl bg-primary flex items-center justify-center text-primary-foreground`}
      >
        <LinkIcon className={`${iconSize} -rotate-45`} strokeWidth={2.5} />
      </div>
      <div className="leading-none">
        <div className="font-bold text-xl tracking-tight">Enlace</div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-primary mt-1">CRM</div>
      </div>
    </div>
  );
}

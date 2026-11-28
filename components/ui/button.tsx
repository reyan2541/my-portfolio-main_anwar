import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-accent text-accent-fg hover:bg-fg shadow-lg shadow-accent/25",
  ghost: "border border-line bg-fg/[0.02] text-fg hover:border-accent/60 hover:bg-accent/10",
} as const;

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: keyof typeof variants;
};

/** Link styled as a button. All CTAs on the site navigate, so an <a> is the right element. */
export function ButtonLink({ variant = "primary", className, ...props }: Props) {
  return (
    <a
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-all duration-200 active:scale-[0.97]",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

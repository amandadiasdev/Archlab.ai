import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({ className }: BrandLogoProps): JSX.Element {
  return (
    <span className={cn("text-xl font-semibold tracking-normal text-text", className)}>
      Archlab<span className="text-accent">.ai</span>
    </span>
  );
}

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] select-none [&>svg[data-icon=inline-start]]:ml-2 [&>svg[data-icon=inline-end]]:mr-2",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs hover:shadow-md",
        clinical:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/90 border border-border/80",
        outline:
          "border border-border bg-background text-foreground hover:bg-muted hover:text-primary hover:border-primary/50",
        ghost: "hover:bg-muted text-foreground hover:text-foreground/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-xs",
        success:
          "bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs",
        link: "text-primary underline-offset-4 hover:underline p-0 h-auto font-bold",
      },
      size: {
        default: "h-10 px-4 py-2",
        xs: "h-7 px-2.5 text-[10px] rounded-lg",
        sm: "h-8 sm:h-9 px-3 py-1.5 text-xs rounded-xl",
        lg: "h-11 sm:h-12 px-6 py-3 text-sm sm:text-base rounded-2xl",
        icon: "h-9 w-9 p-0 rounded-xl",
        "icon-xs": "h-7 w-7 p-0 rounded-lg",
        "icon-sm": "h-8 w-8 p-0 rounded-lg",
        "icon-lg": "h-11 w-11 p-0 rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

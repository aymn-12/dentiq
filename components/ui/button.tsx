import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm sm:text-xs font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-sky-600 text-white hover:bg-sky-700 shadow-md shadow-sky-600/20 hover:shadow-lg hover:shadow-sky-600/25",
        destructive:
          "bg-red-600 text-white hover:bg-red-700 shadow-sm",
        outline:
          "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-sky-700 hover:border-sky-300",
        secondary:
          "bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-100",
        ghost: "hover:bg-slate-100 text-slate-700 hover:text-slate-900",
        link: "text-sky-600 underline-offset-4 hover:underline p-0 h-auto",
        clinical:
          "bg-gradient-to-r from-sky-600 to-sky-800 text-white hover:from-sky-700 hover:to-sky-900 shadow-md shadow-sky-700/20",
        success:
          "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm",
      },
      size: {
        default: "h-10 sm:h-9 md:h-10 px-4 py-2",
        sm: "h-9 sm:h-8 md:h-8 px-3 py-2 text-xs sm:text-[11px]",
        lg: "h-11 sm:h-12 md:h-12 px-6 py-3 text-sm md:text-sm rounded-2xl",
        icon: "h-10 sm:h-9 md:h-9 w-10 sm:w-9 md:w-9 p-0",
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

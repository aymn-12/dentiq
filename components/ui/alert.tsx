import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative w-full rounded-2xl border p-4 text-sm font-medium transition-all shadow-xs [&>svg]:absolute [&>svg]:right-4 [&>svg]:top-4 [&>svg]:w-5 [&>svg]:h-5 [&>svg~*]:pr-8",
  {
    variants: {
      variant: {
        default: "bg-white text-slate-900 border-slate-200 [&>svg]:text-slate-600",
        destructive:
          "bg-red-50 text-red-900 border-red-200 [&>svg]:text-red-600",
        success:
          "bg-emerald-50/95 text-emerald-950 border-emerald-200/90 [&>svg]:text-emerald-600",
        clinical:
          "bg-sky-50/95 text-sky-950 border-sky-200/90 [&>svg]:text-sky-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
))
Alert.displayName = "Alert"

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("mb-1.5 font-bold text-sm leading-tight tracking-tight text-slate-900", className)}
    {...props}
  />
))
AlertTitle.displayName = "AlertTitle"

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-xs font-medium leading-relaxed text-slate-600", className)}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"

export { Alert, AlertTitle, AlertDescription }

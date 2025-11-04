import type {VariantProps} from "class-variance-authority"
import {cva} from "class-variance-authority"

export {default as Button} from "./Button.vue"

export const buttonVariants = cva(
    "inline-flex cursor-target cursor-pointer relative overflow-hidden items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
    {
        variants: {
            variant: {
                default:
                    "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
                destructive:
                    "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
                outline:
                    "border bg-background text-foreground hover:bg-foreground hover:text-background btn2 btn2-outline shadow-xs",
                secondary:
                    "bg-secondary hover:bg-primary hover:text-primary-foreground btn2 btn2-secondary border text-secondary-foreground shadow-xs",
                ghost:
                    "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
                link: "text-primary underline-offset-4 hover:underline",
                filled:
                    "border bg-white text-black hover:text-white btn2 shadow-xs",
                outlined:
                    "border border-white text-white hover:text-black btn2 shadow-xs",
            },
            size: {
                default: "h-10 px-4 py-2 has-[>svg]:px-3",
                sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
                lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
                icon: "size-9",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>

import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua-500 disabled:opacity-50 disabled:pointer-events-none'

const variantClasses: Record<string, string> = {
  primary:
    'bg-gradient-to-r from-aqua-600 to-aqua-500 text-abyss-950 hover:shadow-[0_0_30px_-6px_rgba(34,211,238,0.6)] hover:-translate-y-0.5',
  secondary: 'glass text-white hover:border-aqua-500/40 hover:-translate-y-0.5',
  ghost: 'text-aqua-400 hover:text-aqua-300',
}

/** Returns the button classnames so links (e.g. react-router `Link`) can share the same style without nesting a real <button>. */
export function buttonClasses(variant: ButtonProps['variant'] = 'primary', className = '') {
  return `${base} ${variantClasses[variant]} ${className}`
}

export default function Button({ children, variant = 'primary', className = '', ...rest }: ButtonProps) {
  return (
    <button className={buttonClasses(variant, className)} {...rest}>
      {children}
    </button>
  )
}

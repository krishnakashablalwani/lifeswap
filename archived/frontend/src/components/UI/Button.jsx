import { motion } from 'framer-motion';

export default function Button({ children, variant = 'primary', size = 'md', onClick, className = '', disabled = false, icon: Icon, type = 'button', ...props }) {
  const variants = {
    primary: 'glow-button bg-gradient-to-r from-accent-primary to-accent-secondary text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]',
    secondary: 'bg-white/[0.04] text-text-secondary border border-white/[0.06] hover:bg-white/[0.06] hover:text-text-primary hover:border-white/[0.1]',
    danger: 'bg-accent-red/90 text-white hover:bg-accent-red hover:shadow-[0_0_20px_rgba(229,9,20,0.25)]',
    ghost: 'text-text-muted hover:text-text-secondary hover:bg-white/[0.03]',
    outline: 'border border-white/[0.08] text-text-secondary hover:bg-white/[0.03] hover:text-text-primary hover:border-white/[0.12]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-4 py-2 text-sm rounded-xl gap-2',
    lg: 'px-6 py-3 text-sm rounded-xl gap-2',
    xl: 'px-8 py-3.5 text-base rounded-2xl gap-2.5',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        font-medium transition-all duration-300 cursor-pointer
        flex items-center justify-center
        disabled:opacity-30 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {Icon && <Icon size={size === 'sm' ? 13 : size === 'lg' || size === 'xl' ? 17 : 15} strokeWidth={1.5} />}
      {children}
    </motion.button>
  );
}

"use client"
import { useTheme } from "../../contexts/ThemeContext"

const Button = ({ children, variant = "primary", onClick, className = "", ...props }) => {
  const { theme } = useTheme()

  const getVariantClasses = () => {
    switch (variant) {
      case "secondary":
        return `${theme.colors.secondary} ${theme.colors.text} ${theme.colors.border} border`
      case "outline":
        return `bg-transparent ${theme.colors.text} ${theme.colors.border} border-2`
      default:
        return `${theme.colors.accent} text-white`
    }
  }

  return (
    <button
      onClick={onClick}
      className={`${theme.components.button} ${getVariantClasses()} ${theme.fonts.primary} ${theme.fonts.body} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button

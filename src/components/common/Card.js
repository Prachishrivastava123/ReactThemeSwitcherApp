"use client"
import { useTheme } from "../../contexts/ThemeContext"

const Card = ({ children, className = "", ...props }) => {
  const { theme } = useTheme()

  return (
    <div
      className={`${theme.components.card} ${theme.colors.secondary} ${theme.colors.border} ${theme.spacing.card} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card

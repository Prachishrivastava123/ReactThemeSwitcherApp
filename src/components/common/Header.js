"use client"
import { Link } from "react-router-dom"
import { useTheme } from "../../contexts/ThemeContext"
import ThemeDropdown from "../ui/ThemeDropdown"

const Header = () => {
  const { theme } = useTheme()

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 ${theme.colors.secondary} ${theme.colors.border} border-b ${theme.components.header}`}
    >
      <div className={`${theme.spacing.container} h-full flex items-center justify-between`}>
        <div className="flex items-center space-x-8">
          <Link
            to="/"
            className={`${theme.fonts.primary} ${theme.fonts.heading} text-xl ${theme.colors.text} hover:opacity-80 transition-opacity`}
          >
            🎨 ThemeApp
          </Link>

          {theme.layout !== "sidebar" && (
            <nav className="hidden md:flex space-x-6">
              <Link to="/" className={`${theme.colors.textSecondary} hover:${theme.colors.text} transition-colors`}>
                Home
              </Link>
              <Link
                to="/about"
                className={`${theme.colors.textSecondary} hover:${theme.colors.text} transition-colors`}
              >
                About
              </Link>
              <Link
                to="/contact"
                className={`${theme.colors.textSecondary} hover:${theme.colors.text} transition-colors`}
              >
                Contact
              </Link>
            </nav>
          )}
        </div>

        <ThemeDropdown />
      </div>
    </header>
  )
}

export default Header

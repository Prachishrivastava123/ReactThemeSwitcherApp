"use client"

import { useState } from "react"
import { useTheme } from "../../contexts/ThemeContext"

const ThemeDropdown = () => {
  const { currentTheme, switchTheme, themes, theme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const themeNames = {
    theme1: "Minimalist",
    theme2: "Dark Sidebar",
    theme3: "Colorful Grid",
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${theme.components.button} ${theme.colors.accent} text-white ${theme.fonts.primary} flex items-center space-x-2`}
      >
        <span>🎨</span>
        <span>{themeNames[currentTheme]}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div
          className={`absolute right-0 mt-2 w-48 ${theme.colors.secondary} ${theme.colors.border} border rounded-lg shadow-lg z-50`}
        >
          {themes.map((themeName) => (
            <button
              key={themeName}
              onClick={() => {
                switchTheme(themeName)
                setIsOpen(false)
              }}
              className={`w-full text-left px-4 py-2 ${theme.colors.text} hover:${theme.colors.accent.replace("bg-", "bg-opacity-10 bg-")} transition-colors first:rounded-t-lg last:rounded-b-lg ${
                currentTheme === themeName ? theme.colors.accent.replace("bg-", "bg-opacity-20 bg-") : ""
              }`}
            >
              {themeNames[themeName]}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ThemeDropdown

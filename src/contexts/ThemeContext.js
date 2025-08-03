"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { themes } from "../styles/themes"

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState("theme1")
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("selectedTheme")
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme)
    }
  }, [])

  const switchTheme = (themeName) => {
    if (themeName === currentTheme) return

    setIsTransitioning(true)

    setTimeout(() => {
      setCurrentTheme(themeName)
      localStorage.setItem("selectedTheme", themeName)
      setIsTransitioning(false)
    }, 150)
  }

  const theme = themes[currentTheme]

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        theme,
        switchTheme,
        isTransitioning,
        themes: Object.keys(themes),
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

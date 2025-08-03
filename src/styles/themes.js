export const themes = {
  theme1: {
    name: "Minimalist",
    layout: "simple",
    colors: {
      primary: "bg-white",
      secondary: "bg-gray-50",
      accent: "bg-blue-500",
      text: "text-gray-900",
      textSecondary: "text-gray-600",
      border: "border-gray-200",
    },
    fonts: {
      primary: "font-sans",
      heading: "font-semibold",
      body: "font-normal",
    },
    spacing: {
      container: "max-w-6xl mx-auto px-4",
      section: "py-8",
      card: "p-6",
    },
    components: {
      button: "px-6 py-2 rounded-md transition-colors duration-200",
      card: "rounded-lg shadow-sm border",
      header: "h-16",
    },
  },
  theme2: {
    name: "Dark Sidebar",
    layout: "sidebar",
    colors: {
      primary: "bg-gray-900",
      secondary: "bg-gray-800",
      accent: "bg-purple-600",
      text: "text-white",
      textSecondary: "text-gray-300",
      border: "border-gray-700",
    },
    fonts: {
      primary: "font-serif",
      heading: "font-bold",
      body: "font-medium",
    },
    spacing: {
      container: "max-w-full",
      section: "py-12 px-5",
      card: "p-8",
    },
    components: {
      button: "px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105",
      card: "rounded-xl shadow-2xl border-2",
      header: "h-20",
    },
  },
  theme3: {
    name: "Colorful Grid",
    layout: "grid",
    colors: {
      primary: "bg-gradient-to-br from-pink-100 to-blue-100",
      secondary: "bg-gradient-to-r from-yellow-100 to-green-100",
      accent: "bg-gradient-to-r from-purple-500 to-pink-500",
      text: "text-gray-800",
      textSecondary: "text-gray-600",
      border: "border-pink-200",
    },
    fonts: {
      primary: "font-mono",
      heading: "font-extrabold",
      body: "font-normal",
    },
    spacing: {
      container: "max-w-7xl mx-auto px-6",
      section: "py-16",
      card: "p-10",
    },
    components: {
      button: "px-10 py-4 rounded-full transition-all duration-500 transform hover:rotate-2 hover:scale-110",
      card: "rounded-3xl shadow-xl border-4",
      header: "h-24",
    },
  },
}

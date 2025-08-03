"use client";
import { useTheme } from "../../contexts/ThemeContext";
import Header from "./Header";
import { Link } from "react-router-dom"

const Layout = ({ children }) => {
  const { theme, isTransitioning } = useTheme();

  const getLayoutClasses = () => {
    const baseClasses = `min-h-screen transition-all duration-300 ${theme.colors.primary} ${theme.colors.text}`;

    if (isTransitioning) {
      return `${baseClasses} opacity-75`;
    }

    return baseClasses;
  };

  const getMainClasses = () => {
    if (theme.layout === "sidebar") {
      return "flex";
    }
    return "";
  };

  const getContentClasses = () => {
    if (theme.layout === "sidebar") {
      return "flex-1 ml-64";
    }
    return "";
  };

  return (
    <div className={getLayoutClasses()}>
      <Header />
      {theme.layout === "sidebar" && (
        <aside
          className={`fixed left-0 top-0 h-full w-64 ${theme.colors.secondary} ${theme.colors.border} border-r pt-20 z-10`}
        >
          <nav className="p-6">
            <div
              className={`${theme.fonts.primary} ${theme.fonts.heading} text-lg mb-6`}
            >
              Navigation
            </div>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/"
                  className={`block p-2 rounded hover:${theme.colors.accent.replace(
                    "bg-",
                    "bg-opacity-20 bg-"
                  )} transition-colors`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className={`block p-2 rounded hover:${theme.colors.accent.replace(
                    "bg-",
                    "bg-opacity-20 bg-"
                  )} transition-colors`}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className={`block p-2 rounded hover:${theme.colors.accent.replace(
                    "bg-",
                    "bg-opacity-20 bg-"
                  )} transition-colors`}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </aside>
      )}
      <main className={getMainClasses()}>
        <div className={getContentClasses()}>{children}</div>
      </main>
    </div>
  );
};

export default Layout;

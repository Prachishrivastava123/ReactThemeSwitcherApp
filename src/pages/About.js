"use client"
import { useTheme } from "../contexts/ThemeContext"
import Card from "../components/common/Card"
import Button from "../components/common/Button"

const About = () => {
  const { theme } = useTheme()
const cardData = [
              {
                title: "React Context API",
                description: "Efficient state management for theme data across components",
                icon: "⚛️",
              },
              {
                title: "Local Storage",
                description: "Persistent theme preferences that survive page reloads",
                icon: "💾",
              },
              {
                title: "Tailwind CSS",
                description: "Utility-first CSS framework for rapid UI development",
                icon: "🎨",
              },
              {
                title: "React Router",
                description: "Client-side routing with theme consistency across pages",
                icon: "🛣️",
              },
              {
                title: "API Integration",
                description: "Real-time data fetching from external APIs",
                icon: "🔌",
              },
              {
                title: "Responsive Design",
                description: "Mobile-first approach ensuring great UX on all devices",
                icon: "📱",
              },
            ]
  return (
    <div className={`pt-20 ${theme.spacing.section}`}>
      <div className={theme.spacing.container}>
        <section className={`text-center ${theme.spacing.section}`}>
          <h1
            className={`${theme.fonts.primary} ${theme.fonts.heading} text-4xl md:text-5xl ${theme.colors.text} mb-6`}
          >
            About ThemeApp
          </h1>
          <p
            className={`${theme.fonts.primary} ${theme.fonts.body} text-lg ${theme.colors.textSecondary} mb-8 max-w-3xl mx-auto`}
          >
            ThemeApp is a demonstration of advanced React theming capabilities, showcasing how modern web applications
            can provide users with personalized experiences through dynamic theme switching.
          </p>
        </section>

        <section className={theme.spacing.section}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className={`${theme.fonts.primary} ${theme.fonts.heading} text-3xl ${theme.colors.text} mb-6`}>
                Our Mission
              </h2>
              <p className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary} mb-6`}>
                We believe that user experience should be personal and adaptable. Our mission is to demonstrate how
                thoughtful design and technical implementation can create applications that truly adapt to user
                preferences.
              </p>
              <ul className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary} space-y-3`}>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Dynamic theme switching with persistent storage
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Responsive design across all devices
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Smooth animations and transitions
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Modern React patterns and best practices
                </li>
              </ul>
            </div>
            <Card className="h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🎨</div>
                <p className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary}`}>
                  Beautiful themes for every preference
                </p>
              </div>
            </Card>
          </div>
        </section>

        <section className={theme.spacing.section}>
          <h2
            className={`${theme.fonts.primary} ${theme.fonts.heading} text-3xl ${theme.colors.text} mb-8 text-center`}
          >
            Technical Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cardData.map((feature, index) => (
              <Card key={index} className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className={`${theme.fonts.primary} ${theme.fonts.heading} text-xl ${theme.colors.text} mb-3`}>
                  {feature.title}
                </h3>
                <p className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary}`}>
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section className={`${theme.spacing.section} text-center`}>
          <Card className="max-w-2xl mx-auto">
            <h2 className={`${theme.fonts.primary} ${theme.fonts.heading} text-2xl ${theme.colors.text} mb-4`}>
              Ready to Explore?
            </h2>
            <p className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary} mb-6`}>
              Try switching between our three unique themes using the dropdown in the header. Each theme offers a
              completely different experience!
            </p>
            <Button>Get Started</Button>
          </Card>
        </section>
      </div>
    </div>
  )
}

export default About

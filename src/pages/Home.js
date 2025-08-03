"use client"
import { useTheme } from "../contexts/ThemeContext"
import { useApi } from "../hooks/useApi"
import Button from "../components/common/Button"
import Card from "../components/common/Card"

const Home = () => {
  const { theme } = useTheme()
  const { data: products, loading, error } = useApi("https://fakestoreapi.com/products?limit=6")

  const getGridClasses = () => {
    if (theme.layout === "grid") {
      return "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    }
    if (theme.layout === "sidebar") {
      return "grid grid-cols-1 md:grid-cols-2 gap-6"
    }
    return "space-y-6"
  }

  return (
    <div className={`pt-20 ${theme.spacing.section}`}>
      <div className={theme.spacing.container}>
        {/* Hero Section */}
        <section className={`text-center ${theme.spacing.section}`}>
          <h1
            className={`${theme.fonts.primary} ${theme.fonts.heading} text-4xl md:text-6xl ${theme.colors.text} mb-6`}
          >
            Welcome to ThemeApp
          </h1>
          <p
            className={`${theme.fonts.primary} ${theme.fonts.body} text-lg md:text-xl ${theme.colors.textSecondary} mb-8 max-w-2xl mx-auto`}
          >
            Experience the power of dynamic theming with our multi-theme switcher. Switch between minimalist, dark
            sidebar, and colorful grid layouts seamlessly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button>Get Started</Button>
            <Button variant="outline">Learn More</Button>
          </div>
        </section>

        {/* Features Section */}
        <section className={theme.spacing.section}>
          <h2
            className={`${theme.fonts.primary} ${theme.fonts.heading} text-3xl ${theme.colors.text} mb-8 text-center`}
          >
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Dynamic Themes", desc: "Switch between multiple themes instantly" },
              { title: "Responsive Design", desc: "Perfect on all devices and screen sizes" },
              { title: "Persistent Storage", desc: "Your theme preference is remembered" },
            ].map((feature, index) => (
              <Card key={index}>
                <h3 className={`${theme.fonts.primary} ${theme.fonts.heading} text-xl ${theme.colors.text} mb-3`}>
                  {feature.title}
                </h3>
                <p className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary}`}>
                  {feature.desc}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section className={theme.spacing.section}>
          <h2
            className={`${theme.fonts.primary} ${theme.fonts.heading} text-3xl ${theme.colors.text} mb-8 text-center`}
          >
            Featured Products
          </h2>

          {loading && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-current mx-auto"></div>
              <p className={`${theme.colors.textSecondary} mt-4`}>Loading products...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-12">
              <p className="text-red-500">Error loading products: {error}</p>
            </div>
          )}

          {products && (
            <div className={getGridClasses()}>
              {products.map((product) => (
                <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-square mb-4 overflow-hidden rounded-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3
                    className={`${theme.fonts.primary} ${theme.fonts.heading} text-lg ${theme.colors.text} mb-2 line-clamp-2`}
                  >
                    {product.title}
                  </h3>
                  <p
                    className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary} mb-4 line-clamp-3`}
                  >
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className={`${theme.fonts.primary} ${theme.fonts.heading} text-xl ${theme.colors.text}`}>
                      ${product.price}
                    </span>
                    <Button variant="secondary">Add to Cart</Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default Home

"use client"

import { useState } from "react"
import { useTheme } from "../contexts/ThemeContext"
import Card from "../components/common/Card"
import Button from "../components/common/Button"

const Contact = () => {
  const { theme } = useTheme()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Thank you for your message! This is a demo form.")
    setFormData({ name: "", email: "", message: "" })
  }
const faqCard = [
              {
                question: "How do I switch themes?",
                answer: "Use the theme dropdown in the header to switch between our three available themes instantly.",
              },
              {
                question: "Are themes saved between visits?",
                answer: "Yes! Your theme preference is automatically saved and will be restored when you return.",
              },
              {
                question: "Is the app mobile-friendly?",
                answer: "All themes are fully responsive and optimized for mobile devices.",
              },
              {
                question: "Can I suggest new themes?",
                answer:
                  "We love feedback! Contact us with your theme ideas and we'll consider them for future updates.",
              },
            ]
  return (
    <div className={`pt-20 ${theme.spacing.section}`}>
      <div className={theme.spacing.container}>
        <section className={`text-center ${theme.spacing.section}`}>
          <h1
            className={`${theme.fonts.primary} ${theme.fonts.heading} text-4xl md:text-5xl ${theme.colors.text} mb-6`}
          >
            Contact Us
          </h1>
          <p
            className={`${theme.fonts.primary} ${theme.fonts.body} text-lg ${theme.colors.textSecondary} mb-8 max-w-2xl mx-auto`}
          >
            Have questions about ThemeApp? We'd love to hear from you. Send us a message and we'll respond as soon as
            possible.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card>
            <h2 className={`${theme.fonts.primary} ${theme.fonts.heading} text-2xl ${theme.colors.text} mb-6`}>
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className={`block ${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.text} mb-2`}>
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-2 ${theme.colors.secondary} ${theme.colors.border} border rounded-lg ${theme.colors.text} focus:outline-none focus:ring-2 focus:ring-opacity-50`}
                  style={{ focusRingColor: theme.colors.accent.replace("bg-", "") }}
                />
              </div>
              <div>
                <label className={`block ${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.text} mb-2`}>
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-2 ${theme.colors.secondary} ${theme.colors.border} border rounded-lg ${theme.colors.text} focus:outline-none focus:ring-2 focus:ring-opacity-50`}
                />
              </div>
              <div>
                <label className={`block ${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.text} mb-2`}>
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`w-full px-4 py-2 ${theme.colors.secondary} ${theme.colors.border} border rounded-lg ${theme.colors.text} focus:outline-none focus:ring-2 focus:ring-opacity-50 resize-none`}
                />
              </div>
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <h3 className={`${theme.fonts.primary} ${theme.fonts.heading} text-xl ${theme.colors.text} mb-4`}>
                📧 Email
              </h3>
              <p className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary}`}>
                hello@themeapp.com
              </p>
            </Card>

            <Card>
              <h3 className={`${theme.fonts.primary} ${theme.fonts.heading} text-xl ${theme.colors.text} mb-4`}>
                📱 Phone
              </h3>
              <p className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary}`}>
                +1 (555) 123-4567
              </p>
            </Card>

            <Card>
              <h3 className={`${theme.fonts.primary} ${theme.fonts.heading} text-xl ${theme.colors.text} mb-4`}>
                📍 Address
              </h3>
              <p className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary}`}>
                123 Theme Street
                <br />
                Design City, DC 12345
                <br />
                United States
              </p>
            </Card>

            <Card>
              <h3 className={`${theme.fonts.primary} ${theme.fonts.heading} text-xl ${theme.colors.text} mb-4`}>
                🕒 Business Hours
              </h3>
              <div className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary} space-y-1`}>
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <section className={theme.spacing.section}>
          <h2
            className={`${theme.fonts.primary} ${theme.fonts.heading} text-3xl ${theme.colors.text} mb-8 text-center`}
          >
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqCard.map((faq, index) => (
              <Card key={index}>
                <h4 className={`${theme.fonts.primary} ${theme.fonts.heading} text-lg ${theme.colors.text} mb-3`}>
                  {faq.question}
                </h4>
                <p className={`${theme.fonts.primary} ${theme.fonts.body} ${theme.colors.textSecondary}`}>
                  {faq.answer}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Contact

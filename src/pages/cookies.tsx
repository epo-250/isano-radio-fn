import React from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import StaggerContainer, { StaggerItem } from "../components/StaggerContainer";

export default function Cookies() {
  const cookieTypes = [
    {
      title: "Essential Cookies",
      description: "These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in or filling in forms.",
      examples: ["Authentication cookies", "Security cookies", "Session management"]
    },
    {
      title: "Performance Cookies",
      description: "These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site.",
      examples: ["Analytics cookies", "Load balancing cookies", "Performance monitoring"]
    },
    {
      title: "Functional Cookies",
      description: "These cookies enable the website to provide enhanced functionality and personalisation. They may be set by us or by third-party providers whose services we have added to our pages.",
      examples: ["Language preferences", "User interface customization", "Social media integration"]
    },
    {
      title: "Targeting Cookies",
      description: "These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites.",
      examples: ["Advertising cookies", "Social media cookies", "Retargeting cookies"]
    }
  ];

  const cookieManagement = [
    {
      title: "Browser Settings",
      description: "You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed.",
      action: "Check your browser's help section for instructions"
    },
    {
      title: "Third-Party Opt-Out",
      description: "For third-party cookies, you can visit the websites of the relevant third parties to opt out of their cookies. This will not prevent cookies from being set when you visit our site.",
      action: "Visit third-party privacy settings"
    },
    {
      title: "Cookie Consent",
      description: "When you first visit our website, you'll see a cookie consent banner. You can change your preferences at any time by clicking on the cookie settings link in our footer.",
      action: "Update cookie preferences"
    }
  ];

  const lastUpdated = "Last updated: December 2024";

  return (
    <>
      {/* Hero Section */}
      <PageHero
        title={
          <>
            Cookie{" "}
            <span className="text-urban-gold">Policy</span>
          </>
        }
        description="We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and personalize content. Learn more about how we use cookies and how you can control them."
      />

      {/* Cookie Content */}
      <motion.section 
        className="py-16 bg-white"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Last Updated */}
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-lg text-gray-600 bg-gray-50 px-6 py-3 rounded-full inline-block">
              {lastUpdated}
            </p>
          </motion.div>

          {/* What Are Cookies */}
          <motion.div 
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2 
              className="text-3xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              What Are Cookies?
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Cookies are small text files that are placed on your device when you visit a website. They help websites remember information about your visit, such as your preferred language and other settings, which can make your next visit easier and the site more useful to you.
            </motion.p>
          </motion.div>

          {/* Cookie Types */}
          <motion.div className="mb-16">
            <motion.h2 
              className="text-2xl font-bold mb-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Types of Cookies We Use
            </motion.h2>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cookieTypes.map((type, index) => (
                <StaggerItem key={index} direction="up">
                  <motion.div 
                    className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow h-full"
                    whileHover={{ y: -3, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.h3 
                      className="text-lg font-bold mb-3 text-urban-blue"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {type.title}
                    </motion.h3>
                    <motion.p 
                      className="text-gray-700 text-sm leading-relaxed mb-4"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {type.description}
                    </motion.p>
                    <motion.div 
                      className="space-y-1"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="text-xs font-medium text-gray-600">Examples:</p>
                      <ul className="text-xs text-gray-500 space-y-1">
                        {type.examples.map((example, idx) => (
                          <li key={idx} className="flex items-center">
                            <span className="w-1.5 h-1.5 bg-urban-blue rounded-full mr-2"></span>
                            {example}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </motion.div>

          {/* Cookie Management */}
          <motion.div className="mb-16">
            <motion.h2 
              className="text-2xl font-bold mb-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Managing Your Cookie Preferences
            </motion.h2>
            <StaggerContainer className="space-y-6">
              {cookieManagement.map((item, index) => (
                <StaggerItem key={index} direction="up">
                  <motion.div 
                    className="bg-gray-50 border border-gray-200 rounded-xl p-6"
                    whileHover={{ y: -2, scale: 1.005 }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.h3 
                      className="text-lg font-bold mb-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {item.title}
                    </motion.h3>
                    <motion.p 
                      className="text-gray-700 text-sm leading-relaxed mb-3"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {item.description}
                    </motion.p>
                    <motion.p 
                      className="text-urban-blue text-sm font-medium"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {item.action}
                    </motion.p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </motion.div>

          {/* Contact Information */}
          <motion.div 
            className="text-center p-8 bg-gray-50 rounded-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h3 
              className="text-2xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Questions About Cookies?
            </motion.h3>
            <motion.p 
              className="text-gray-600 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              If you have any questions about our use of cookies or how to manage them, please contact us.
            </motion.p>
            <motion.a
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-urban-blue text-white font-medium rounded-lg hover:bg-urban-blue-dark transition-colors duration-200"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              Contact Us
            </motion.a>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}

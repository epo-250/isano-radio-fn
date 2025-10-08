import React from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import StaggerContainer, { StaggerItem } from "../components/StaggerContainer";

export default function Privacy() {
  const sections = [
    {
      title: "Information We Collect",
      content: "We collect information you provide directly to us, such as when you create an account, subscribe to our newsletter, or contact us for support. This may include your name, email address, phone number, and any other information you choose to provide. We also automatically collect certain information about your device and how you interact with our services, including your IP address, browser type, operating system, and usage patterns."
    },
    {
      title: "How We Use Your Information",
      content: "We use the information we collect to provide, maintain, and improve our services, to communicate with you, to personalize your experience, and to ensure the security of our platform. This includes sending you updates about our services, responding to your inquiries, analyzing usage patterns to improve our website, and protecting against fraudulent or illegal activity."
    },
    {
      title: "Information Sharing and Disclosure",
      content: "We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with trusted third-party service providers who assist us in operating our website, conducting our business, or servicing you, as long as those parties agree to keep this information confidential."
    },
    {
      title: "Data Security",
      content: "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security."
    },
    {
      title: "Your Rights and Choices",
      content: "You have the right to access, update, or delete your personal information. You can also opt out of certain communications from us. To exercise these rights, please contact us using the information provided below. We will respond to your request within a reasonable timeframe."
    },
    {
      title: "Cookies and Tracking Technologies",
      content: "We use cookies and similar tracking technologies to enhance your experience on our website. These technologies help us remember your preferences, understand how you use our services, and provide personalized content. You can control cookie settings through your browser preferences."
    },
    {
      title: "Third-Party Services",
      content: "Our website may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies before providing any personal information."
    },
    {
      title: "Children's Privacy",
      content: "Our services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately."
    },
    {
      title: "Changes to This Policy",
      content: "We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the 'Last Updated' date. Your continued use of our services after any changes constitutes acceptance of the updated policy."
    },
    {
      title: "International Data Transfers",
      content: "Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and that appropriate safeguards are in place to protect your personal information."
    }
  ];

  const lastUpdated = "Last updated: December 2024";

  return (
    <>
      {/* Hero Section */}
      <PageHero
        title={
          <>
            Privacy{" "}
            <span className="text-isano-gold">Policy</span>
          </>
        }
        description="We are committed to protecting your privacy and ensuring the security of your personal information. This policy explains how we collect, use, and safeguard your data."
      />

      {/* Privacy Content */}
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

          {/* Privacy Sections */}
          <StaggerContainer className="space-y-8">
            {sections.map((section, index) => (
              <StaggerItem key={index} direction="up">
                <motion.div 
                  className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.h2 
                    className="text-xl font-bold mb-4 text-isano-blue"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {section.title}
                  </motion.h2>
                  <motion.p 
                    className="text-gray-700 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {section.content}
                  </motion.p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Contact Information */}
          <motion.div 
            className="mt-16 text-center p-8 bg-gray-50 rounded-2xl"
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
              Questions About Your Privacy?
            </motion.h3>
            <motion.p 
              className="text-gray-600 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              If you have any questions about this privacy policy or how we handle your data, please contact us.
            </motion.p>
            <motion.a
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-isano-blue text-white font-medium rounded-lg hover:bg-isano-blue-dark transition-colors duration-200"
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

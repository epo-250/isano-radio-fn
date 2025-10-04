import React from "react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import StaggerContainer, { StaggerItem } from "../components/StaggerContainer";

export default function Terms() {
  const sections = [
    {
      title: "Acceptance of Terms",
      content: "By accessing and using Urban Radio's website, mobile applications, and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service."
    },
    {
      title: "Use License",
      content: "Permission is granted to temporarily download one copy of the materials (information or software) on Urban Radio's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not: modify or copy the materials; use the materials for any commercial purpose or for any public display; attempt to reverse engineer any software contained on Urban Radio's website; remove any copyright or other proprietary notations from the materials; or transfer the materials to another person or 'mirror' the materials on any other server."
    },
    {
      title: "Disclaimer",
      content: "The materials on Urban Radio's website are provided on an 'as is' basis. Urban Radio makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights."
    },
    {
      title: "Limitations",
      content: "In no event shall Urban Radio or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Urban Radio's website, even if Urban Radio or a Urban Radio authorized representative has been notified orally or in writing of the possibility of such damage."
    },
    {
      title: "Accuracy of Materials",
      content: "The materials appearing on Urban Radio's website could include technical, typographical, or photographic errors. Urban Radio does not warrant that any of the materials on its website are accurate, complete or current. Urban Radio may make changes to the materials contained on its website at any time without notice."
    },
    {
      title: "Links",
      content: "Urban Radio has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Urban Radio of the site. Use of any such linked website is at the user's own risk."
    },
    {
      title: "Modifications",
      content: "Urban Radio may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these Terms and Conditions of Use."
    },
    {
      title: "Governing Law",
      content: "These terms and conditions are governed by and construed in accordance with the laws of Rwanda and you irrevocably submit to the exclusive jurisdiction of the courts in that location."
    }
  ];

  const lastUpdated = "Last updated: December 2024";

  return (
    <>
      {/* Hero Section */}
      <PageHero
        title={
          <>
            Terms of{" "}
            <span className="text-urban-gold">Service</span>
          </>
        }
        description="Please read these terms and conditions carefully before using our services. These terms govern your use of Urban Radio's website, mobile applications, and services."
      />

      {/* Terms Content */}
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

          {/* Terms Sections */}
          <StaggerContainer className="space-y-8">
            {sections.map((section, index) => (
              <StaggerItem key={index} direction="up">
                <motion.div 
                  className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.h2 
                    className="text-xl font-bold mb-4 text-urban-blue"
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
              Questions About These Terms?
            </motion.h3>
            <motion.p 
              className="text-gray-600 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              If you have any questions about these Terms of Service, please contact us.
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

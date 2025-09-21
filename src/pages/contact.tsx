import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import StaggerContainer, { StaggerItem } from "../components/StaggerContainer";
import { useToast } from "../components/ToastContext";
import { formApi } from "../utils/api";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addToast, updateToast } = useToast();

  const departments = [
    {
      name: "General Inquiries",
      email: "info@isanoradio.com",
      phone: "(+250) 784 811 494",
      description: "For general questions about Isano Radio, programming, and community events.",
    },
    {
      name: "Advertising & Sales",
      email: "advertising@isanoradio.com",
      phone: "(+250) 784 811 494",
      description: "Interested in advertising with Isano Radio? Our sales team is here to help.",
    },
    {
      name: "Technical Support",
      email: "tech@isanoradio.com",
      phone: "(+250) 784 811 494",
      description: "Having trouble with our live stream or website? Our tech team can assist.",
    },
    {
      name: "Community Events",
      email: "events@isanoradio.com",
      phone: "(+250) 784 811 494",
      description: "Want to promote your community event? Let us know about it.",
    },
  ];

  const faqs = [
    {
      question: "How can I listen to Isano Radio?",
      answer: "You can listen to Isano Radio live on our website, through our mobile app, or tune in to FM 98.5 in your local area.",
    },
    {
      question: "Can I request a song?",
      answer: "Yes! You can request songs through our website, social media, or by calling our request line at +250 123-4567.",
    },
    {
      question: "How do I advertise with Isano Radio?",
      answer: "Contact our advertising department at advertising@isanoradio.com or call +250 123-4568 to discuss advertising opportunities.",
    },
    {
      question: "Can I submit my music for airplay?",
      answer: "Absolutely! Local artists are welcome to submit their music. Send your tracks to music@isanoradio.com with your contact information.",
    },
    {
      question: "How can I get involved with community events?",
      answer: "We&apos;re always looking for community partners and volunteers. Contact us at events@isanoradio.com to learn more.",
    },
    {
      question: "What are your broadcasting hours?",
      answer: "Isano Radio broadcasts 24/7, providing music, news, and community content around the clock.",
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject || !formData.message.trim()) {
      addToast('Please fill in all required fields', 'error');
      return;
    }

    if (!formData.email.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }

    const toastId = addToast('Sending your message...', 'loading');
    setIsSubmitting(true);

    try {
      // Call the actual contact form submission API
      const contactData = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      };
      
      await formApi.submitContactForm(contactData);
      
      updateToast(toastId, 'Message sent successfully! We\'ll get back to you soon.', 'success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error: unknown) {
      const errorMessage = error && typeof error === 'object' && 'response' in error 
        ? (error.response as { data?: { message?: string } })?.data?.message || 'Failed to send message'
        : 'Failed to send message';
      updateToast(toastId, errorMessage, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <PageHero
        title={
          <>
            Get in{" "}
            <span className="text-urban-gold">Touch</span>
          </>
        }
        description="We'd love to hear from you! Whether you have questions about our programming, want to advertise, or just want to say hello."
      />

      {/* Contact Information */}
      <motion.section 
        className="py-12 sm:py-16 md:py-20 bg-gray-50"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <StaggerItem direction="up">
              <motion.div 
                className="text-center p-4 sm:p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div 
                  className="bg-urban-blue/10 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Phone className="text-urban-blue sm:w-6 sm:h-6" size={20} />
                </motion.div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Call Us</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-1">+250 123-4567</p>
                <p className="text-xs sm:text-sm text-gray-500">Mon-Fri 9AM-6PM</p>
              </motion.div>
            </StaggerItem>
            <StaggerItem direction="up">
              <motion.div 
                className="text-center p-4 sm:p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div 
                  className="bg-urban-blue/10 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Mail className="text-urban-blue sm:w-6 sm:h-6" size={20} />
                </motion.div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Email Us</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-1">info@isanoradio.com</p>
                <p className="text-xs sm:text-sm text-gray-500">We&apos;ll respond within 24 hours</p>
              </motion.div>
            </StaggerItem>
            <StaggerItem direction="up">
              <motion.div 
                className="text-center p-4 sm:p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div 
                  className="bg-urban-blue/10 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <MapPin className="text-urban-blue sm:w-6 sm:h-6" size={20} />
                </motion.div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Visit Us</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-1">123 Radio Street</p>
                <p className="text-xs sm:text-sm text-gray-500">Your City, ST 12345</p>
              </motion.div>
            </StaggerItem>
            <StaggerItem direction="up">
              <motion.div 
                className="text-center p-4 sm:p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div 
                  className="bg-urban-blue/10 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Clock className="text-urban-blue sm:w-6 sm:h-6" size={20} />
                </motion.div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Studio Hours</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-1">24/7 Broadcasting</p>
                <p className="text-xs sm:text-sm text-gray-500">Always on air</p>
              </motion.div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </motion.section>

      {/* Contact Form & Departments */}
      <motion.section 
        className="py-12 sm:py-16 md:py-20 bg-white"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.h2 
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                Send us a Message
              </motion.h2>
              <motion.form 
                className="space-y-4 sm:space-y-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSubmit}
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-urban-blue focus:border-transparent text-sm sm:text-base"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                                      <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-urban-blue focus:border-transparent text-sm sm:text-base"
                      placeholder="your.email@example.com"
                      required
                    />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                                      <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-urban-blue focus:border-transparent text-sm sm:text-base"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="advertising">Advertising</option>
                      <option value="technical">Technical Support</option>
                      <option value="events">Community Events</option>
                      <option value="music">Music Submission</option>
                      <option value="other">Other</option>
                    </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                                      <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-urban-blue focus:border-transparent text-sm sm:text-base resize-none"
                      placeholder="Tell us how we can help you..."
                      required
                    ></textarea>
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center space-x-2 py-3 sm:py-4 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <Send size={18} className="sm:w-5 sm:h-5" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </motion.button>
              </motion.form>
            </motion.div>

            {/* Departments */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.h2 
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                Contact by Department
              </motion.h2>
              <StaggerContainer className="space-y-4 sm:space-y-6">
                {departments.map((dept) => (
                  <StaggerItem key={dept.name} direction="up">
                    <motion.div 
                      className="card p-4 sm:p-6"
                      whileHover={{ y: -3, scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">{dept.name}</h3>
                      <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">{dept.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-xs sm:text-sm">
                          <Mail size={14} className="text-urban-blue" />
                          <a href={`mailto:${dept.email}`} className="text-urban-blue hover:text-urban-blue-dark">
                            {dept.email}
                          </a>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Phone size={14} className="text-urban-blue" />
                          <a href={`tel:${dept.phone}`} className="text-urban-blue hover:text-urban-blue-dark">
                            {dept.phone}
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2 
              className="text-3xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Frequently Asked Questions
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Find quick answers to common questions about Isano Radio.
            </motion.p>
          </motion.div>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <StaggerItem key={index} direction="up">
                <motion.div 
                  className="card p-6"
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </motion.section>
    </>
  );
} 
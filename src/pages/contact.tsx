import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Headphones, Radio, Building, Music } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiry: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      primary: "+250796911995",
      secondary: "Request Line",
      color: "from-isano-blue to-isano-blue-dark"
    },
    {
      icon: Mail,
      title: "Email Us",
      primary: "info@isanoradio.rw",
      secondary: "24hr Response Time",
      color: "from-isano-gold to-isano-gold-dark"
    },
    {
      icon: MapPin,
      title: "Find Us",
      primary: "Gisenyi, Rwanda",
      secondary: "Broadcasting House",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Radio,
      title: "On Air",
      primary: "92.0 FM",
      secondary: "24/7 Live",
      color: "from-green-500 to-green-600"
    },
  ];

  const inquiryTypes = [
    {
      title: "Advertising & Sponsorship",
      description: "Reach 500K+ listeners with tailored advertising packages and sponsorship opportunities",
      email: "info@isanoradio.rw",
      phone: "+250788486744",
      icon: MessageSquare,
      gradient: "from-isano-blue to-isano-blue-dark"
    },
    {
      title: "On-Air Requests & Dedications",
      description: "Send shoutouts, dedicate songs, or request your favorite tracks during live shows",
      email: "requests@isanoradio.rw",
      phone: "+250796911995",
      icon: Headphones,
      gradient: "from-isano-gold to-isano-gold-dark"
    },
    {
      title: "Artist Submissions",
      description: "Submit your music for airplay consideration. We support local talent and emerging artists",
      email: "info@isanoradio.rw",
      phone: "+250788579670",
      icon: Music,
      gradient: "from-pink-500 to-pink-600"
    },
    {
      title: "Partnerships & Collaborations",
      description: "Explore event partnerships, brand collaborations, and community initiatives with Isano Radio",
      email: "info@isanoradio.rw",
      phone: "+250788486744",
      icon: Building,
      gradient: "from-purple-500 to-purple-600"
    },
  ];

  const commonQuestions = [
    {
      q: "What's the best way to reach Isano Radio?",
      a: "For fastest response, call our main line at +250796911995 during business hours (9AM-6PM). For non-urgent matters, email hello@isanoradio.rw"
    },
    {
      q: "How do I request a song on air?",
      a: "Call our request line at +250788486744, send a WhatsApp message, or use our social media platforms. Requests are taken during live shows."
    },
    {
      q: "Can I advertise my business on Isano Radio?",
      a: "Yes! Contact info@isanoradio.rw or call +250788486744. We offer various packages from spot ads to sponsored segments."
    },
    {
      q: "How do I submit my music for airplay?",
      a: "Send your tracks to music@isanoradio.rw with your artist bio and contact details. Our music team reviews all submissions."
    },
    {
      q: "Do you cover events or sponsor community activities?",
      a: "Absolutely! We love supporting local events. Contact partnerships@isanoradio.rw to discuss event coverage and sponsorship opportunities."
    },
    {
      q: "Where can I listen to Isano Radio?",
      a: "Tune to 92.0 FM across Rwanda, stream live on our website, or download our mobile app, Radio Garden app, We're available 24/7 wherever you are."
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.inquiry || !formData.message.trim()) {
      setSubmitStatus('error');
      return;
    }

    if (!formData.email.includes('@')) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiry: '',
        message: ''
      });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-isano-blue-dark via-isano-blue to-isano-blue-dark text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-isano-gold rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-isano-blue rounded-full filter blur-3xl animate-pulse delay-700"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">
              Get in <span className="text-isano-gold">Touch</span>
            </h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
               We&apos;d love to hear from you! Whether you have questions about our programming, want to advertise, or just want to say hello.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <method.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-lg text-gray-700 font-semibold mb-1">{method.primary}</p>
                <p className="text-sm text-gray-500">{method.secondary}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-10 shadow-xl">
                <h2 className="text-4xl font-black text-gray-900 mb-3">Send a Message</h2>
                 <p className="text-gray-600 mb-8">Fill out the form below and we&apos;ll get back to you within 24 hours</p>
                
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-all duration-300"
                        placeholder="+250 XXX XXX XXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Type of Inquiry *
                    </label>
                    <select
                      name="inquiry"
                      value={formData.inquiry}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Choose an option</option>
                      <option value="advertising">Advertising & Sponsorship</option>
                      <option value="requests">Song Requests & Dedications</option>
                      <option value="music">Artist Music Submission</option>
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="general">General Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Tell us how we can help you..."
                    ></textarea>
                  </div>

                  {submitStatus === 'success' && (
                    <div className="bg-green-50 border-2 border-green-500 text-green-700 px-6 py-4 rounded-xl">
                       Message sent successfully! We&apos;ll get back to you soon.
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="bg-red-50 border-2 border-red-500 text-red-700 px-6 py-4 rounded-xl">
                      Please fill in all required fields correctly.
                    </div>
                  )}

                  <motion.button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-isano-blue to-isano-blue-dark text-white font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send size={20} />
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Info Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h3 className="text-2xl font-black text-gray-900 mb-6">Studio Hours</h3>
                <div className="bg-gradient-to-br from-isano-gold to-isano-gold-dark rounded-2xl p-8 text-white shadow-xl">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-6 h-6" />
                      <div>
                        <p className="font-bold text-lg">Broadcasting</p>
                        <p className="text-yellow-100">24/7 - Always Live</p>
                      </div>
                    </div>
                    <div className="border-t border-white/20 pt-4">
                      <div className="flex items-center gap-3">
                        <Building className="w-6 h-6" />
                        <div>
                          <p className="font-bold text-lg">Office Hours</p>
                          <p className="text-yellow-100">Mon-Fri: 9AM - 6PM</p>
                          <p className="text-yellow-100">Sat: 10AM - 4PM</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-black text-gray-900 mb-6">Quick Links</h3>
                <div className="space-y-3">
                  {['Listen Live', 'Show Schedule', 'Request a Song', 'Advertise With Us'].map((link, i) => (
                    <motion.a
                      key={i}
                      href="#"
                      whileHover={{ x: 8 }}
                      className="block bg-white rounded-xl p-4 shadow-md hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-isano-blue"
                    >
                      <span className="font-semibold text-gray-900">{link}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Inquiry Types */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              How Can We Help?
            </h2>
            <p className="text-xl text-gray-600">
              Choose the department that best fits your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {inquiryTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${type.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                  <type.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{type.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{type.description}</p>
                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <a href={`mailto:${type.email}`} className="flex items-center gap-2 text-isano-blue hover:text-isano-blue-dark transition-colors">
                    <Mail size={16} />
                    <span className="font-medium">{type.email}</span>
                  </a>
                  <a href={`tel:${type.phone}`} className="flex items-center gap-2 text-isano-blue hover:text-isano-blue-dark transition-colors">
                    <Phone size={16} />
                    <span className="font-medium">{type.phone}</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              Common Questions
            </h2>
            <p className="text-xl text-gray-600">
              Quick answers to help you connect with us faster
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {commonQuestions.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">{item.q}</h3>
                <p className="text-gray-600 leading-relaxed">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
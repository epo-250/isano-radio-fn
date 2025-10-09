import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Sparkles,
  Users,
  Zap,
  CheckCircle,
  Send,
  Radio,
  Download,
  BarChart3,
  Clock,
  MapPin,
  ArrowRight,
  Phone,
  Mail,
  Building2
} from "lucide-react";
import { AdvertisePageSchema } from "../components/StructuredData";
import { useToast } from "../components/ToastContext";
import { formApi } from "../utils/api";

const AdvertisePage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    budget: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { addToast, updateToast } = useToast();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.company.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.budget || !formData.message.trim()) {
      addToast('Please fill in all required fields', 'error');
      return;
    }

    if (!formData.email.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }

    const toastId = addToast('Submitting your advertising inquiry...', 'loading');
    setIsSubmitting(true);
    
    try {
      await formApi.submitAdvertisingInquiry(formData);
      
      updateToast(toastId, 'Thank you! We\'ve received your inquiry and will contact you within 24 hours.', 'success');
      setIsSubmitted(true);
      
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        budget: "",
        message: "",
      });
      
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error: unknown) {
      const errorMessage = error && typeof error === 'object' && 'response' in error 
        ? (error.response as { data?: { message?: string } })?.data?.message || 'Failed to submit advertising inquiry'
        : 'Failed to submit advertising inquiry';
      updateToast(toastId, errorMessage, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };


  const impactStats = [
    { 
      icon: Users, 
      number: "50K+", 
      label: "Daily Active Listeners",
      color: "text-blue-600",
      bg: "bg-blue-100"
    },
    {
      icon: MapPin,
      number: "85%", 
      label: "Local Market Reach",
      color: "text-green-600",
      bg: "bg-green-100"
    },
    { 
      icon: BarChart3, 
      number: "3.2x", 
      label: "Average ROI",
      color: "text-purple-600",
      bg: "bg-purple-100"
    },
    { 
      icon: Clock, 
      number: "24/7", 
      label: "Broadcasting",
      color: "text-amber-600",
      bg: "bg-amber-100"
    }
  ];


  const reasons = [
    {
      icon: Sparkles,
      title: "Premium Audience Quality",
      description: "Reach engaged, high-value listeners who trust our brand and content.",
      color: "text-yellow-600"
    },
    {
      icon: MapPin,
      title: "Hyper-Local Targeting",
      description: "Connect with Kigali residents and surrounding communities effectively.",
      color: "text-red-600"
    },
    {
      icon: Zap,
      title: "Instant Brand Recognition",
      description: "Voice creates emotional connections that visual ads struggle to match.",
      color: "text-blue-600"
    },
    {
      icon: BarChart3,
      title: "Measurable Results",
      description: "Track campaign performance with our comprehensive analytics dashboard.",
      color: "text-green-600"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <AdvertisePageSchema />
      
      {/* Hero Section - Modern Split Design */}
      <section className="relative overflow-hidden bg-gradient-to-br from-isano-blue via-blue-700 to-isano-blue-dark py-20 md:py-32">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-isano-gold rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
          <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-isano-gold/20 backdrop-blur-sm border border-isano-gold/30 rounded-full px-4 py-2 mb-6"
              >
                <Sparkles className="w-4 h-4 text-isano-gold" fill="currentColor" />
                <span className="text-sm font-semibold text-white">Rwanda&apos;s #1 Radio Station</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Amplify Your Brand&apos;s Voice
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Reach 50,000+ engaged listeners daily with radio advertising that delivers real results. 
                From local businesses to national brands, we help you connect with your audience.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 bg-isano-gold hover:bg-isano-gold-light text-gray-900 font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all"
                >
                  <Sparkles className="w-5 h-5" />
                  Get Started Today
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white text-white font-bold px-8 py-4 rounded-xl transition-all"
                >
                  <Phone className="w-5 h-5" />
                  Talk to Sales
                  <ArrowRight className="w-5 h-5" />
                </motion.a>
              </div>

              {/* Quick Contact Info */}
              <div className="flex flex-wrap gap-6 text-white/90">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+250 784 811 494</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">ads@isanoradiofm.com</span>
                </div>
            </div>
          </motion.div>
          
            {/* Right Content - Floating Card */}
          <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
              <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-isano-gold to-amber-500 rounded-xl flex items-center justify-center">
                    <Radio className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Get Started Today</h3>
                    <p className="text-sm text-gray-600">Download our media kit</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Comprehensive rate card</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Audience demographics</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Success case studies</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Production guidelines</span>
                  </div>
                </div>

                <motion.a
                  href="/docs/UR-Rate-Card.pdf"
                  download="Isano-Radio-Rate-Card.pdf"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-isano-blue to-blue-700 hover:from-isano-blue-dark hover:to-blue-800 text-white font-bold py-4 rounded-xl shadow-lg transition-all"
                >
                  <Download className="w-5 h-5" />
                  Download Media Kit (PDF)
                </motion.a>

                <p className="text-xs text-gray-500 text-center mt-4">
                  250 KB • Updated May 2025
                </p>
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl shadow-xl p-4 text-center"
              >
                <div className="text-2xl font-bold">50K+</div>
                <div className="text-xs">Daily Listeners</div>
              </motion.div>
            </motion.div>
            </div>
        </div>
      </section>

      {/* Impact Stats Bar */}
      <section className="py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className={`w-14 h-14 ${stat.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
                <div>
                  <div className={`text-2xl md:text-3xl font-bold ${stat.color}`}>
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                  {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-isano-blue/10 text-isano-blue px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Why Partner With Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Radio Advertising That Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine traditional reach with modern analytics to deliver campaigns that drive real business growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 hover:border-isano-blue hover:shadow-xl transition-all"
              >
                <div className={`w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-md`}>
                  <reason.icon className={`w-7 h-7 ${reason.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Contact Form Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-isano-blue to-blue-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-isano-gold rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-300 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Let&apos;s Start Your Campaign
            </h2>
            <p className="text-xl text-blue-100">
              Tell us about your business and we&apos;ll craft a custom advertising strategy for you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
          >
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border-2 border-green-500 rounded-2xl p-6 mb-8 flex items-center gap-4"
              >
                <CheckCircle size={32} className="text-green-600 flex-shrink-0" />
                <div>
                  <p className="text-green-900 font-bold text-lg mb-1">
                    Thank You! We&apos;ve Got Your Message
                  </p>
                  <p className="text-green-700">
                    Our advertising team will contact you within 24 hours with a custom proposal.
                  </p>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-isano-blue/20 focus:border-isano-blue transition-all text-gray-900 placeholder-gray-400"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-bold text-gray-900 mb-2">
                    Company Name *
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                      className="w-full pl-12 pr-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-isano-blue/20 focus:border-isano-blue transition-all text-gray-900 placeholder-gray-400"
                      placeholder="Your Company Ltd"
                  />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                      className="w-full pl-12 pr-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-isano-blue/20 focus:border-isano-blue transition-all text-gray-900 placeholder-gray-400"
                      placeholder="john@company.com"
                  />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-900 mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                      className="w-full pl-12 pr-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-isano-blue/20 focus:border-isano-blue transition-all text-gray-900 placeholder-gray-400"
                      placeholder="+250 780 000 000"
                  />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-bold text-gray-900 mb-2">
                  Monthly Advertising Budget *
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-isano-blue/20 focus:border-isano-blue transition-all text-gray-900"
                >
                  <option value="">Select your budget range</option>
                  <option value="under-500">Under RWF 650,000</option>
                  <option value="500-1000">RWF 650,000 - RWF 1,300,000</option>
                  <option value="1000-2500">RWF 1,300,000 - RWF 3,250,000</option>
                  <option value="2500-5000">RWF 3,250,000 - RWF 6,500,000</option>
                  <option value="over-5000">Over RWF 6,500,000</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-2">
                  Tell Us About Your Goals *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-isano-blue/20 focus:border-isano-blue transition-all resize-none text-gray-900 placeholder-gray-400"
                  placeholder="Tell us about your business, target audience, campaign objectives, and any specific requirements..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-isano-gold to-amber-500 hover:from-amber-500 hover:to-isano-gold text-gray-900 font-bold py-5 rounded-xl shadow-xl hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-3 border-gray-900"></div>
                    <span>Sending Your Request...</span>
                  </>
                ) : (
                  <>
                    <Send size={22} />
                    <span>Get Your Custom Proposal</span>
                    <ArrowRight size={22} />
                  </>
                )}
              </motion.button>

              <p className="text-sm text-gray-600 text-center">
                By submitting this form, you agree to be contacted by our advertising team. 
                We typically respond within 24 hours.
              </p>
            </form>
          </motion.div>

          {/* Additional Contact Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 text-center"
          >
            <p className="text-white mb-6">Prefer to talk directly? We&apos;d love to hear from you!</p>
            <div className="flex flex-wrap justify-center gap-6 text-white">
              <a href="tel:+250784811494" className="flex items-center gap-2 hover:text-isano-gold transition-colors">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">+250 784 811 494</span>
              </a>
              <a href="mailto:ads@isanoradiofm.com" className="flex items-center gap-2 hover:text-isano-gold transition-colors">
                <Mail className="w-5 h-5" />
                <span className="font-semibold">ads@isanoradiofm.com</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AdvertisePage; 

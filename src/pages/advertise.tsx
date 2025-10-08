import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Megaphone, 
  Users, 
  TrendingUp, 
  Target, 
  CheckCircle, 
  Send,
  Radio,
  Download,
  FileText
} from "lucide-react";
import { AdvertisePageSchema } from "../components/StructuredData";
import PageHero from "../components/PageHero";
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
      // Call the actual advertising inquiry API
      await formApi.submitAdvertisingInquiry(formData);
      
      updateToast(toastId, 'Thank you! We\'ve received your inquiry and will contact you within 24 hours.', 'success');
      setIsSubmitted(true);
      
      // Reset form
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        budget: "",
        message: "",
      });
      
      // Reset success message after 5 seconds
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


  const benefits = [
    {
      icon: Users,
      title: "Reach Your Target Audience",
      description: "Connect with thousands of engaged listeners in your local community."
    },
    {
      icon: TrendingUp,
      title: "Proven Results",
      description: "Our advertisers see an average 3x return on their radio advertising investment."
    },
    {
      icon: Target,
      title: "Precise Targeting",
      description: "Target specific demographics, time slots, and geographic areas."
    },
    {
      icon: Radio,
      title: "Trusted Medium",
      description: "Radio is one of the most trusted advertising mediums with high engagement."
    }
  ];

  const stats = [
    { number: "50K+", label: "Daily Listeners" },
    { number: "85%", label: "Local Reach" },
    { number: "3x", label: "Average ROI" },
    { number: "24/7", label: "Broadcast Coverage" },
  ];

  return (
    <div className="min-h-screen">
      {/* SEO Structured Data */}
      <AdvertisePageSchema />
      
      {/* Hero Section */}
      <PageHero
        title="Advertise on Isano Radio"
        description="Reach thousands of engaged listeners in your community. Download our comprehensive rate card to explore advertising opportunities and connect with your target audience."
        background="blue"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center mt-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-secondary text-lg px-8 py-4">
                Get Started Today
              </button>
              <button className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-isano-blue">
                View Media Kit
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8 border border-white/20">
              <div className="text-center">
                <Megaphone size={80} className="mx-auto mb-6 text-isano-gold" />
                <h3 className="text-2xl font-bold mb-4">Why Choose Radio?</h3>
                <div className="space-y-4 text-left">
                  <div className="flex items-center space-x-3">
                    <CheckCircle size={20} className="text-isano-gold" />
                    <span>High engagement rates</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle size={20} className="text-isano-gold" />
                    <span>Local community reach</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle size={20} className="text-isano-gold" />
                    <span>Cost-effective advertising</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle size={20} className="text-isano-gold" />
                    <span>Trusted medium</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </PageHero>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold mb-2 text-isano-blue">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Advertise with Isano Radio?
            </h2>
            <p className="text-xl text-gray-600 max-w-6xl mx-auto">
              Radio advertising offers unique advantages that digital platforms can&apos;t match. 
              Here&apos;s why businesses choose Isano Radio for their advertising needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-6 text-center"
              >
                <benefit.icon size={48} className="mx-auto mb-4 text-isano-blue" />
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rate Card Download Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Download Our Rate Card
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get detailed information about our advertising packages, pricing, and available time slots. 
              Download our comprehensive rate card to explore all advertising opportunities.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center"
          >
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-isano-blue/10 rounded-full mb-6">
                <FileText size={40} className="text-isano-blue" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Isano Radio Rate Card 2024
              </h3>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Our comprehensive rate card includes detailed pricing for all advertising packages, 
                time slot availability, special promotions, and contact information for our sales team.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="/docs/UR-Rate-Card.pdf"
                download="UR-Rate-Card.pdf"
                className="inline-flex items-center space-x-3 bg-isano-blue hover:bg-[#2378B0] text-white font-semibold px-8 py-4 rounded-xl transition-colors duration-200 shadow-lg hover:shadow-xl"
              >
                <Download size={20} />
                <span>Download Rate Card (PDF)</span>
              </a>
              
              <div className="text-sm text-gray-500">
                <p>File size: ~250 KB</p>
                <p>Last updated: May 2025</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Need help understanding our rates? Contact our advertising team for a personalized consultation.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600">
              Contact our advertising team for a customized quote and strategy session.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card p-8"
          >
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center space-x-3"
              >
                <CheckCircle size={20} className="text-green-600" />
                <p className="text-green-800 font-medium">
                  Thank you! We&apos;ve received your inquiry and will contact you within 24 hours.
                </p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-colors"
                    placeholder="Your company name"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-colors"
                    placeholder="your.email@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-colors"
                    placeholder="(250) 1234-5678"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Budget *
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-colors"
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
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Tell us about your advertising goals
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-isano-blue focus:border-transparent transition-colors resize-none"
                  placeholder="Describe your business, target audience, and advertising objectives..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center space-x-2 text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Get Your Custom Quote</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default AdvertisePage; 

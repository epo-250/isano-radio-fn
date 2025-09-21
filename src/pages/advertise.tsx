import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Megaphone, 
  Users, 
  TrendingUp, 
  Target, 
  CheckCircle, 
  Star,
  Send,
  Radio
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

  const advertisingPackages = [
    {
      name: "Starter",
      price: "RWF 389,000",
      period: "per month",
      description: "Perfect for small businesses getting started with radio advertising",
      features: [
        "30-second spots",
        "Morning drive time (6AM-9AM)",
        "50 spots per month",
        "Basic targeting",
        "Performance report",
        "Social media mention"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "RWF 779,000",
      period: "per month",
      description: "Our most popular package for growing businesses",
      features: [
        "30 & 60-second spots",
        "Prime time slots (6AM-6PM)",
        "100 spots per month",
        "Advanced targeting",
        "Detailed analytics",
        "Social media campaign",
        "Website banner placement",
        "Monthly consultation"
      ],
      popular: true
    },
    {
      name: "Premium",
      price: "RWF 1,299,000",
      period: "per month",
      description: "Maximum exposure for established businesses",
      features: [
        "30, 60 & 120-second spots",
        "All time slots available",
        "200 spots per month",
        "Premium targeting",
        "Comprehensive analytics",
        "Full social media campaign",
        "Website & app placement",
        "Weekly consultation",
        "Custom jingle production",
        "Event sponsorship opportunities"
      ],
      popular: false
    }
  ];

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
        description="Reach thousands of engaged listeners in your community. Our proven advertising solutions help businesses grow and connect with their target audience."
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
              <button className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-urban-blue">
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
                <Megaphone size={80} className="mx-auto mb-6 text-urban-gold" />
                <h3 className="text-2xl font-bold mb-4">Why Choose Radio?</h3>
                <div className="space-y-4 text-left">
                  <div className="flex items-center space-x-3">
                    <CheckCircle size={20} className="text-urban-gold" />
                    <span>High engagement rates</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle size={20} className="text-urban-gold" />
                    <span>Local community reach</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle size={20} className="text-urban-gold" />
                    <span>Cost-effective advertising</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle size={20} className="text-urban-gold" />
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
                <div className="text-3xl md:text-4xl font-bold mb-2 text-urban-blue">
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
                <benefit.icon size={48} className="mx-auto mb-4 text-urban-blue" />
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

      {/* Pricing Packages */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Advertising Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-6xl mx-auto">
              Choose the perfect advertising package for your business. All packages include 
              professional production and detailed performance analytics.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {advertisingPackages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`card p-8 relative ${pkg.popular ? 'ring-2 ring-urban-gold' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-urban-gold text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {pkg.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-urban-blue">{pkg.price}</span>
                    <span className="text-gray-600">/{pkg.period}</span>
                  </div>
                  <p className="text-gray-600">
                    {pkg.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center space-x-3">
                      <CheckCircle size={20} className="text-urban-blue flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className="w-full btn-primary"
                >
                  Choose {pkg.name}
                </button>
              </motion.div>
            ))}
          </div>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-urban-blue focus:border-transparent transition-colors"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-urban-blue focus:border-transparent transition-colors"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-urban-blue focus:border-transparent transition-colors"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-urban-blue focus:border-transparent transition-colors"
                    placeholder="(555) 123-4567"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-urban-blue focus:border-transparent transition-colors"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-urban-blue focus:border-transparent transition-colors resize-none"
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

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              What Our Advertisers Say
            </h2>
            <p className="text-xl text-gray-300">
              Don&apos;t just take our word for it - hear from businesses that have grown with Isano Radio.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Santos",
                company: "Santos Auto Repair",
                content: "Advertising on Isano Radio helped us increase our customer base by 40% in just 6 months. The local reach is incredible!",
                rating: 5,
              },
              {
                name: "John Davis",
                company: "Davis Real Estate",
                content: "The team at Isano Radio really understands our market. Our listings get more views and we&apos;ve closed more deals since starting our campaign.",
                rating: 5,
              },
              {
                name: "Lisa Chen",
                company: "Chen&apos;s Restaurant",
                content: "Our weekend specials are now packed thanks to Isano Radio advertising. The ROI has been fantastic for our business.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-800 rounded-xl p-6"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-urban-gold fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">&ldquo;{testimonial.content}&rdquo;</p>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdvertisePage; 
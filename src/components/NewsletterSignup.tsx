import { useState } from 'react';
import { motion } from 'framer-motion';
import { SendHorizontal } from 'lucide-react';
import { useToast } from './ToastContext';
import { formApi } from '../utils/api';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addToast, updateToast } = useToast();

  const handleSubmit = async () => {
    if (!email.trim()) {
      addToast('Please enter your email address', 'error');
      return;
    }

    if (!email.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }

    const toastId = addToast('Subscribing to newsletter...', 'loading');
    setIsSubmitting(true);

    try {
      // Call the actual newsletter subscription API
      await formApi.subscribeToNewsletter({ email: email.trim() });
      
      updateToast(toastId, 'Successfully subscribed to newsletter!', 'success');
      setEmail('');
    } catch (error: unknown) {
      const errorMessage = error && typeof error === 'object' && 'response' in error 
        ? (error.response as { data?: { message?: string } })?.data?.message || 'Failed to subscribe to newsletter'
        : 'Failed to subscribe to newsletter';
      updateToast(toastId, errorMessage, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      className="bg-isano-blue rounded-2xl p-6 sm:p-8 text-white max-w-6xl mx-auto"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sm:gap-6">
        <motion.div 
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Exclusive updates and more</h2>
          <p className="text-blue-100 text-sm sm:text-base">Subscribe to our Newsletter</p>
        </motion.div>

        <motion.div 
          className="w-full md:w-auto"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex w-full md:w-auto items-center gap-2 sm:gap-3">
            <input
              type="email"
              placeholder="Your e-mail........."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 md:flex-none px-4 py-2 text-gray-700 bg-white rounded-full border-none outline-none placeholder-gray-400 h-10 min-w-0 md:min-w-80"
            />
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-isano-gold hover:bg-isano-gold-dark text-isano-blue rounded-full transition-colors duration-200 flex-shrink-0 h-10 w-10 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Subscribe"
            >
              <SendHorizontal size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

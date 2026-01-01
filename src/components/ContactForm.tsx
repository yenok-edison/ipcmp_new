import { useState, FormEvent } from 'react';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from "emailjs-com";

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  instrument: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    instrument: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Full name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        if (value.trim().length > 50) return 'Name must not exceed 50 characters';
        if (!/^[a-zA-Z\s'-]+$/.test(value)) return 'Name contains invalid characters';
        return undefined;

      case 'phone':
        if (!value.trim()) return 'Phone number is required';
        const phoneRegex = /^[\d\s()+-]+$/;
        if (!phoneRegex.test(value)) return 'Please enter a valid phone number';
        const digitsOnly = value.replace(/\D/g, '');
        if (digitsOnly.length < 10) return 'Phone number must be at least 10 digits';
        return undefined;

      case 'email':
        if (!value.trim()) return 'Email address is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email address';
        return undefined;

      default:
        return undefined;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === 'message' && value.length > 500) return;

    setFormData(prev => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const newErrors: FormErrors = {
      fullName: validateField('fullName', formData.fullName),
      phone: validateField('phone', formData.phone),
      email: validateField('email', formData.email)
    };

    setErrors(newErrors);
    setTouched({
      fullName: true,
      phone: true,
      email: true
    });

    if (Object.values(newErrors).some(error => error !== undefined)) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      const response = await fetch(import.meta.env.VITE_SHEET_LINK,
        {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            timestamp: new Date().toISOString(),
            fullName: formData.fullName,
            phone: formData.phone,
            email: formData.email,
            instrument: formData.instrument || 'Not specified',
            message: formData.message || 'No message provided',
            source: 'Website Contact Form'
          })
        }
      );

      setSubmitStatus('success');
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        instrument: '',
        message: ''
      });
      setTouched({});
      setErrors({});

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } 
     catch (error) {
      console.error("Email error:", error);
      setSubmitStatus("error");
    // } catch (error) {
    //   console.error('Form submission error:', error);
    //   setSubmitStatus('error');

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = !errors.fullName && !errors.phone && !errors.email &&
                      formData.fullName && formData.phone && formData.email;

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div>
        <label htmlFor="fullName" className="block text-sm font-semibold text-charcoal-900 mb-2">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 ${
            touched.fullName && errors.fullName
              ? 'border-red-500 focus:border-red-500'
              : 'border-gray-300 focus:border-yellow-400'
          }`}
          placeholder="John Doe"
          aria-required="true"
          aria-invalid={touched.fullName && !!errors.fullName}
          aria-describedby={touched.fullName && errors.fullName ? 'fullName-error' : undefined}
        />
        {touched.fullName && errors.fullName && (
          <p id="fullName-error" className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <AlertCircle className="w-4 h-4" />
            {errors.fullName}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-charcoal-900 mb-2">
          Phone Number <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 ${
            touched.phone && errors.phone
              ? 'border-red-500 focus:border-red-500'
              : 'border-gray-300 focus:border-yellow-400'
          }`}
          placeholder="+1 (555) 123-4567"
          aria-required="true"
          aria-invalid={touched.phone && !!errors.phone}
          aria-describedby={touched.phone && errors.phone ? 'phone-error' : undefined}
        />
        {touched.phone && errors.phone && (
          <p id="phone-error" className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <AlertCircle className="w-4 h-4" />
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-charcoal-900 mb-2">
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 ${
            touched.email && errors.email
              ? 'border-red-500 focus:border-red-500'
              : 'border-gray-300 focus:border-yellow-400'
          }`}
          placeholder="john@example.com"
          aria-required="true"
          aria-invalid={touched.email && !!errors.email}
          aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
        />
        {touched.email && errors.email && (
          <p id="email-error" className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <AlertCircle className="w-4 h-4" />
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="instrument" className="block text-sm font-semibold text-charcoal-900 mb-2">
          Instrument of Interest
        </label>
        <select
          id="instrument"
          name="instrument"
          value={formData.instrument}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-300"
        >
          <option value="">Select an instrument</option>
          <option value="Piano">Piano</option>
          <option value="Violin">Violin</option>
          <option value="Vocal">Vocal</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-charcoal-900 mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-300 resize-none"
          placeholder="Tell us about your musical goals and experience..."
          maxLength={500}
        />
        <p className="mt-1 text-sm text-gray-500 text-right">
          {formData.message.length}/500 characters
        </p>
      </div>

      {submitStatus === 'success' && (
        <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4 flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-green-900">Message sent successfully!</p>
            <p className="text-sm text-green-700 mt-1">
              Thank you for your interest. We'll contact you within 24 hours.
            </p>
          </div>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900">Submission failed</p>
            <p className="text-sm text-red-700 mt-1">
              Please try again or contact us directly at info@IPCMP.com
            </p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={!isFormValid || isSubmitting}
        className={`w-full py-4 px-6 rounded-lg font-semibold text-charcoal-900 transition-all duration-300 flex items-center justify-center gap-2 ${
          !isFormValid || isSubmitting
            ? 'bg-gray-300 cursor-not-allowed'
            : 'bg-yellow-400 hover:bg-yellow-500 hover:shadow-lg hover:-translate-y-0.5'
        }`}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}

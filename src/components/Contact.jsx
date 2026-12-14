import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { emailjsConfig, personalInfo, socialLinks } from '../data/portfolioData';

const Contact = () => {
  const ref = useRef(null);
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Parallax translation for the big text
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "30%"]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return; // Prevent duplicate submissions

    setStatus('sending');

    const form = formRef.current;
    const firstName = form.querySelector('#firstName')?.value || '';
    const lastName = form.querySelector('#lastName')?.value || '';
    const email = form.querySelector('#email')?.value || '';
    const message = form.querySelector('#message')?.value || '';
    const projectType = form.querySelector('#projectType')?.value || 'Not specified';
    const budget = form.querySelector('#budget')?.value || 'Not specified';
    const timeline = form.querySelector('#timeline')?.value || 'Not specified';

    // Validate inputs
    if (!firstName.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    // Check if EmailJS is configured (checking both placeholder values and falsy states)
    const isConfigured = 
      emailjsConfig.serviceId && 
      emailjsConfig.serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
      emailjsConfig.templateId && 
      emailjsConfig.templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
      emailjsConfig.publicKey && 
      emailjsConfig.publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY';

    if (!isConfigured) {
      // EmailJS not configured — fallback to prefilled mailto
      const mailtoLink = `mailto:${personalInfo.emails.primary}?subject=${encodeURIComponent(`Project inquiry: ${projectType} — ${firstName} ${lastName}`)}&body=${encodeURIComponent(`From: ${firstName} ${lastName}\nEmail: ${email}\nProject type: ${projectType}\nBudget: ${budget}\nTimeline: ${timeline}\n\n${message}`)}`;
      window.open(mailtoLink, '_blank');
      setStatus('success');
      formRef.current.reset();
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    // EmailJS integration
    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formRef.current,
        emailjsConfig.publicKey
      );
      setStatus('success');
      formRef.current.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
    }

    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section ref={ref} id="contact" className="bg-ink w-full relative overflow-hidden pt-24 pb-0">
      {/* Oversized display word, parallaxed */}
      <motion.div
        style={{ y }}
        className="absolute top-0 left-0 w-full flex justify-center overflow-hidden pointer-events-none z-0 pt-10"
      >
        <h1 className="font-display text-[22vw] leading-[0.8] text-paper/[0.06] select-none whitespace-nowrap">
          Get in touch
        </h1>
      </motion.div>

      {/* Form */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12">
        <div
          data-aos="fade-up"
          className="w-full text-paper flex flex-col justify-between"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start gap-8 mb-14 border-b border-rule-dark pb-6">
            <div className="eyebrow text-paper/45">
              09 — Start a project
            </div>
            {/* LinkedIn Quick Link */}
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-paper/30 px-4 py-2 text-[0.72rem] font-semibold tracking-wide text-paper hover:bg-paper hover:text-ink transition-colors duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              Message on LinkedIn
            </a>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-12 md:gap-16 w-full">
            <div className="flex flex-col md:flex-row gap-12 md:gap-20 w-full">
              {/* Left Column */}
              <div className="flex-1 flex flex-col gap-10">
                <div className="relative">
                  <input 
                    type="text" 
                    id="firstName" 
                    name="first_name"
                    placeholder="First Name" 
                    required
                    className="w-full bg-transparent border-b border-paper/25 pb-3 text-lg focus:outline-none focus:border-accent-lt transition-colors placeholder-paper/45 font-normal rounded-none"
                  />
                </div>
                <div className="relative">
                  <input 
                    type="text" 
                    id="lastName" 
                    name="last_name"
                    placeholder="Last Name" 
                    className="w-full bg-transparent border-b border-paper/25 pb-3 text-lg focus:outline-none focus:border-accent-lt transition-colors placeholder-paper/45 font-normal rounded-none"
                  />
                </div>
                <div className="relative">
                  <input 
                    type="email" 
                    id="email" 
                    name="user_email"
                    placeholder="Email" 
                    required
                    className="w-full bg-transparent border-b border-paper/25 pb-3 text-lg focus:outline-none focus:border-accent-lt transition-colors placeholder-paper/45 font-normal rounded-none"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="flex-1 flex flex-col">
                <div className="relative h-full flex flex-col">
                  <textarea 
                    id="message" 
                    name="message"
                    placeholder="Tell me about your idea — what it should do and who it is for" 
                    required
                    className="w-full h-full min-h-[120px] bg-transparent border-b border-paper/25 pb-3 text-lg focus:outline-none focus:border-accent-lt transition-colors placeholder-paper/45 font-normal resize-none rounded-none"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Project details — helps me reply with a useful answer, not a questionnaire */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full">
              <select id="projectType" name="project_type" defaultValue="" className="w-full bg-transparent border-b border-paper/25 pb-3 text-base focus:outline-none focus:border-accent-lt transition-colors text-paper/80 rounded-none cursor-pointer">
                <option value="" className="text-ink">What do you need?</option>
                <option className="text-ink">AI chatbot over my documents (RAG)</option>
                <option className="text-ink">SaaS / web-app MVP</option>
                <option className="text-ink">Secure document workflow</option>
                <option className="text-ink">Something else</option>
              </select>
              <select id="budget" name="budget" defaultValue="" className="w-full bg-transparent border-b border-paper/25 pb-3 text-base focus:outline-none focus:border-accent-lt transition-colors text-paper/80 rounded-none cursor-pointer">
                <option value="" className="text-ink">Budget range (optional)</option>
                <option className="text-ink">Under $500</option>
                <option className="text-ink">$500 – $1,500</option>
                <option className="text-ink">$1,500 – $5,000</option>
                <option className="text-ink">$5,000+</option>
                <option className="text-ink">Not sure yet</option>
              </select>
              <select id="timeline" name="timeline" defaultValue="" className="w-full bg-transparent border-b border-paper/25 pb-3 text-base focus:outline-none focus:border-accent-lt transition-colors text-paper/80 rounded-none cursor-pointer">
                <option value="" className="text-ink">Timeline (optional)</option>
                <option className="text-ink">As soon as possible</option>
                <option className="text-ink">Within a month</option>
                <option className="text-ink">1–3 months</option>
                <option className="text-ink">Just exploring</option>
              </select>
            </div>

            {/* Bottom Section */}
            <div className="flex flex-col md:flex-row gap-12 mt-4">
              {/* Left text */}
              <div className="flex-1 flex items-start gap-4 text-sm text-paper/80">
                <input
                  type="checkbox"
                  id="permission"
                  className="mt-1 w-4 h-4 rounded-none border-paper/40 bg-transparent cursor-pointer"
                  style={{ accentColor: "#3f6187" }}
                />
                <label htmlFor="permission" className="cursor-pointer max-w-[280px] leading-snug">
                  I give permission to contact me at this email address.
                </label>
              </div>

              {/* Right text & button */}
              <div className="flex-1 flex flex-col gap-8 text-xs text-paper/60">
                <p className="leading-relaxed max-w-[400px]">
                  Tell me what you want to build. I will reply within 24–48 hours with questions or a rough plan — no obligation.
                </p>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6">
                  <p className="max-w-[250px] leading-relaxed">
                    Prefer email? Write to <a href={`mailto:${personalInfo.emails.primary}`} className="underline underline-offset-4 hover:text-paper transition-colors">{personalInfo.emails.primary}</a>
                  </p>
                  
                  <button 
                    type="submit" 
                    disabled={status === 'sending'}
                    className={`px-8 py-3 border text-[0.82rem] font-semibold tracking-wide flex items-center justify-center gap-3 transition-colors duration-300 group whitespace-nowrap self-start sm:self-auto ${
                      status === 'sending'
                        ? 'opacity-50 cursor-not-allowed border-paper/25 text-paper'
                        : status === 'success'
                        ? 'bg-accent border-accent text-paper'
                        : status === 'error'
                        ? 'border-red-400 text-red-300'
                        : 'border-paper/50 text-paper hover:bg-paper hover:text-ink'
                    }`}
                  >
                    {status === 'sending' ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-paper" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : status === 'success' ? (
                      <span className="flex items-center gap-2">
                        Sent Successfully ✓
                      </span>
                    ) : status === 'error' ? (
                      <span className="flex items-center gap-2">
                        Failed — Try Again
                      </span>
                    ) : 'Send Project Inquiry'}
                    
                    {status === 'idle' && (
                      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;

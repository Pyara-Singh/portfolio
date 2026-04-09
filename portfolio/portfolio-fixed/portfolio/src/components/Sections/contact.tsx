import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      setStatus("⚠️ Please fill all fields.");
      return;
    }
    const emailPattern = /^[^\@\s]+@[^\@\s]+\.[^\@\s]+$/;
    if (!emailPattern.test(form.email)) {
      setStatus("⚠️ Enter a valid email address.");
      return;
    }
    setSending(true);
    setStatus("Sending...");
    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { from_name: form.name, user_email: form.email, subject: form.subject, message: form.message },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus("✅ Message sent successfully!");
        setForm({ name: "", email: "", subject: "", message: "" });
        setSending(false);
      })
      .catch(() => {
        setStatus("❌ Failed to send message. Please try again.");
        setSending(false);
      });
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "singhpyara1999@email.com" },
    { icon: Phone, label: "Phone", value: "+91-70421 90100" },
    { icon: MapPin, label: "Location", value: "Faridabad, India" },
  ];

  const quickLinks = [
    { icon: FaGithub, url: "https://github.com/Pyara-Singh" },
    { icon: FaLinkedin, url: "https://www.linkedin.com/in/pyara-singh-45582832b/" },
    { icon: FaTwitter, url: "https://x.com/PyaraSingh_" },
    { icon: SiLeetcode, url: "https://leetcode.com/u/WayTooAbove/" },
    { icon: Mail, url: "mailto:singhpyara1999@email.com" },
  ];

  return (
    <section id="contact" className="contact-section relative min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-6">

        {/* Section label */}
        <p className="text-sm font-medium text-white/40 uppercase tracking-widest mb-3 text-right">
          Let's talk
        </p>

        {/* H2 heading */}
        <motion.h2
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl text-gray-900 dark:text-white text-right mb-12 font-bold"
        >
          Get In{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Touch
          </span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            {/* H3 sub-heading */}
            <h3 className="text-xl font-semibold dark:text-white mb-3">
              Let's Connect & Collaborate{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                🤝
              </span>
            </h3>

            <p className="text-gray-600 dark:text-white/60 text-base mb-8">
              Whether it's a new project or collaboration — I'd love to hear from you!
            </p>

            {/* Contact info cards */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 bg-white/50 dark:bg-white/5
                             backdrop-blur-xl border border-gray-300 dark:border-white/10
                             rounded-xl p-4 hover:border-blue-500 dark:hover:bg-white/10 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-500 dark:text-white/50 text-xs uppercase tracking-wider">{item.label}</p>
                    <p className="text-gray-900 dark:text-white text-sm font-medium">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex flex-wrap gap-3">
              {quickLinks.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  className="w-10 h-10 flex items-center justify-center rounded-xl
                    bg-white/50 dark:bg-white/5 backdrop-blur-md
                    border border-gray-300 dark:border-white/10 transition-shadow hover:shadow-lg hover:shadow-blue-500/40"
                >
                  <item.icon className="text-blue-500 dark:text-blue-400 w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>

              <div>
                <label className="text-gray-700 dark:text-white/70 text-sm block mb-1">Name</label>
                <input name="name" value={form.name} onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/50 dark:bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-500"
                  placeholder="Your Name" />
              </div>

              <div>
                <label className="text-gray-700 dark:text-white/70 text-sm block mb-1">Email</label>
                <input name="email" value={form.email} onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/50 dark:bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-500"
                  placeholder="Your Email" />
              </div>

              <div>
                <label className="text-gray-700 dark:text-white/70 text-sm block mb-1">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/50 dark:bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-500"
                  placeholder="Project Discussion" />
              </div>

              <div>
                <label className="text-gray-700 dark:text-white/70 text-sm block mb-1">Message</label>
                <textarea name="message" rows={5} value={form.message} onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/50 dark:bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-500 resize-none"
                  placeholder="Tell me about your project..." />
              </div>

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ scale: sending ? 1 : 1.03 }}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white text-base font-medium flex justify-center items-center gap-2"
              >
                {sending ? "Sending..." : "Send Message"} <Send size={16} />
              </motion.button>

              {status && (
                <p className="text-center text-white/70 text-sm mt-2">{status}</p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

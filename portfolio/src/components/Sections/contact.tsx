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
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailPattern.test(form.email)) {
      setStatus("⚠️ Enter a valid email address.");
      return;
    }
    setSending(true);
    setStatus("Sending...");

    emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { from_name: form.name, user_email: form.email, subject: form.subject, message: form.message },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      ).then(() => {
        setStatus("✅ Message sent successfully!");
        setForm({ name: "", email: "", subject: "", message: "" });
        setSending(false);
      }).catch(() => {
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
  ];

  return (
    <section id="contact" className="contact-section relative min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Centered Main Heading */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Get In <span className="bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl font-light">
            Whether it’s a new project or collaboration — I’d love to hear from you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* LEFT SIDE: Info */}
          <motion.div initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }}>
            <h3 className="text-2xl md:text-3xl font-semibold text-white mb-8">
              Let’s Connect & Collaborate 🤝
            </h3>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-5 bg-[#0a0a1a] border border-purple-500/30 rounded-xl p-5 hover:border-blue-500 transition-colors shadow-lg"
                >
                  <div className="w-14 h-14 rounded-xl bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm md:text-base font-light">{item.label}</p>
                    <p className="text-white text-lg font-medium">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* SOCIAL ICONS */}
            <div className="flex flex-wrap gap-5 mt-10">
              {quickLinks.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#0a0a1a] border border-purple-500/30 transition-all hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                >
                  <item.icon className="text-blue-400 w-6 h-6" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE: Form */}
          <motion.div initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }}>
            <form onSubmit={handleSubmit} className="space-y-5 bg-[#0a0a1a] p-8 md:p-10 rounded-2xl border border-purple-500/30 shadow-2xl" noValidate>
              
              <div>
                <label className="text-gray-300 block mb-2 text-lg">Name</label>
                <input name="name" value={form.name} onChange={handleChange}
                  className="w-full px-5 py-4 bg-[#030014] text-white border border-purple-500/30 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="Your Name" />
              </div>

              <div>
                <label className="text-gray-300 block mb-2 text-lg">Email</label>
                <input name="email" value={form.email} onChange={handleChange}
                  className="w-full px-5 py-4 bg-[#030014] text-white border border-purple-500/30 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="Your Email" />
              </div>

              <div>
                <label className="text-gray-300 block mb-2 text-lg">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange}
                  className="w-full px-5 py-4 bg-[#030014] text-white border border-purple-500/30 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="Project Discussion" />
              </div>

              <div>
                <label className="text-gray-300 block mb-2 text-lg">Message</label>
                <textarea name="message" rows={5} value={form.message} onChange={handleChange}
                  className="w-full px-5 py-4 bg-[#030014] text-white border border-purple-500/30 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                  placeholder="Tell me about your project..." />
              </div>

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ scale: sending ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-4 px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 rounded-xl text-white text-lg font-medium flex justify-center items-center gap-3 shadow-lg hover:shadow-purple-500/40 transition-all"
              >
                {sending ? "Sending..." : "Send Message"} <Send size={22} />
              </motion.button>

              {status && (
                <p className={`text-center mt-4 text-lg ${status.includes("✅") ? "text-green-400" : "text-red-400"}`}>
                  {status}
                </p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
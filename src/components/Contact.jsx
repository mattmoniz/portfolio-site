import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  const formRef = useRef();
  const lastSubmitRef = useRef(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    websiteHoneypot: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });

    // Silent anti-bot honeypot check
    if (form.websiteHoneypot) {
      setStatus({
        type: "success",
        text: "Thank you! I will get back to you as soon as possible.",
      });
      return;
    }

    // 30s client-side cooldown
    const now = Date.now();
    if (now - lastSubmitRef.current < 30000) {
      setStatus({
        type: "error",
        text: "Please wait a moment before sending another message.",
      });
      return;
    }

    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Matthew Moniz",
          from_email: form.email,
          to_email: "monizri@gmail.com",
          message: form.message,
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY_ID }
      )
      .then(
        () => {
          lastSubmitRef.current = Date.now();
          setLoading(false);
          setStatus({
            type: "success",
            text: "Thank you! Your message has been sent and I'll get back to you soon.",
          });
          setForm({
            name: "",
            email: "",
            message: "",
            websiteHoneypot: "",
          });
        },
        (err) => {
          setLoading(false);
          console.error("EmailJS Error:", err);
          setStatus({
            type: "error",
            text: "Something went wrong while sending your message. Please try again.",
          });
        }
      );
  };

  return (
    <div className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-5 sm:gap-10 overflow-hidden">
      <motion.div
        variants={slideIn("left", "tween", 0.01, 1)}
        className="flex-[0.75] bg-black-100 p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        {status.text && (
          <div
            role="status"
            className={`mt-6 p-4 rounded-xl text-sm border ${
              status.type === "success"
                ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-300"
                : "bg-red-950/40 border-red-500/30 text-red-300"
            }`}
          >
            {status.text}
          </div>
        )}

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-8"
        >
          {/* Hidden anti-spam honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              name="websiteHoneypot"
              tabIndex={-1}
              autoComplete="off"
              value={form.websiteHoneypot}
              onChange={handleChange}
            />
          </div>

          <label htmlFor="name" className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Name</span>
            <input
              id="name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              required
              minLength={2}
              className="bg-tertiary py-4 px-6 rounded-lg outline-none border-none font-medium text-white"
            />
          </label>

          <label htmlFor="email" className="flex flex-col">
            <span className="text-white font-medium mb-4">Email Address</span>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email address?"
              required
              className="bg-tertiary py-4 px-6 rounded-lg outline-none border-none font-medium text-white"
            />
          </label>

          <label htmlFor="message" className="flex flex-col">
            <span className="text-white font-medium mb-4">Message</span>
            <textarea
              id="message"
              rows="7"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Feel free to reach out via email"
              required
              minLength={10}
              className="bg-tertiary py-4 px-6 rounded-lg outline-none border-none font-medium text-white"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="bg-tertiary hover:bg-[#1f1945] disabled:opacity-50 py-3 px-8 outline-none w-fit text-white font-bold shadow-md shadow-primary rounded-xl transition-colors cursor-pointer"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const WrappedContact = SectionWrapper(Contact, "contact");
export default WrappedContact;

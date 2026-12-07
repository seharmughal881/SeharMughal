import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import emailjs from "@emailjs/browser";

// EmailJS IDs are public by design: they ship to every visitor's browser in the
// JS bundle, so they are not secrets. Abuse protection comes from the allowed
// origins / rate limits set in the EmailJS dashboard. Defaults here make the form
// work on any host (Vercel, GitHub Pages) with no extra setup; VITE_EMAILJS_*
// env vars still override them if set.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_x6s7e8ha";
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_70krg3o";
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "9MnOmAFz38TBXYnnW";
// Inbox that receives contact-form messages (sent as the {{to_email}} template variable).
const TO_EMAIL = "seharmughal881@gmail.com";

const inputClass =
  "w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form) {
  const errors = {};
  if (!form.from_name.value.trim()) errors.from_name = "Please enter your name.";
  const email = form.reply_to.value.trim();
  if (!email) errors.reply_to = "Please enter your email.";
  else if (!EMAIL_RE.test(email)) errors.reply_to = "Please enter a valid email address.";
  if (!form.message.value.trim()) errors.message = "Please write a message.";
  return errors;
}

// Turn an EmailJS rejection into a message the visitor can act on.
function describeEmailError(error) {
  if (!error || error.status === 0 || error instanceof TypeError) {
    return "Couldn't reach the email service. Check your internet connection, or pause any ad blocker for this site, then try again.";
  }
  if (error.status === 429) return "Too many messages in a short time. Please wait a minute and try again.";
  return `Message could not be sent (${error.status}${error.text ? `: ${error.text}` : ""}).`;
}

export default function ContactModal({ open, onClose }) {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | error
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // Start each opening with a clean slate
  useEffect(() => {
    if (open) {
      setStatus("idle");
      setErrorMessage("");
      setFieldErrors({});
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const errors = validate(formRef.current);
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      formRef.current.elements[Object.keys(errors)[0]].focus();
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error("EmailJS env vars are missing (see .env.example).");
      setErrorMessage("The contact form is not configured (missing EmailJS settings). Please reach out via the social links instead.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const form = formRef.current;
      const name = form.from_name.value.trim();
      const email = form.reply_to.value.trim();
      // Send each value under the common variable names, so the EmailJS
      // template works whether it uses {{name}}/{{email}} (EmailJS's default
      // "Contact Us" template) or {{from_name}}/{{reply_to}}.
      const params = {
        name,
        from_name: name,
        email,
        reply_to: email,
        message: form.message.value.trim(),
        to_email: TO_EMAIL,
        time: new Date().toLocaleString(),
      };
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY });
      formRef.current.reset();
      setStatus("idle");
      alert("Message sent successfully!");
      onClose();
    } catch (error) {
      console.error("EmailJS error:", error);
      setErrorMessage(describeEmailError(error));
      setStatus("error");
    }
  };

  // Portal to <body> so ancestors with transform/backdrop-filter (sticky header,
  // GSAP-pinned sections) cannot trap or clip this fixed overlay.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ scale: 0.8, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="bg-gray-800 text-white rounded-xl shadow-xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 id="contact-modal-title" className="text-2xl font-bold text-gray-100">
                Get In Touch
              </h2>
              <button onClick={onClose} aria-label="Close contact form">
                <FiX className="w-5 h-5 text-gray-300" />
              </button>
            </div>

            <form ref={formRef} onSubmit={sendEmail} noValidate className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-300 mb-1">
                  Name
                </label>
                <input
                  autoFocus
                  type="text"
                  id="contact-name"
                  name="from_name"
                  aria-invalid={Boolean(fieldErrors.from_name)}
                  aria-describedby="contact-name-error"
                  onInput={() => fieldErrors.from_name && setFieldErrors((f) => ({ ...f, from_name: undefined }))}
                  placeholder="Your Name"
                  className={inputClass}
                />
                <FieldError id="contact-name-error" message={fieldErrors.from_name} />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-300 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="reply_to"
                  aria-invalid={Boolean(fieldErrors.reply_to)}
                  aria-describedby="contact-email-error"
                  onInput={() => fieldErrors.reply_to && setFieldErrors((f) => ({ ...f, reply_to: undefined }))}
                  placeholder="Your Email"
                  className={inputClass}
                />
                <FieldError id="contact-email-error" message={fieldErrors.reply_to} />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-300 mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  id="contact-message"
                  name="message"
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby="contact-message-error"
                  onInput={() => fieldErrors.message && setFieldErrors((f) => ({ ...f, message: undefined }))}
                  placeholder="How can I help you?"
                  className={inputClass}
                />
                <FieldError id="contact-message-error" message={fieldErrors.message} />
              </div>

              {status === "error" && (
                <p className="text-sm text-red-400" role="alert">
                  {errorMessage}
                </p>
              )}

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={status === "sending" ? undefined : { scale: 1.03 }}
                whileTap={status === "sending" ? undefined : { scale: 0.97 }}
                className="w-full px-4 py-2 bg-gradient-to-r from-violet-600 to-violet-400 hover:from-violet-700 hover:to-purple-700 transition-all duration-300 rounded-lg shadow-md hover:shadow-lg hover:shadow-violet-600/35 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send Message"}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function FieldError({ id, message }) {
  return (
    <p id={id} className="mt-1 min-h-[1.25rem] text-sm text-red-400" aria-live="polite">
      {message || ""}
    </p>
  );
}

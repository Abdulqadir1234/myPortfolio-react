import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const sendWhatsApp = () => {
    const phone = "+93745562728";
    const text = `Hello, my name is ${name}. Email: ${email}. Message: ${message}`;
    const url = `https://wa.me/${phone.replace("+", "")}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!name || !email || !message) {
      setError(t("contact.errorRequired"));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(t("contact.errorEmail"));
      return;
    }

    sendWhatsApp();
    setSuccess(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-b from-gray-100 via-white to-gray-100"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl font-bold text-gray-800 mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t("contact.title")}
        </motion.h2>

        <motion.p
          className="text-gray-600 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t("contact.subtitle")}
        </motion.p>

        <motion.form
          onSubmit={handleSubmit}
          className="relative bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-xl max-w-xl mx-auto space-y-6 hover:scale-[1.02] transition-transform duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <AnimatePresence>
            {error && (
              <motion.p
                key="error"
                className="text-red-500 font-semibold mb-2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {error}
              </motion.p>
            )}
            {success && (
              <motion.p
                key="success"
                className="text-green-500 font-semibold mb-2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {t("contact.success")}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Name */}
          <div className="relative">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder=" "
              className="peer w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 focus:ring-offset-gray-50 outline-none transition shadow-md"
            />
            <label className="absolute left-4 -top-3 text-gray-500 text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base transition-all">
              {t("contact.name")}
            </label>
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              className="peer w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 focus:ring-offset-gray-50 outline-none transition shadow-md"
            />
            <label className="absolute left-4 -top-3 text-gray-500 text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base transition-all">
              {t("contact.email")}
            </label>
          </div>

          {/* Message */}
          <div className="relative">
            <textarea
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder=" "
              className="peer w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 focus:ring-offset-gray-50 outline-none transition shadow-md"
            ></textarea>
            <label className="absolute left-4 -top-3 text-gray-500 text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base transition-all">
              {t("contact.message")}
            </label>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:shadow-2xl transition-all"
          >
            {t("contact.sendButton")}
          </motion.button>

          <motion.p
            className="mt-4 text-gray-500 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {t("contact.directMessage")}{" "}
            <a
              href="https://wa.me/93745562728"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-500 font-semibold hover:underline"
            >
              +93745562728
            </a>{" "}
            {t("contact.orEmail")}{" "}
            <a
              href="mailto:abdulqadirnasrat483@gmail.com"
              className="text-indigo-500 font-semibold hover:underline"
            >
              abdulqadirnasrat483@gmail.com
            </a>
          </motion.p>
        </motion.form>
      </div>
    </section>
  );
}

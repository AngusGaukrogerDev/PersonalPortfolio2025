"use client";

import { useState } from "react";
import SocialIcons from "./SocialIcons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        // Reset success message after 5 seconds
        setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="min-h-screen w-full flex items-center justify-center bg-background py-16"
    >
      <div className="px-8 sm:px-12 lg:px-28 max-w-6xl w-full">
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-start mb-16">
          Get In Touch
        </h2>

        <div className="space-y-10">
          {/* Contact Form */}
          <div className="bg-white rounded-lg p-8 shadow-sm border border-foreground/10">
            <h3 className="text-2xl font-heading font-semibold mb-6 text-neon-blue">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-heading font-medium mb-2 text-foreground"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-foreground/20 bg-background focus:outline-none focus:border-neon-blue transition-colors font-body"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-heading font-medium mb-2 text-foreground"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-foreground/20 bg-background focus:outline-none focus:border-neon-blue transition-colors font-body"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-heading font-medium mb-2 text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-foreground/20 bg-background focus:outline-none focus:border-neon-blue transition-colors font-body resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-neon-blue text-white py-3 px-6 rounded-full font-heading font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <div className="p-4 bg-green-100 dark:bg-green-900/30 border border-green-400 dark:border-green-600 text-green-700 dark:text-green-300 rounded-lg">
                  <p className="font-heading font-medium">
                    Thank you for your message! I'll get back to you soon.
                  </p>
                </div>
              )}
              {submitStatus === "error" && (
                <div className="p-4 bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 rounded-lg">
                  <p className="font-heading font-medium">
                    Oops! Something went wrong. Please try again or email me
                    directly.
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Social Media Icons */}
          <div className="bg-white rounded-lg p-8 shadow-sm border border-foreground/10">
            <h3 className="text-2xl font-heading font-semibold mb-6 text-neon-blue">
              Connect with me
            </h3>
            <SocialIcons />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useRef } from "react";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  experience: string;
  serviceType: string;
  message: string;
  resume: File | null;
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    position: "",
    experience: "",
    serviceType: "",
    message: "",
    resume: null,
  });
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverMsg, setServerMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const firstErrorRef = useRef<HTMLParagraphElement | null>(null);

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE_RE = /^[+()\-.\s\d]{7,20}$/; // flexible, 7–20 chars
  const NAME_RE = /^[A-Za-z][A-Za-z\s'.-]{0,49}$/;
  const MAX_MSG_LEN = 2000;
  const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10MB
  const ALLOWED_EXT = ["pdf", "doc", "docx"];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((p) => ({ ...p, resume: file }));
    if (errors.resume) setErrors((p) => ({ ...p, resume: "" }));
  };

  const validateForm = () => {
    const newErrors: { [k: string]: string } = {};

    // Required fields
    if (!formData.serviceType)
      newErrors.serviceType = "Please select a service type.";
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required.";
    else if (!NAME_RE.test(formData.firstName.trim()))
      newErrors.firstName = "Please enter a valid first name.";
    if (!formData.lastName.trim())
      newErrors.lastName = "Last name is required.";
    else if (!NAME_RE.test(formData.lastName.trim()))
      newErrors.lastName = "Please enter a valid last name.";

    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!EMAIL_RE.test(formData.email.trim()))
      newErrors.email = "Please enter a valid email.";

    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!PHONE_RE.test(formData.phone.trim()))
      newErrors.phone = "Please enter a valid phone number.";

    if (!formData.message.trim()) newErrors.message = "Message is required.";
    else if (formData.message.trim().length < 10)
      newErrors.message = "Please add a bit more detail (10+ chars).";
    else if (formData.message.trim().length > MAX_MSG_LEN)
      newErrors.message = "Message is too long.";

    // Resume validation if serviceType === 'resume'
    if (formData.serviceType === "resume") {
      if (!formData.resume) {
        newErrors.resume = "Resume file is required for job applications.";
      } else {
        const ext = formData.resume.name.split(".").pop()?.toLowerCase();
        if (!ext || !ALLOWED_EXT.includes(ext))
          newErrors.resume = "Allowed: PDF, DOC, or DOCX.";
        if (formData.resume.size > MAX_FILE_BYTES)
          newErrors.resume = "Max file size is 10MB.";
      }
    }

    setErrors(newErrors);

    // Scroll/focus first error for accessibility
    setTimeout(() => {
      if (!firstErrorRef.current) return;
      firstErrorRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 0);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMsg(null);
    if (!validateForm()) return;

    try {
      setSubmitting(true);
      const fd = new FormData();
      Object.entries(formData).forEach(([k, v]) => {
        if (k === "resume") {
          if (v instanceof File) fd.append("resume", v);
        } else {
          fd.append(k, String(v ?? ""));
        }
      });

      // Optional honeypot (ignored visually)
      fd.append("hp_field", "");

      const res = await fetch("/api/contact", {
        method: "POST",
        body: fd,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data?.error || "Something went wrong. Please try again."
        );
      }

      setServerMsg({
        type: "success",
        text: "Thank you! Your message has been sent.",
      });
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        position: "",
        experience: "",
        serviceType: "",
        message: "",
        resume: null,
      });
      (
        document.querySelector(
          "input[type=file][name=resume]"
        ) as HTMLInputElement | null
      )?.value &&
        ((
          document.querySelector(
            "input[type=file][name=resume]"
          ) as HTMLInputElement
        ).value = "");
    } catch (err: any) {
      setServerMsg({
        type: "error",
        text: err.message || "Failed to send. Try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Service Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Service Type <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="serviceType"
                value="resume"
                checked={formData.serviceType === "resume"}
                onChange={handleInputChange}
                className="mr-3"
              />
              <div>
                <div className="font-medium text-gray-900">
                  Submit Your Resume
                </div>
                <div className="text-sm text-gray-500">
                  Looking for career opportunities
                </div>
              </div>
            </label>
            <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="serviceType"
                value="hire"
                checked={formData.serviceType === "hire"}
                onChange={handleInputChange}
                className="mr-3"
              />
              <div>
                <div className="font-medium text-gray-900">Hire Top Talent</div>
                <div className="text-sm text-gray-500">
                  Looking to hire professionals
                </div>
              </div>
            </label>
          </div>
          {errors.serviceType && (
            <p ref={firstErrorRef} className="mt-1 text-sm text-red-600">
              {errors.serviceType}
            </p>
          )}
        </div>

        {/* Personal Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent ${
                errors.firstName ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your first name"
            />
            {errors.firstName && (
              <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent ${
                errors.lastName ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your last name"
            />
            {errors.lastName && (
              <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your email address"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent ${
                errors.phone ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your phone number"
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
            )}
          </div>
        </div>

        {/* Professional Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company/Organization
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="Enter your company name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Position
            </label>
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="Enter your current position"
            />
          </div>
        </div>

        {/* Experience Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Years of Experience
          </label>
          <select
            name="experience"
            value={formData.experience}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">Select experience level</option>
            <option value="0-2">0-2 years</option>
            <option value="3-5">3-5 years</option>
            <option value="6-10">6-10 years</option>
            <option value="11-15">11-15 years</option>
            <option value="15+">15+ years</option>
          </select>
        </div>

        {/* Resume Upload (for job seekers) */}
        {formData.serviceType === "resume" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Resume/CV <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              name="resume"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent ${
                errors.resume ? "border-red-500" : "border-gray-300"
              }`}
            />
            <p className="mt-1 text-sm text-gray-500">
              Accepted formats: PDF, DOC, DOCX (Max 10MB)
            </p>
            {errors.resume && (
              <p className="mt-1 text-sm text-red-600">{errors.resume}</p>
            )}
          </div>
        )}

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows={4}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent ${
              errors.message ? "border-red-500" : "border-gray-300"
            }`}
            placeholder={
              formData.serviceType === "resume"
                ? "Tell us about your career goals, skills, and what type of opportunities you're looking for..."
                : "Tell us about your hiring needs, company requirements, and what type of professionals you're looking for..."
            }
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-600">{errors.message}</p>
          )}
        </div>

        {/* Submit Button + server message */}
        <div className="text-center">
          <button
            type="submit"
            disabled={submitting}
            className="bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-60"
          >
            {submitting
              ? "Sending..."
              : formData.serviceType === "resume"
              ? "Submit Resume"
              : "Request Talent"}
          </button>
          {serverMsg && (
            <p
              className={`mt-3 text-sm ${
                serverMsg.type === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {serverMsg.text}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

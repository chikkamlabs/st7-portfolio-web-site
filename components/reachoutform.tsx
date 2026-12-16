"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";

const WHATSAPP_NUMBER = "917901000440";

export default function ReachOutForm() {
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedDesignation = designation.trim();
    const trimmedTopic = topic.trim();
    const trimmedNotes = notes.trim();

    if (!trimmedName || !trimmedDesignation || !trimmedTopic) {
      setError("Please fill in your name, designation, and topic to discuss.");
      return;
    }

    setError("");

    const messageLines = [
      "Hello ST7 Group of Companies,",
      `Name: ${trimmedName}`,
      `Designation: ${trimmedDesignation}`,
      `Topic to Discuss: ${trimmedTopic}`,
      trimmedNotes ? `Notes: ${trimmedNotes}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;

    setWhatsappHref(url);
    window.location.assign(url);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-deep-navy border border-pure-white/15 p-6 sm:p-8 lg:p-10 space-y-5 shadow-xl"
    >
      <div className="space-y-1.5 border-b border-pure-white/10 pb-4">
        <h3 className="font-display font-bold text-xl sm:text-2xl text-pure-white">
          Send a Message
        </h3>
        <p className="text-sm text-slate-grey">
          Share your inquiry details to connect directly on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="reachout-name"
            className="block text-xs font-semibold tracking-wide text-off-white"
          >
            Name <span className="text-electric-lime">*</span>
          </label>
          <input
            id="reachout-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-lg bg-navy-blue/80 border border-pure-white/15 px-4 py-2.5 text-sm text-pure-white placeholder:text-slate-grey/70 focus:outline-none focus:border-electric-lime focus:ring-1 focus:ring-electric-lime transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="reachout-designation"
            className="block text-xs font-semibold tracking-wide text-off-white"
          >
            Designation <span className="text-electric-lime">*</span>
          </label>
          <input
            id="reachout-designation"
            name="designation"
            type="text"
            required
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            placeholder="Founder, Director, Manager..."
            className="w-full rounded-lg bg-navy-blue/80 border border-pure-white/15 px-4 py-2.5 text-sm text-pure-white placeholder:text-slate-grey/70 focus:outline-none focus:border-electric-lime focus:ring-1 focus:ring-electric-lime transition-colors"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="reachout-topic"
          className="block text-xs font-semibold tracking-wide text-off-white"
        >
          Topic to Discuss <span className="text-electric-lime">*</span>
        </label>
        <input
          id="reachout-topic"
          name="topic"
          type="text"
          required
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Cybersecurity, Startup Support, Partnerships, Investment..."
          className="w-full rounded-lg bg-navy-blue/80 border border-pure-white/15 px-4 py-2.5 text-sm text-pure-white placeholder:text-slate-grey/70 focus:outline-none focus:border-electric-lime focus:ring-1 focus:ring-electric-lime transition-colors"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="reachout-notes"
          className="block text-xs font-semibold tracking-wide text-off-white"
        >
          Notes
        </label>
        <textarea
          id="reachout-notes"
          name="notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Brief overview of your requirement or inquiry..."
          className="w-full rounded-lg bg-navy-blue/80 border border-pure-white/15 px-4 py-2.5 text-sm text-pure-white placeholder:text-slate-grey/70 focus:outline-none focus:border-electric-lime focus:ring-1 focus:ring-electric-lime transition-colors resize-y"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-soft-lime">
          {error}
        </p>
      )}

      {whatsappHref && (
        <div className="rounded-lg bg-navy-blue/80 border border-electric-lime/40 p-3.5 text-xs text-off-white flex flex-wrap items-center justify-between gap-2">
          <span>Redirecting to WhatsApp (+91 7901000440)...</span>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-electric-lime hover:text-soft-lime underline"
          >
            <span>Continue to WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-electric-lime text-deep-navy hover:bg-soft-lime font-semibold text-sm px-6 py-3 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
      >
        <span>Submit via WhatsApp</span>
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}

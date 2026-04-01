"use client";

import { FormEvent, useState } from "react";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
  website: string;
};

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  checkIn: "",
  checkOut: "",
  guests: "2",
  message: "",
  website: "",
};

export default function InquiryForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [responseMessage, setResponseMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setResponseMessage("");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          guests: Number(values.guests),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Unable to send your inquiry.");
      }

      setStatus("success");
      setResponseMessage(data.message ?? "Inquiry sent successfully.");
      setValues(initialValues);
    } catch (error) {
      setStatus("error");
      setResponseMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  }

  const inputClasses =
    "w-full bg-transparent border-0 border-b border-outline-variant py-3 px-0 text-sm text-on-surface focus:border-primary focus:ring-0 outline-none transition-all duration-300 placeholder:text-on-surface-variant/50";

  const labelClasses =
    "block text-[9px] tracking-widest uppercase text-primary font-bold mb-2";

  return (
    <form
      onSubmit={onSubmit}
      className="bg-surface-container-lowest p-8 md:p-12 grid gap-8 md:grid-cols-2 transition-colors duration-500"
      style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
    >
      <input
        type="text"
        value={values.website}
        onChange={(event) =>
          setValues((prev) => ({ ...prev, website: event.target.value }))
        }
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label className={labelClasses}>Full Name</label>
        <input
          required
          value={values.fullName}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, fullName: event.target.value }))
          }
          className={inputClasses}
          placeholder="Your full name"
        />
      </div>

      <div>
        <label className={labelClasses}>Email</label>
        <input
          required
          type="email"
          value={values.email}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, email: event.target.value }))
          }
          className={inputClasses}
          placeholder="your@email.com"
        />
      </div>

      <div>
        <label className={labelClasses}>Phone (Optional)</label>
        <input
          value={values.phone}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, phone: event.target.value }))
          }
          className={inputClasses}
          placeholder="+63 ---"
        />
      </div>

      <div>
        <label className={labelClasses}>Guests</label>
        <input
          required
          min={1}
          max={8}
          type="number"
          value={values.guests}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, guests: event.target.value }))
          }
          className={inputClasses}
        />
      </div>

      <div>
        <label className={labelClasses}>Check-In</label>
        <input
          required
          type="date"
          value={values.checkIn}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, checkIn: event.target.value }))
          }
          className={inputClasses}
        />
      </div>

      <div>
        <label className={labelClasses}>Check-Out</label>
        <input
          required
          type="date"
          value={values.checkOut}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, checkOut: event.target.value }))
          }
          className={inputClasses}
        />
      </div>

      <div className="md:col-span-2">
        <label className={labelClasses}>Message</label>
        <textarea
          required
          rows={4}
          value={values.message}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, message: event.target.value }))
          }
          className={`${inputClasses} resize-none`}
          placeholder="Tell us about your planned stay..."
        />
      </div>

      <div className="md:col-span-2">
        <button
          disabled={status === "loading"}
          className="w-full bg-primary text-on-primary py-5 uppercase text-xs font-bold tracking-widest hover:bg-primary-dim transition-all duration-300 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
          style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
        >
          {status === "loading" ? "Sending..." : "Send Inquiry"}
        </button>
      </div>

      {status !== "idle" && (
        <p
          role="status"
          className={`md:col-span-2 text-sm ${
            status === "error" ? "text-error" : "text-on-surface"
          }`}
        >
          {responseMessage}
        </p>
      )}
    </form>
  );
}

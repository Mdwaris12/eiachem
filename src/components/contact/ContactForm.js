"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { contactPage } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { toWhatsAppUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";
import styles from "./ContactForm.module.css";

const FIELDS = [
  { name: "name", label: "Full Name", type: "text", required: true, autoComplete: "name" },
  { name: "organization", label: "Company / College / University", type: "text", required: false, autoComplete: "organization" },
  { name: "phone", label: "Contact Number", type: "tel", required: true, autoComplete: "tel" },
  { name: "email", label: "Email Address", type: "email", required: false, autoComplete: "email" },
  { name: "message", label: "Message", type: "textarea", required: true },
];

function validate(values) {
  const errors = {};

  FIELDS.forEach((field) => {
    const value = values[field.name];
    if (field.required && !value) errors[field.name] = `Please enter your ${field.label.toLowerCase()}.`;
  });

  if (values.phone) {
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) errors.phone = "Please enter a valid contact number.";
  }

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  return errors;
}

function buildMessage(values) {
  const lines = ["*New Enquiry*", ""];
  FIELDS.filter((field) => field.name !== "message").forEach((field) => {
    if (values[field.name]) lines.push(`${field.label}: ${values[field.name]}`);
  });
  lines.push("", "*Message*", values.message, "", "_Sent from the contact page_");
  return lines.join("\n");
}

/**
 * Contact form that opens WhatsApp with the message ready to send.
 */
export default function ContactForm() {
  const numbers = siteConfig.whatsapp.numbers;
  const [errors, setErrors] = useState({});
  const [numberId, setNumberId] = useState(numbers[0]?.id || "");
  const [sentUrl, setSentUrl] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(
      FIELDS.map((field) => [field.name, String(form.elements[field.name]?.value || "").trim()])
    );
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = FIELDS.find((field) => nextErrors[field.name]);
    if (firstInvalid) {
      form.elements[firstInvalid.name]?.focus();
      return;
    }

    const whatsapp = numbers.find((item) => item.id === numberId) || numbers[0];
    if (!whatsapp) return;

    const url = toWhatsAppUrl(whatsapp.number, buildMessage(values));
    window.open(url, "_blank", "noopener,noreferrer");
    trackEvent("generate_lead", { source: "contact" });
    trackEvent("whatsapp_click", { number_label: whatsapp.label, source: "contact" });
    setSentUrl(url);
    form.reset();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.title}>{contactPage.formTitle}</h2>

      <div className={styles.fields}>
        {FIELDS.map((field) => {
          const id = `contact-${field.name}`;
          const hasError = Boolean(errors[field.name]);
          const props = {
            id,
            name: field.name,
            autoComplete: field.autoComplete,
            required: field.required,
            "aria-invalid": hasError || undefined,
            "aria-describedby": hasError ? `${id}-error` : undefined,
            className: cn(styles.input, hasError && styles.inputError),
          };

          return (
            <div key={field.name} className={cn(styles.field, field.type === "textarea" && styles.full)}>
              <label htmlFor={id} className={styles.label}>
                {field.label}
                {field.required ? <span className={styles.required}>*</span> : null}
              </label>
              {field.type === "textarea" ? <textarea rows={5} {...props} /> : <input type={field.type} {...props} />}
              {hasError ? (
                <p id={`${id}-error`} className={styles.error}>
                  {errors[field.name]}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      {numbers.length > 1 ? (
        <fieldset className={styles.numbers}>
          <legend className={styles.label}>Send to</legend>
          {numbers.map((item) => (
            <label key={item.id} className={cn(styles.number, numberId === item.id && styles.numberActive)}>
              <input
                type="radio"
                name="whatsappNumber"
                value={item.id}
                checked={numberId === item.id}
                onChange={() => setNumberId(item.id)}
              />
              <Icon name="chat" size={18} />
              <span>{item.label}</span>
            </label>
          ))}
        </fieldset>
      ) : null}

      <Button type="submit" size="lg" fullWidth>
        <Icon name="chat" size={20} />
        Send on WhatsApp
      </Button>

      <p className={styles.note} aria-live="polite">
        {sentUrl ? (
          <>
            WhatsApp opened with your message.{" "}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer">
              Open it again
            </a>
          </>
        ) : (
          contactPage.formNote
        )}
      </p>
    </form>
  );
}
"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { quoteConfig } from "@/config/quote";
import { siteConfig } from "@/config/site";
import { useQuote } from "@/hooks/useQuote";
import { trackEvent } from "@/lib/analytics";
import { toWhatsAppUrl } from "@/lib/contact";
import { buildQuoteMessage, validateCustomer } from "@/lib/quote-message";
import { cn } from "@/lib/utils";
import QuoteItemList from "./QuoteItemList";
import styles from "./QuoteCheckout.module.css";

const { labels, fields } = quoteConfig;
const SUMMARY_PREVIEW_COUNT = 3;

const STEP_TITLES = {
  details: "Request a Quote",
  number: labels.chooseNumber,
  sent: labels.sentTitle,
};

/**
 * Steps inside one checkout session. Rendered with a `key` per session,
 * so every new checkout starts fresh at the details step.
 */
function CheckoutSteps({ checkout, onClose }) {
  const { customer, saveCustomer, updateCheckoutQuantity, clearItems } = useQuote();
  const [step, setStep] = useState("details");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const [showAllItems, setShowAllItems] = useState(false);

  const numbers = siteConfig.whatsapp.numbers;
  const isSingleNumber = numbers.length === 1;
  const { items, source } = checkout;
  const visibleItems = showAllItems ? items : items.slice(0, SUMMARY_PREVIEW_COUNT);

  const sendTo = (whatsapp, text) => {
    const url = toWhatsAppUrl(whatsapp.number, text);
    window.open(url, "_blank", "noopener,noreferrer");
    trackEvent("whatsapp_click", { number_label: whatsapp.label, source });
    setWhatsAppUrl(url);
    setStep("sent");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(
      fields.map((field) => [field.name, String(form.elements[field.name]?.value || "").trim()])
    );
    const nextErrors = validateCustomer(values);

    setErrors(nextErrors);

    const firstInvalid = fields.find((field) => nextErrors[field.name]);
    if (firstInvalid) {
      form.elements[firstInvalid.name]?.focus();
      return;
    }

    saveCustomer(values);
    const text = buildQuoteMessage({ items, customer: values });
    setMessage(text);

    trackEvent("generate_lead", {
      source,
      item_count: items.length,
      total_quantity: items.reduce((sum, item) => sum + item.quantity, 0),
    });

    if (isSingleNumber) sendTo(numbers[0], text);
    else setStep("number");
  };

  return (
    <>
      <div className={styles.header}>
        {step === "number" ? (
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => setStep("details")}
            aria-label="Back to your details"
          >
            <Icon name="arrowLeft" size={20} />
          </button>
        ) : null}
        <h2 id="quote-checkout-title" className={styles.title}>
          {STEP_TITLES[step]}
        </h2>
        <button
          type="button"
          className={styles.iconButton}
          onClick={onClose}
          aria-label="Close"
        >
          <Icon name="close" size={22} />
        </button>
      </div>

      {step === "details" ? (
        <form className={styles.body} onSubmit={handleSubmit} noValidate>
          <section className={styles.summary} aria-label="Items in this quote">
            <p className={styles.summaryTitle}>
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
            <QuoteItemList
              items={visibleItems}
              size="sm"
              onQuantityChange={source === "single" ? updateCheckoutQuantity : undefined}
            />
            {items.length > SUMMARY_PREVIEW_COUNT ? (
              <button
                type="button"
                className={styles.showAll}
                onClick={() => setShowAllItems((current) => !current)}
              >
                {showAllItems ? "Show fewer items" : `Show all ${items.length} items`}
              </button>
            ) : null}
          </section>

          <fieldset className={styles.fields}>
            <legend className={styles.legend}>Your details</legend>

            {fields.map((field) => {
              const inputId = `quote-${field.name}`;
              const errorId = `${inputId}-error`;
              const hasError = Boolean(errors[field.name]);
              const commonProps = {
                id: inputId,
                name: field.name,
                defaultValue: customer[field.name] || "",
                autoComplete: field.autoComplete,
                placeholder: field.placeholder,
                required: field.required,
                "aria-invalid": hasError || undefined,
                "aria-describedby": hasError ? errorId : undefined,
                className: cn(styles.input, hasError && styles.inputError),
              };

              return (
                <div
                  key={field.name}
                  className={cn(styles.field, field.type === "textarea" && styles.fullWidth)}
                >
                  <label htmlFor={inputId} className={styles.label}>
                    {field.label}
                    {field.required ? (
                      <span className={styles.required} aria-hidden="true">
                        *
                      </span>
                    ) : null}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea rows={3} {...commonProps} />
                  ) : (
                    <input type={field.type} {...commonProps} />
                  )}
                  {hasError ? (
                    <p id={errorId} className={styles.error}>
                      {errors[field.name]}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </fieldset>

          <p className={styles.privacy}>{labels.privacyNote}</p>

          <div className={styles.actions}>
            <Button type="submit" size="lg" fullWidth>
              <Icon name={isSingleNumber ? "chat" : "arrowRight"} size={20} />
              {isSingleNumber ? labels.sendQuote : labels.continue}
            </Button>
          </div>
        </form>
      ) : null}

      {step === "number" ? (
        <div className={styles.body}>
          <p className={styles.hint}>{labels.chooseNumberHint}</p>
          <ul className={styles.numbers}>
            {numbers.map((whatsapp, index) => (
              <li key={whatsapp.id} style={{ "--item-index": index }}>
                <button
                  type="button"
                  className={styles.number}
                  onClick={() => sendTo(whatsapp, message)}
                >
                  <span className={styles.numberIcon}>
                    <Icon name="chat" size={22} />
                  </span>
                  <span className={styles.numberText}>
                    <span className={styles.numberLabel}>{whatsapp.label}</span>
                    <span className={styles.numberValue}>+{whatsapp.number}</span>
                  </span>
                  <Icon name="arrowRight" size={18} className={styles.numberArrow} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {step === "sent" ? (
        <div className={cn(styles.body, styles.sent)}>
          <span className={styles.sentIcon}>
            <Icon name="checkCircle" size={44} strokeWidth={1.5} />
          </span>
          <p className={styles.sentText}>{labels.sentText}</p>
          <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className={styles.again}>
            {labels.openAgain}
          </a>
          <div className={styles.sentActions}>
            {source === "list" ? (
              <>
                <Button
                  variant="outline"
                  onClick={() => {
                    clearItems();
                    onClose();
                  }}
                >
                  <Icon name="trash" size={16} />
                  {labels.clearList}
                </Button>
                <Button onClick={onClose}>Keep list</Button>
              </>
            ) : (
              <Button onClick={onClose}>Done</Button>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}

/**
 * Quote checkout modal: customer details, WhatsApp number choice and a
 * confirmation step.
 */
export default function QuoteCheckout() {
  const { checkout, closeCheckout } = useQuote();
  const dialogRef = useRef(null);
  const isOpen = Boolean(checkout);

  // Keeps the native dialog in sync with React state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) closeCheckout();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={closeCheckout}
      onClick={handleBackdropClick}
      aria-labelledby="quote-checkout-title"
    >
      {checkout ? (
        <CheckoutSteps key={checkout.id} checkout={checkout} onClose={closeCheckout} />
      ) : null}
    </dialog>
  );
}

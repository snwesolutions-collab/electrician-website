
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Camera,
  Tv,
  Droplets,
  Flame,
  Settings,
  ArrowRight,
  ArrowLeft,
  Check,
  ShieldCheck,
  Clock,
  CalendarDays,
  MapPin,
  User,
  Phone,
  Mail,
  Upload,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import Navbar from "../../components/Navbar/Navbar";
import "./BookService.css";

// Paste your deployed Google Apps Script Web App URL here.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwOSr8B0al1plSSBgmfKjeHuPNX2NL0g0rdmaP-XjHTA0q8XZasDiWaKNZVJBSWTYbc1g/exechttps://script.google.com/macros/s/AKfycbwOSr8B0al1plSSBgmfKjeHuPNX2NL0g0rdmaP-XjHTA0q8XZasDiWaKNZVJBSWTYbc1g/exec";

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const serviceOptions = [
  {
    name: "Electrical Repair",
    icon: Zap,
    description: "Wiring, switches, lighting and electrical faults",
  },
  {
    name: "CCTV Installation",
    icon: Camera,
    description: "Camera installation and security systems",
  },
  {
    name: "Home automation",
    icon: Tv,
    description: "Smart lighting with alexa & Home theatres",
  },
  {
    name: "Networking",
    icon: Droplets,
    description: "Access points & Fire walls",
  },
  {
    name: "Fire Alarm Systems",
    icon: Flame,
    description: "Fire alarms and safety installations",
  },
  {
    name: "AMC Services",
    icon: Settings,
    description: "Annual maintenance and inspections",
  },
];

const timeSlots = [
  "09:00 AM - 11:00 AM",
  "11:00 AM - 01:00 PM",
  "01:00 PM - 03:00 PM",
  "03:00 PM - 05:00 PM",
  "05:00 PM - 07:00 PM",
];

const initialForm = {
  service: "",
  issue: "",
  description: "",
  urgency: "Normal",
  scheduleType: "slots",
  date: "",
  time: "",
  preferredDate: "",
  preferredTime: "",
  name: "",
  phone: "",
  email: "",
  address: "",
  area: "",
  city: "",
  state: "",
  pincode: "",
  photo: null,
};

function BookService() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Keep each booking step in browser history so Chrome's Back button
  // moves through the booking form instead of leaving the page.
  useEffect(() => {
    window.history.pushState({ bookingStep: 1 }, "", window.location.href);

    const handlePopState = (event) => {
      const previousStep = event.state?.bookingStep;

      if (Number.isInteger(previousStep) && previousStep >= 1 && previousStep <= 5) {
        setStep(previousStep);
        setError("");
      } else {
        // At step 1, keep the visitor on the booking page.
        window.history.pushState({ bookingStep: 1 }, "", window.location.href);
        setStep(1);
        setError("");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const goToStep = (targetStep) => {
    const safeStep = Math.max(1, Math.min(targetStep, 5));
    window.history.pushState({ bookingStep: safeStep }, "", window.location.href);
    setError("");
    setStep(safeStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updateForm = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
    setError("");
  };

  const nextStep = () => {
    if (step === 1 && !form.service) {
      setError("Please select a service to continue.");
      return;
    }

    if (step === 2 && !form.description.trim()) {
      setError("Please describe your service requirement.");
      return;
    }

    if (step === 3) {
      if (form.scheduleType === "slots" && (!form.date || !form.time)) {
        setError("Please select your appointment date and time slot.");
        return;
      }

      if (
        form.scheduleType === "request" &&
        (!form.preferredDate || !form.preferredTime)
      ) {
        setError("Please enter your preferred date and time.");
        return;
      }
    }

    if (step === 4) {
      if (
        !form.name.trim() ||
        !/^[6-9]\d{9}$/.test(form.phone) ||
        !form.address.trim() ||
        !form.area.trim() ||
        !form.city.trim() ||
        !form.state ||
        !/^\d{6}$/.test(form.pincode)
      ) {
        setError("Please enter all required details correctly.");
        return;
      }

      if (
        form.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ) {
        setError("Please enter a valid email address.");
        return;
      }
    }

    goToStep(step + 1);
  };

  const previousStep = () => {
    setError("");
    if (step > 1 && window.history.state?.bookingStep) {
      window.history.back();
    } else {
      goToStep(step - 1);
    }
  };

  const submitBooking = async (event) => {
    event.preventDefault();

    if (submitting) return;

    if (
      !GOOGLE_SCRIPT_URL ||
      GOOGLE_SCRIPT_URL === "PASTE_YOUR_WEB_APP_URL_HERE"
    ) {
      setError("Please add your Google Apps Script URL in BookService.jsx.");
      return;
    }

    setSubmitting(true);
    setError("");

    const appointmentDate =
      form.scheduleType === "slots" ? form.date : form.preferredDate;

    const appointmentTime =
      form.scheduleType === "slots" ? form.time : form.preferredTime;

    const fullAddress = `${form.address}, ${form.area}`;

    const completeDescription = [
      `Issue: ${form.issue || "General service request"}`,
      `Urgency: ${form.urgency}`,
      `Details: ${form.description}`,
      `Schedule type: ${form.scheduleType}`,
      `Preferred time: ${appointmentTime}`,
    ].join("\n");

    const payload = {
      action: "serviceBooking",
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      serviceType: form.service,
      description: completeDescription,
      address: fullAddress,
      city: form.city.trim(),
      state: form.state,
      pincode: form.pincode.trim(),
      preferredDate: appointmentDate,
    };

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || "Unable to submit your booking.");
      }

      setBooking({
        ...form,
        bookingId: result.reference,
        status: "Pending",
      });

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("Booking submission error:", err);
      setError(
        "We couldn't confirm your booking. Please try again. If the problem continues, contact our team."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  if (booking) {
    return (
      <>
        <Navbar />

        <main className="booking-page">
          <motion.div
            className="booking-success"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="success-icon">
              <CheckCircle2 size={48} />
            </div>

            <span className="booking-eyebrow">REQUEST SUBMITTED</span>

            <h1>Thank You!</h1>

            <p className="success-description">
              Your service request has been submitted.
              Our team will contact you to confirm your appointment.
            </p>

            <div className="booking-id-card">
              <span>YOUR BOOKING REFERENCE</span>
              <h2>{booking.bookingId}</h2>
              <span className="pending-status">{booking.status}</span>
            </div>

            <div className="success-details">
              <div>
                <span>Service</span>
                <strong>{booking.service}</strong>
              </div>

              <div>
                <span>Customer</span>
                <strong>{booking.name}</strong>
              </div>

              <div>
                <span>Appointment</span>
                <strong>
                  {booking.scheduleType === "slots"
                    ? `${booking.date} · ${booking.time}`
                    : `${booking.preferredDate} · ${booking.preferredTime}`}
                </strong>
              </div>

              <div>
                <span>Payment</span>
                <strong>Pay after quotation confirmation</strong>
              </div>
            </div>

            <div className="success-note">
              <ShieldCheck size={19} />
              No payment has been collected. Our team will
              confirm the service and quotation.
            </div>

            <a href="/" className="booking-primary-btn">
              Back to Home <ArrowRight size={18} />
            </a>
          </motion.div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="booking-page">
        <div className="booking-container">
          <motion.div
            className="booking-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="booking-eyebrow">
              MIDNIGHT ELECTRIC · SERVICE REQUEST
            </span>

            <h1>
              Book Your <span>Service.</span>
            </h1>

            <p>
              Tell us what you need. Our professional team
              will take care of the rest.
            </p>
          </motion.div>

          <div className="booking-progress">
            {[
              "Service",
              "Requirements",
              "Schedule",
              "Your Details",
              "Review",
            ].map((label, index) => {
              const number = index + 1;
              const completed = step > number;
              const active = step === number;

              return (
                <div
                  className={`progress-step ${
                    active ? "active" : ""
                  } ${completed ? "completed" : ""}`}
                  key={label}
                >
                  <div className="progress-circle">
                    {completed ? <Check size={16} /> : number}
                  </div>
                  <span>{label}</span>
                </div>
              );
            })}
          </div>

          <div className="booking-layout">
            <div className="booking-form-card">
              <div className="form-step-heading">
                <div>
                  <span>STEP 0{step} / 05</span>
                  <h2>
                    {[
                      "Choose your service",
                      "Tell us what you need",
                      "Choose your appointment",
                      "Your contact details",
                      "Review your booking",
                    ][step - 1]}
                  </h2>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  {step === 1 && (
                    <div className="service-selection">
                      <p className="form-description">
                        Select the service you require.
                      </p>

                      <div className="service-options-grid">
                        {serviceOptions.map((service) => {
                          const Icon = service.icon;
                          const active = form.service === service.name;

                          return (
                            <button
                              type="button"
                              key={service.name}
                              className={`service-option ${
                                active ? "selected" : ""
                              }`}
                              onClick={() =>
                                updateForm("service", service.name)
                              }
                            >
                              <div className="service-option-icon">
                                <Icon size={25} />
                              </div>

                              <div>
                                <h3>{service.name}</h3>
                                <p>{service.description}</p>
                              </div>

                              {active && <CheckCircle2 size={19} />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="form-fields">
                      <p className="form-description">
                        Give us a few details so we can understand
                        your requirement.
                      </p>

                      <label>
                        Problem / Requirement
                        <select
                          value={form.issue}
                          onChange={(e) =>
                            updateForm("issue", e.target.value)
                          }
                        >
                          <option value="">Select an issue</option>
                          <option>Installation</option>
                          <option>Repair</option>
                          <option>Maintenance</option>
                          <option>Inspection</option>
                          <option>Replacement</option>
                          <option>Other</option>
                        </select>
                      </label>

                      <label>
                        Describe your requirement *
                        <textarea
                          rows="5"
                          placeholder="Explain the issue or service you need..."
                          value={form.description}
                          onChange={(e) =>
                            updateForm("description", e.target.value)
                          }
                        />
                      </label>

                      <div className="field-label">Urgency</div>

                      <div className="urgency-options">
                        {["Normal", "Urgent"].map((value) => (
                          <button
                            type="button"
                            key={value}
                            className={`urgency-option ${
                              form.urgency === value ? "selected" : ""
                            }`}
                            onClick={() => updateForm("urgency", value)}
                          >
                            <Clock size={18} />
                            <span>{value}</span>
                          </button>
                        ))}
                      </div>

                      <label className="upload-box">
                        <Upload size={23} />
                        <strong>
                          {form.photo
                            ? form.photo.name
                            : "Upload a photo (optional)"}
                        </strong>
                        <span>Image files · Maximum 5 MB</span>

                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files[0];

                            if (file && file.size > 5 * 1024 * 1024) {
                              setError("Please select an image under 5 MB.");
                              return;
                            }

                            updateForm("photo", file || null);
                          }}
                        />
                      </label>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="form-fields">
                      <p className="form-description">
                        Choose an available appointment or request
                        a date and time that suits you.
                      </p>

                      <div className="schedule-tabs">
                        <button
                          type="button"
                          className={
                            form.scheduleType === "slots" ? "selected" : ""
                          }
                          onClick={() => updateForm("scheduleType", "slots")}
                        >
                          Available slots
                        </button>

                        <button
                          type="button"
                          className={
                            form.scheduleType === "request" ? "selected" : ""
                          }
                          onClick={() => updateForm("scheduleType", "request")}
                        >
                          Request a time
                        </button>
                      </div>

                      {form.scheduleType === "slots" ? (
                        <>
                          <label>
                            <CalendarDays size={17} />
                            Select appointment date *
                            <input
                              type="date"
                              min={today}
                              value={form.date}
                              onChange={(e) =>
                                updateForm("date", e.target.value)
                              }
                            />
                          </label>

                          <div className="field-label">
                            Select time slot *
                          </div>

                          <div className="time-slots">
                            {timeSlots.map((slot) => (
                              <button
                                type="button"
                                key={slot}
                                className={
                                  form.time === slot ? "selected" : ""
                                }
                                onClick={() => updateForm("time", slot)}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>

                          <p className="field-hint">
                            These are requested time preferences.
                            Final availability is subject to team confirmation.
                          </p>
                        </>
                      ) : (
                        <>
                          <label>
                            Preferred date *
                            <input
                              type="date"
                              min={today}
                              value={form.preferredDate}
                              onChange={(e) =>
                                updateForm("preferredDate", e.target.value)
                              }
                            />
                          </label>

                          <label>
                            Preferred time *
                            <select
                              value={form.preferredTime}
                              onChange={(e) =>
                                updateForm("preferredTime", e.target.value)
                              }
                            >
                              <option value="">Choose preferred time</option>
                              <option>Morning (9 AM - 12 PM)</option>
                              <option>Afternoon (12 PM - 4 PM)</option>
                              <option>Evening (4 PM - 7 PM)</option>
                              <option>Any time</option>
                            </select>
                          </label>

                          <p className="field-hint">
                            Our team will contact you to confirm
                            your requested appointment.
                          </p>
                        </>
                      )}
                    </div>
                  )}

                  {step === 4 && (
                    <div className="form-fields">
                      <p className="form-description">
                        Enter your contact details and service location.
                      </p>

                      <label>
                        <User size={17} />
                        Full name *
                        <input
                          type="text"
                          placeholder="Enter your full name"
                          value={form.name}
                          onChange={(e) =>
                            updateForm("name", e.target.value)
                          }
                        />
                      </label>

                      <label>
                        <Phone size={17} />
                        Mobile number *
                        <input
                          type="tel"
                          maxLength="10"
                          placeholder="10-digit mobile number"
                          value={form.phone}
                          onChange={(e) =>
                            updateForm(
                              "phone",
                              e.target.value.replace(/\D/g, "")
                            )
                          }
                        />
                      </label>

                      <label>
                        <Mail size={17} />
                        Email address (optional)
                        <input
                          type="email"
                          placeholder="example@email.com"
                          value={form.email}
                          onChange={(e) =>
                            updateForm("email", e.target.value)
                          }
                        />
                      </label>

                      <label>
                        <MapPin size={17} />
                        House / Flat / Building *
                        <input
                          type="text"
                          placeholder="House number, apartment name"
                          value={form.address}
                          onChange={(e) =>
                            updateForm("address", e.target.value)
                          }
                        />
                      </label>

                      <label>
                        Street / Area *
                        <input
                          type="text"
                          placeholder="Enter your street or area"
                          value={form.area}
                          onChange={(e) =>
                            updateForm("area", e.target.value)
                          }
                        />
                      </label>

                      <div className="form-two-columns">
                        <label>
                          City *
                          <input
                            type="text"
                            placeholder="City"
                            value={form.city}
                            onChange={(e) =>
                              updateForm("city", e.target.value)
                            }
                          />
                        </label>

                        <label>
                          State *
                          <select
                            value={form.state}
                            onChange={(e) =>
                              updateForm("state", e.target.value)
                            }
                          >
                            <option value="">Select state</option>
                            {indianStates.map((state) => (
                              <option key={state} value={state}>
                                {state}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>

                      <label>
                        PIN code *
                        <input
                          type="text"
                          maxLength="6"
                          placeholder="6-digit PIN"
                          value={form.pincode}
                          onChange={(e) =>
                            updateForm(
                              "pincode",
                              e.target.value.replace(/\D/g, "")
                            )
                          }
                        />
                      </label>
                    </div>
                  )}

                  {step === 5 && (
                    <div className="review-content">
                      <p className="form-description">
                        Please check your details before submitting.
                      </p>

                      <div className="review-group">
                        <div className="review-heading">
                          <h3>Selected service</h3>
                          <button type="button" onClick={() => goToStep(1)}>
                            Edit
                          </button>
                        </div>

                        <strong>{form.service}</strong>
                        <p>{form.issue || "General service request"}</p>
                        <p>{form.description}</p>
                        <span className="review-tag">
                          {form.urgency} Priority
                        </span>
                      </div>

                      <div className="review-group">
                        <div className="review-heading">
                          <h3>Appointment</h3>
                          <button type="button" onClick={() => goToStep(3)}>
                            Edit
                          </button>
                        </div>

                        {form.scheduleType === "slots" ? (
                          <>
                            <strong>{form.date}</strong>
                            <p>{form.time}</p>
                          </>
                        ) : (
                          <>
                            <strong>{form.preferredDate}</strong>
                            <p>{form.preferredTime}</p>
                            <span className="review-tag">
                              Preferred time request
                            </span>
                          </>
                        )}
                      </div>

                      <div className="review-group">
                        <div className="review-heading">
                          <h3>Customer details</h3>
                          <button type="button" onClick={() => goToStep(4)}>
                            Edit
                          </button>
                        </div>

                        <strong>{form.name}</strong>
                        <p>{form.phone}</p>
                        <p>{form.email || "No email provided"}</p>
                        <p>
                          {form.address}, {form.area}, {form.city},{" "}
                          {form.state} - {form.pincode}
                        </p>
                      </div>

                      <div className="payment-later-note">
                        <ShieldCheck size={21} />
                        <div>
                          <strong>No advance payment required</strong>
                          <p>
                            Our team will assess your requirement,
                            confirm the quotation and explain the
                            payment process.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {error && (
                <div className="booking-error">
                  <AlertCircle size={17} />
                  {error}
                </div>
              )}

              <div className="booking-form-actions">
                {step > 1 && (
                  <button
                    type="button"
                    className="booking-back-btn"
                    onClick={previousStep}
                    disabled={submitting}
                  >
                    <ArrowLeft size={17} />
                    Back
                  </button>
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    className="booking-primary-btn"
                    onClick={nextStep}
                  >
                    Continue <ArrowRight size={17} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="booking-primary-btn"
                    onClick={submitBooking}
                    disabled={submitting}
                  >
                    {submitting ? (
                      "Submitting..."
                    ) : (
                      <>
                        Confirm Booking <Check size={18} />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            <aside className="booking-sidebar">
              <div className="booking-help-card">
                <span className="booking-eyebrow">
                  WHY MIDNIGHT ELECTRIC?
                </span>

                <h3>Reliable service. Professional care.</h3>

                <div className="help-feature">
                  <ShieldCheck size={22} />
                  <div>
                    <strong>Professional technicians</strong>
                    <p>Experienced service professionals.</p>
                  </div>
                </div>

                <div className="help-feature">
                  <Clock size={22} />
                  <div>
                    <strong>Convenient scheduling</strong>
                    <p>Request a time that works for you.</p>
                  </div>
                </div>

                <div className="help-feature">
                  <CheckCircle2 size={22} />
                  <div>
                    <strong>Transparent quotation</strong>
                    <p>Review the price before proceeding.</p>
                  </div>
                </div>
              </div>

              <div className="booking-support-card">
                <Phone size={22} />
                <h3>Need assistance?</h3>
                <p>
                  Contact our team if you need help with your booking.
                </p>
                <a href="tel:+910000000000">
                  Call Support <ArrowRight size={15} />
                </a>
              </div>

              <div className="booking-secure-note">
                <ShieldCheck size={17} />
                Your submitted details should be handled securely.
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}

export default BookService;

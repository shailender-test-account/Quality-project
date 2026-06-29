import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import "./../styles/main.css";
import { registerUser } from "../services/authservice.js";

const EMAIL_RX = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

const PW_COLORS = ["#E24B4A", "#FA8C16", "#1EC99B", "#1EC99B"];

function getPwStrength(pw) {
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

function FloatField({
  id, label, icon, type = "text", value, onChange, error, valid,
  isPw = false, autocomplete, children,
}) {
  const [focused, setFocused] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [shaking, setShaking] = useState(false);
  const prevError = useRef(error);

  useEffect(() => {
    if (error && error !== prevError.current) {
      setShaking(true);
      const t = setTimeout(() => setShaking(false), 350);
      return () => clearTimeout(t);
    }
    prevError.current = error;
  }, [error]);

  const lifted = focused || value.length > 0;
  const inputType = isPw ? (showPw ? "text" : "password") : type;

  const wrapClass = [
    "rg-float-wrap",
    focused ? "focused" : "",
    error ? "has-error" : "",
    valid && !error ? "is-valid" : "",
    shaking ? "rg-shake" : "",
  ].filter(Boolean).join(" ");

  return (
    <div className="rg-field">
      <div className={wrapClass}>
        <i className={`ti ${icon} rg-icon`} aria-hidden="true" />
        <input
          id={id}
          className="rg-input"
          type={inputType}
          value={value}
          placeholder={label}
          autoComplete={autocomplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={onChange}
          style={isPw ? { paddingRight: 40 } : {}}
        />
        <label
          className={`rg-float-label${lifted ? " lifted" : ""}`}
          htmlFor={id}
        >
          {label}
        </label>
        {isPw && (
          <button
            type="button"
            className="rg-eye"
            aria-label="Toggle password visibility"
            onClick={() => setShowPw(p => !p)}
          >
            <i className={`ti ${showPw ? "ti-eye-off" : "ti-eye"}`} aria-hidden="true" />
          </button>
        )}
        {children}
      </div>
      <div className={`rg-err-msg${error ? " visible" : ""}`}>
        <i className="ti ti-alert-circle" aria-hidden="true" />
        <span>{error}</span>
      </div>
    </div>
  );
}

function SelectField({ id, label, icon, value, onChange, error, valid, options }) {
  const [focused, setFocused] = useState(false);
  const [shaking, setShaking] = useState(false);
  const prevError = useRef(error);

  useEffect(() => {
    if (error && error !== prevError.current) {
      setShaking(true);
      const t = setTimeout(() => setShaking(false), 350);
      return () => clearTimeout(t);
    }
    prevError.current = error;
  }, [error]);

  const lifted = focused || value.length > 0;

  const wrapClass = [
    "rg-float-wrap",
    focused ? "focused" : "",
    error ? "has-error" : "",
    valid && !error ? "is-valid" : "",
    shaking ? "rg-shake" : "",
  ].filter(Boolean).join(" ");

  return (
    <div className="rg-field">
      <div className={wrapClass}>
        <i className={`ti ${icon} rg-icon`} aria-hidden="true" />
        <select
          id={id}
          className="rg-select"
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={onChange}
        >
          <option value="" />
          {options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <i className="ti ti-chevron-down rg-select-arrow" aria-hidden="true" />
        <label className={`rg-float-label${lifted ? " lifted" : ""}`} htmlFor={id}>
          {label}
        </label>
      </div>
      <div className={`rg-err-msg${error ? " visible" : ""}`}>
        <i className="ti ti-alert-circle" aria-hidden="true" />
        <span>{error}</span>
      </div>
    </div>
  );
}

function Toast({ toast }) {
  const key = useRef(0);
  if (toast) key.current++;

  return (
    <div className={`rg-toast-wrap${toast ? " show" : ""}`} role="alert" aria-live="assertive">
      {toast && (
        <div className={`rg-toast ${toast.type}`} key={key.current}>
          <div className="rg-toast-icon">
            <i className={`ti ${toast.type === "success" ? "ti-check" : "ti-x"}`} aria-hidden="true" />
          </div>
          <div>
            <div className="rg-toast-title">{toast.title}</div>
            <div className="rg-toast-sub">{toast.sub}</div>
          </div>
          <div className="rg-toast-bar" />
        </div>
      )}
    </div>
  );
}

const ROLES = [
  { value: "assembly", label: "Assembly" },
  { value: "qa", label: "QA" },
  { value: "management", label: "Management" },
  { value: "admin", label: "Admin" },
];

export default function Register() {
  const [fields, setFields] = useState({
    fullName: "", username: "", email: "",
    role: "", site: "", password: "", confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  // Memoize field validation status
  const fieldValidity = useMemo(() => {
    const validity = {};
    Object.keys(fields).forEach(field => {
      validity[field] = touched[field] && !errors[field] && fields[field].length > 0;
    });
    return validity;
  }, [fields, touched, errors]);

  // Memoize password strength
  const pwStrength = useMemo(() => getPwStrength(fields.password), [fields.password]);
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];

  // Memoize field setters using useCallback
  const setField = useCallback((field) => {
    return (e) => {
      setFields(f => ({ ...f, [field]: e.target.value }));
      setErrors(er => ({ ...er, [field]: "" }));
      setTouched(t => ({ ...t, [field]: true }));
    };
  }, []);

  // Memoize validation function
  const validate = useCallback(() => {
    const errs = {};
    if (!fields.fullName.trim()) errs.fullName = "Full name is required.";
    if (!fields.username.trim()) errs.username = "Username is required.";
    else if (fields.username.trim().length < 3) errs.username = "Minimum 3 characters.";
    else if (fields.username.trim().length > 50) errs.username = "Maximum 50 characters.";
    if (!fields.email.trim()) errs.email = "Email is required.";
    else if (!EMAIL_RX.test(fields.email)) errs.email = "Enter a valid email address.";
    if (!fields.role) errs.role = "Select a role.";
    if (!fields.password) errs.password = "Password is required.";
    else if (fields.password.length < 6) errs.password = "Minimum 6 characters.";
    if (!fields.confirm) errs.confirm = "Confirm your password.";
    else if (fields.confirm !== fields.password) errs.confirm = "Passwords do not match.";
    return errs;
  }, [fields]);

  // Memoize toast function
  const showToast = useCallback((type, title, sub) => {
    setToast({ type, title, sub });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3700);
  }, []);

  // Memoize submit handler
  const handleSubmit = useCallback(async () => {
    const errs = validate();
    const allTouched = Object.keys(fields).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(allTouched);

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      showToast("error", "Fix the errors below", "Check the highlighted fields and try again.");
      return;
    }

    setLoading(true);

    try {
      // Prepare user data for API
      const userData = {
        fullName: fields.fullName.trim(),
        username: fields.username.trim(),
        email: fields.email.trim(),
        role: fields.role,
        site: fields.site.trim() || undefined, // Optional field
        password: fields.password,
      };

      // Call the actual API service
      const response = await registerUser(userData);

      // Handle successful registration
      if (response.success) {
        showToast(
          "success", 
          "Account created!", 
          response.message || "Welcome to Cryptiony — you can sign in now."
        );
        
        // Reset form
        setFields({ fullName: "", username: "", email: "", role: "", site: "", password: "", confirm: "" });
        setErrors({});
        setTouched({});
      } else {
        // Handle API error response
        showToast(
          "error", 
          "Registration failed", 
          response.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      // Handle network or other errors
      console.error("Registration error:", error);
      
      // Extract error message from the error object
      let errorMessage = "Unable to create account. Please try again.";
      
      if (error.response) {
        // Server responded with error status
        const serverError = error.response.data;
        if (serverError.message) {
          errorMessage = serverError.message;
        } else if (serverError.errors && Array.isArray(serverError.errors)) {
          errorMessage = serverError.errors.join(", ");
        }
      } else if (error.message) {
        // Network or other error
        errorMessage = error.message;
      }
      
      showToast("error", "Registration failed", errorMessage);
    } finally {
      setLoading(false);
    }
  }, [fields, validate, showToast]);

  // Cleanup toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current);
      }
    };
  }, []);

  return (
    <>
      <Toast toast={toast} />
      <div className="rg-page">
        <div className="rg-card">
          <div className="rg-header">
            <div className="rg-logo">C</div>
            <span className="rg-brand">Cryptiony</span>
            <span className="rg-badge">
              <i className="ti ti-shield-check" style={{ fontSize: 12 }} aria-hidden="true" />
              Secure
            </span>
          </div>

          <h1 className="rg-title">Create your account</h1>
          <p className="rg-subtitle">Join thousands managing crypto taxes effortlessly.</p>

          <div className="rg-grid">
            <FloatField
              id="f-fullname" label="Full name" icon="ti-id-badge"
              value={fields.fullName} onChange={setField("fullName")}
              error={errors.fullName} valid={fieldValidity.fullName}
              autocomplete="name"
            />

            <FloatField
              id="f-username" label="Username" icon="ti-at"
              value={fields.username} onChange={setField("username")}
              error={errors.username} valid={fieldValidity.username}
              autocomplete="username"
            />

            <div className="rg-col-full">
              <FloatField
                id="f-email" label="Email address" icon="ti-mail" type="email"
                value={fields.email} onChange={setField("email")}
                error={errors.email} valid={fieldValidity.email}
                autocomplete="email"
              />
            </div>

            <SelectField
              id="f-role" label="Role" icon="ti-briefcase"
              value={fields.role} onChange={setField("role")}
              error={errors.role} valid={fieldValidity.role}
              options={ROLES}
            />

            <FloatField
              id="f-site" label="Site (optional)" icon="ti-building-factory"
              value={fields.site} onChange={setField("site")}
              error={errors.site} valid={false}
              autocomplete="organization"
            />

            <div className="rg-col-full">
              <FloatField
                id="f-password" label="Password" icon="ti-lock"
                value={fields.password} onChange={setField("password")}
                error={errors.password} valid={fieldValidity.password}
                isPw autocomplete="new-password"
              />
              <div className="rg-strength" aria-label={`Password strength: ${strengthLabels[pwStrength]}`}>
                {[0, 1, 2, 3].map(i => (
                  <div
                    key={i}
                    className="rg-strength-bar"
                    style={{ background: i < pwStrength ? PW_COLORS[pwStrength - 1] : undefined }}
                  />
                ))}
              </div>
              {fields.password.length > 0 && (
                <div
                  className="rg-pw-hint"
                  style={{ color: pwStrength <= 1 ? "#E24B4A" : pwStrength === 2 ? "#FA8C16" : "#1EC99B" }}
                >
                  {strengthLabels[pwStrength]} password
                </div>
              )}
            </div>

            <div className="rg-col-full">
              <FloatField
                id="f-confirm" label="Confirm password" icon="ti-lock-check"
                value={fields.confirm} onChange={setField("confirm")}
                error={errors.confirm} valid={fieldValidity.confirm}
                isPw autocomplete="new-password"
              />
            </div>
          </div>

          <button
            className="rg-submit"
            type="button"
            disabled={loading}
            onClick={handleSubmit}
            aria-label="Create account"
          >
            {loading
              ? <><div className="rg-spinner" /><span>Creating account…</span></>
              : <><i className="ti ti-user-plus" style={{ fontSize: 16, verticalAlign: -2 }} aria-hidden="true" /><span>Create account</span></>
            }
          </button>

          <div className="rg-footer">
            Already have an account?{" "}
            <a className="rg-link" href="#">Sign in</a>
          </div>
        </div>
      </div>
    </>
  );
}
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./../styles/main.css";
import { loginUser } from "../services/authservice.js";
import { setCredentials } from "../redux/slices/authslices.js";


const EMAIL_RX = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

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

export default function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [fields, setFields] = useState({
        email: "",
        password: "",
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
        if (!fields.email.trim()) {
            errs.email = "Email is required.";
        } else if (!EMAIL_RX.test(fields.email)) {
            errs.email = "Enter a valid email address.";
        }
        if (!fields.password) {
            errs.password = "Password is required.";
        } else if (fields.password.length < 6) {
            errs.password = "Minimum 6 characters.";
        }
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
                email: fields.email.trim(),
                password: fields.password,
            };

            // Call the actual API service
            const response = await loginUser(userData);

            // Handle successful login
            if (response.success) {
                // Store user data and token in Redux
                dispatch(setCredentials(
                    {
                        user:response.user,
                        token:response.token
                    }
                   
                ));

                // Store token in localStorage for persistence
                localStorage.setItem('token', response.token);
                localStorage.setItem('user', JSON.stringify(response.user));

                showToast(
                    "success",
                    "Welcome back!",
                    response.message || "You have been successfully logged in."
                );

                // Reset form
                setFields({ email: "", password: "" });
                setErrors({});
                setTouched({});

                // Navigate to dashboard after successful login
                setTimeout(() => {
                    navigate("/admin/dashboard");
                }, 500);
            } else {
                // Handle API error response
                showToast(
                    "error",
                    "Login failed",
                    response.message || "Invalid email or password. Please try again."
                );
            }
        } catch (error) {
            // Handle network or other errors
            console.error("Login error:", error);

            // Extract error message from the error object
            let errorMessage = "Unable to login. Please try again.";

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

            showToast("error", "Login failed", errorMessage);
        } finally {
            setLoading(false);
        }
    }, [fields, validate, showToast, dispatch, navigate]);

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
                <div className="rg-card" style={{ maxWidth: "480px" }}>
                    <div className="rg-header">
                        <div className="rg-logo">C</div>
                        <span className="rg-brand">Cryptiony</span>
                        <span className="rg-badge">
                            <i className="ti ti-shield-check" style={{ fontSize: 12 }} aria-hidden="true" />
                            Secure
                        </span>
                    </div>

                    <h1 className="rg-title">Welcome back</h1>
                    <p className="rg-subtitle">Sign in to your account to continue managing your crypto taxes.</p>

                    <div className="rg-grid" style={{ gridTemplateColumns: "1fr" }}>
                        <div className="rg-col-full">
                            <FloatField
                                id="f-email" label="Email address" icon="ti-mail" type="email"
                                value={fields.email} onChange={setField("email")}
                                error={errors.email} valid={fieldValidity.email}
                                autocomplete="email"
                            />
                        </div>

                        <div className="rg-col-full">
                            <FloatField
                                id="f-password" label="Password" icon="ti-lock"
                                value={fields.password} onChange={setField("password")}
                                error={errors.password} valid={fieldValidity.password}
                                isPw autocomplete="current-password"
                            />
                            <div style={{ textAlign: "right", marginTop: "8px" }}>
                                <a className="rg-link" href="#" style={{ fontSize: "14px" }}>
                                    Forgot password?
                                </a>
                            </div>
                        </div>
                    </div>

                    <button
                        className="rg-submit"
                        type="button"
                        disabled={loading}
                        onClick={handleSubmit}
                        aria-label="Sign in"
                    >
                        {loading
                            ? <><div className="rg-spinner" /><span>Signing in…</span></>
                            : <><i className="ti ti-login" style={{ fontSize: 16, verticalAlign: -2 }} aria-hidden="true" /><span>Sign in</span></>
                        }
                    </button>

                    <div className="rg-footer">
                        Don't have an account?{" "}
                        <a className="rg-link" href="/register">Create one</a>
                    </div>
                </div>
            </div>
        </>
    );
}
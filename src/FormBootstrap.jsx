import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const initialData = { name: '', email: '', password: '' };
const initialTouched = { name: false, email: false, password: false };

const validateAll = (data) => {
  const nextErrors = {};

  if (!data.name.trim()) {
    nextErrors.name = 'Name is required';
  } else if (data.name.trim().length < 2) {
    nextErrors.name = 'Name must be at least 2 characters';
  }

  if (!data.email.trim()) {
    nextErrors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    nextErrors.email = 'Enter a valid email address';
  }

  if (!data.password) {
    nextErrors.password = 'Password is required';
  } else if (data.password.length < 8) {
    nextErrors.password = 'Password must be at least 8 characters';
  } else if (!/[A-Z]/.test(data.password) || !/\d/.test(data.password)) {
    nextErrors.password = 'Use at least one capital letter and one number';
  }

  return nextErrors;
};

function FormBootstrap() {
  const [formData, setFormData] = useState(initialData);
  const [touched, setTouched] = useState(initialTouched);
  const [errors, setErrors] = useState(validateAll(initialData));
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextData = { ...formData, [name]: value };
    setFormData(nextData);
    setErrors(validateAll(nextData));
    setSubmitted(false);
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched({ ...touched, [name]: true });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateAll(formData);
    setErrors(validation);
    setTouched({ name: true, email: true, password: true });

    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
      setFormData(initialData);
      setTouched(initialTouched);
      setErrors(validateAll(initialData));
    }
  };

  const isInvalid = (field) => touched[field] && !!errors[field];
  const isValid = (field) => touched[field] && !errors[field];
  const hasErrors = Object.keys(errors).length > 0;
  const isComplete = Object.values(formData).every((value) => value.trim().length > 0);
  const disableSubmit = hasErrors || !isComplete;

  return (
    <div className="app-shell">
      <div className="bg-shape bg-shape-1" />
      <div className="bg-shape bg-shape-2" />

      <div className="container py-5 position-relative">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-sm border-0 glass-card fade-in-up">
              <div className="card-body p-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h3 className="mb-0 heading-accent">Sign up</h3>
                  <span className="badge bg-light text-primary fw-semibold pulse-soft">Live</span>
                </div>
                <p className="text-muted mb-4">Enter your details to enable live validation.</p>

                {submitted && (
                  <div className="alert alert-success soft-alert" role="alert" aria-live="polite">
                    Form submitted successfully.
                  </div>
                )}

                <form noValidate onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="name">Full name</label>
                    <input
                      id="name"
                      name="name"
                      className={`form-control ${isInvalid('name') ? 'is-invalid' : ''} ${isValid('name') ? 'is-valid' : ''}`}
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Jane Doe"
                    />
                    {errors.name && touched.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`form-control ${isInvalid('email') ? 'is-invalid' : ''} ${isValid('email') ? 'is-valid' : ''}`}
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="you@example.com"
                    />
                    {errors.email && touched.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="mb-4">
                    <label className="form-label" htmlFor="password">Password</label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      className={`form-control ${isInvalid('password') ? 'is-invalid' : ''} ${isValid('password') ? 'is-valid' : ''}`}
                      value={formData.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="At least 8 characters"
                    />
                    {errors.password && touched.password && <div className="invalid-feedback">{errors.password}</div>}
                    <small className="text-muted">Use one capital letter, one number, and a minimum of 8 characters.</small>
                  </div>

                  <button className="btn btn-primary w-100 btn-animated" type="submit" disabled={disableSubmit}>
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FormBootstrap;

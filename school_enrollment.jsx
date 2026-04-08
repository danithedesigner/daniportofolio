import { useState } from "react";

const STEPS = [
  { id: 1, label: "Parent Info", icon: "👤" },
  { id: 2, label: "Child Info", icon: "🎒" },
  { id: 3, label: "Academic", icon: "📚" },
  { id: 4, label: "Health & Docs", icon: "🏥" },
  { id: 5, label: "Confirm", icon: "✅" },
];

const initialForm = {
  // Parent
  parentFirstName: "",
  parentLastName: "",
  relationship: "",
  parentEmail: "",
  parentPhone: "",
  parentAddress: "",
  parentCity: "",
  parentNationalId: "",
  // Second parent / guardian
  secondParentName: "",
  secondParentPhone: "",
  secondParentRelationship: "",
  // Child
  childFirstName: "",
  childLastName: "",
  childDob: "",
  childGender: "",
  childNationality: "",
  childBirthCertNumber: "",
  childLanguage: "",
  // Academic
  enrollmentYear: "",
  gradeApplying: "",
  previousSchool: "",
  previousGrade: "",
  reasonForTransfer: "",
  // Health
  bloodGroup: "",
  allergies: "",
  medicalConditions: "",
  doctorName: "",
  doctorPhone: "",
  // Docs
  hasBirthCert: false,
  hasPhotos: false,
  hasMedicalRecord: false,
  hasPreviousReport: false,
  // Agreement
  agreeTerms: false,
  agreePrivacy: false,
};

export default function App() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validateStep = () => {
    const e = {};
    if (step === 1) {
      if (!form.parentFirstName) e.parentFirstName = "Required";
      if (!form.parentLastName) e.parentLastName = "Required";
      if (!form.relationship) e.relationship = "Required";
      if (!form.parentEmail || !/\S+@\S+\.\S+/.test(form.parentEmail))
        e.parentEmail = "Valid email required";
      if (!form.parentPhone) e.parentPhone = "Required";
      if (!form.parentAddress) e.parentAddress = "Required";
    }
    if (step === 2) {
      if (!form.childFirstName) e.childFirstName = "Required";
      if (!form.childLastName) e.childLastName = "Required";
      if (!form.childDob) e.childDob = "Required";
      if (!form.childGender) e.childGender = "Required";
      if (!form.childNationality) e.childNationality = "Required";
    }
    if (step === 3) {
      if (!form.enrollmentYear) e.enrollmentYear = "Required";
      if (!form.gradeApplying) e.gradeApplying = "Required";
    }
    if (step === 5) {
      if (!form.agreeTerms) e.agreeTerms = "You must agree to proceed";
      if (!form.agreePrivacy) e.agreePrivacy = "You must agree to proceed";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validateStep()) setStep((s) => Math.min(s + 1, 5));
  };
  const prev = () => setStep((s) => Math.max(s - 1, 1));
  const handleSubmit = () => {
    if (validateStep()) setSubmitted(true);
  };

  const Field = ({ label, name, type = "text", required, placeholder, children }) => (
    <div style={styles.field}>
      <label style={styles.label}>
        {label} {required && <span style={styles.req}>*</span>}
      </label>
      {children || (
        <input
          type={type}
          value={form[name]}
          onChange={(e) => update(name, e.target.value)}
          placeholder={placeholder}
          style={{
            ...styles.input,
            ...(errors[name] ? styles.inputError : {}),
          }}
        />
      )}
      {errors[name] && <span style={styles.errorMsg}>{errors[name]}</span>}
    </div>
  );

  const Select = ({ label, name, required, options }) => (
    <div style={styles.field}>
      <label style={styles.label}>
        {label} {required && <span style={styles.req}>*</span>}
      </label>
      <select
        value={form[name]}
        onChange={(e) => update(name, e.target.value)}
        style={{
          ...styles.input,
          ...(errors[name] ? styles.inputError : {}),
        }}
      >
        <option value="">— Select —</option>
        {options.map((o) => (
          <option key={o.value || o} value={o.value || o}>
            {o.label || o}
          </option>
        ))}
      </select>
      {errors[name] && <span style={styles.errorMsg}>{errors[name]}</span>}
    </div>
  );

  const Textarea = ({ label, name, required, placeholder }) => (
    <div style={styles.field}>
      <label style={styles.label}>
        {label} {required && <span style={styles.req}>*</span>}
      </label>
      <textarea
        value={form[name]}
        onChange={(e) => update(name, e.target.value)}
        placeholder={placeholder}
        rows={3}
        style={styles.textarea}
      />
    </div>
  );

  const CheckDoc = ({ name, label }) => (
    <label style={styles.checkRow}>
      <input
        type="checkbox"
        checked={form[name]}
        onChange={(e) => update(name, e.target.checked)}
        style={styles.checkbox}
      />
      <span style={styles.checkLabel}>{label}</span>
    </label>
  );

  if (submitted) {
    return (
      <div style={styles.page}>
        <div style={styles.successCard}>
          <div style={styles.successIcon}>🎉</div>
          <h2 style={styles.successTitle}>Application Submitted!</h2>
          <p style={styles.successText}>
            Thank you, <strong>{form.parentFirstName} {form.parentLastName}</strong>!
            <br />
            Your enrollment application for{" "}
            <strong>{form.childFirstName} {form.childLastName}</strong> has been received.
          </p>
          <div style={styles.refBox}>
            <span style={styles.refLabel}>Reference Number</span>
            <span style={styles.refNum}>
              ENR-{new Date().getFullYear()}-{Math.floor(10000 + Math.random() * 90000)}
            </span>
          </div>
          <p style={styles.successNote}>
            Our admissions team will contact you within 3–5 business days at{" "}
            <strong>{form.parentEmail}</strong>.
          </p>
          <button style={styles.btnPrimary} onClick={() => { setSubmitted(false); setStep(1); setForm(initialForm); }}>
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.schoolLogo}>🏫</div>
          <div>
            <div style={styles.schoolName}>School Enrollment Portal</div>
            <div style={styles.schoolSub}>Student Registration Request</div>
          </div>
        </div>
      </header>

      <div style={styles.container}>
        {/* Stepper */}
        <div style={styles.stepper}>
          {STEPS.map((s, i) => (
            <div key={s.id} style={styles.stepperItem}>
              <div style={{
                ...styles.stepCircle,
                ...(step === s.id ? styles.stepActive : {}),
                ...(step > s.id ? styles.stepDone : {}),
              }}>
                {step > s.id ? "✓" : s.icon}
              </div>
              <div style={{
                ...styles.stepLabel,
                color: step >= s.id ? "#1a3a5c" : "#aab",
              }}>{s.label}</div>
              {i < STEPS.length - 1 && (
                <div style={{
                  ...styles.stepLine,
                  background: step > s.id ? "#2e7d32" : "#dde",
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div style={styles.card}>
          {/* Step 1: Parent Info */}
          {step === 1 && (
            <div>
              <h2 style={styles.stepTitle}>Parent / Guardian Information</h2>
              <p style={styles.stepDesc}>Please provide your personal details as the primary contact.</p>
              <div style={styles.grid2}>
                <Field label="First Name" name="parentFirstName" required placeholder="Jean" />
                <Field label="Last Name" name="parentLastName" required placeholder="Uwimana" />
              </div>
              <Select label="Relationship to Child" name="relationship" required
                options={["Father", "Mother", "Legal Guardian", "Grandparent", "Other"]} />
              <div style={styles.grid2}>
                <Field label="Email Address" name="parentEmail" type="email" required placeholder="jean@email.com" />
                <Field label="Phone Number" name="parentPhone" type="tel" required placeholder="+250 7XX XXX XXX" />
              </div>
              <Field label="National ID / Passport Number" name="parentNationalId" placeholder="1 XXXX X XXXXXXX X XX" />
              <Field label="Home Address" name="parentAddress" required placeholder="Street, District" />
              <Field label="City / Town" name="parentCity" placeholder="Kigali" />

              <div style={styles.divider} />
              <h3 style={styles.subTitle}>Second Parent / Guardian (Optional)</h3>
              <div style={styles.grid2}>
                <Field label="Full Name" name="secondParentName" placeholder="Marie Uwimana" />
                <Field label="Phone Number" name="secondParentPhone" type="tel" placeholder="+250 7XX XXX XXX" />
              </div>
              <Select label="Relationship to Child" name="secondParentRelationship"
                options={["Father", "Mother", "Legal Guardian", "Grandparent", "Other"]} />
            </div>
          )}

          {/* Step 2: Child Info */}
          {step === 2 && (
            <div>
              <h2 style={styles.stepTitle}>Child's Information</h2>
              <p style={styles.stepDesc}>Enter the details of the student to be enrolled.</p>
              <div style={styles.grid2}>
                <Field label="First Name" name="childFirstName" required placeholder="Amani" />
                <Field label="Last Name" name="childLastName" required placeholder="Uwimana" />
              </div>
              <div style={styles.grid2}>
                <Field label="Date of Birth" name="childDob" type="date" required />
                <Select label="Gender" name="childGender" required options={["Male", "Female"]} />
              </div>
              <div style={styles.grid2}>
                <Field label="Nationality" name="childNationality" required placeholder="Rwandan" />
                <Field label="Birth Certificate Number" name="childBirthCertNumber" placeholder="XXXX/XXXX" />
              </div>
              <Select label="Primary Language Spoken at Home" name="childLanguage" required
                options={["Kinyarwanda", "French", "English", "Swahili", "Other"]} />
            </div>
          )}

          {/* Step 3: Academic */}
          {step === 3 && (
            <div>
              <h2 style={styles.stepTitle}>Academic Information</h2>
              <p style={styles.stepDesc}>Tell us about the grade level and academic background.</p>
              <div style={styles.grid2}>
                <Select label="Academic Year" name="enrollmentYear" required
                  options={["2025–2026", "2026–2027"]} />
                <Select label="Grade Applying For" name="gradeApplying" required
                  options={[
                    "Nursery", "Pre-Primary 1", "Pre-Primary 2",
                    "P1", "P2", "P3", "P4", "P5", "P6",
                    "S1", "S2", "S3", "S4", "S5", "S6",
                  ]} />
              </div>
              <Field label="Previous School Name" name="previousSchool" placeholder="Name of last school attended" />
              <Field label="Last Grade / Class Completed" name="previousGrade" placeholder="e.g. P4, S2" />
              <Textarea label="Reason for Transfer / Enrollment" name="reasonForTransfer"
                placeholder="Briefly describe why you are enrolling your child in this school…" />
            </div>
          )}

          {/* Step 4: Health & Docs */}
          {step === 4 && (
            <div>
              <h2 style={styles.stepTitle}>Health & Required Documents</h2>
              <p style={styles.stepDesc}>Medical information and document checklist.</p>
              <div style={styles.grid2}>
                <Select label="Blood Group" name="bloodGroup"
                  options={["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−", "Unknown"]} />
                <Field label="Doctor / Health Center Name" name="doctorName" placeholder="Dr. Kamali / Kigali HC" />
              </div>
              <Field label="Doctor / Health Center Phone" name="doctorPhone" type="tel" placeholder="+250 7XX XXX XXX" />
              <Textarea label="Known Allergies" name="allergies" placeholder="Food, medication, environmental…" />
              <Textarea label="Medical Conditions / Special Needs" name="medicalConditions"
                placeholder="Any conditions the school should be aware of…" />

              <div style={styles.divider} />
              <h3 style={styles.subTitle}>Document Checklist</h3>
              <p style={{ color: "#556", fontSize: 13, marginBottom: 12 }}>
                Tick the documents you will bring on enrollment day.
              </p>
              <div style={styles.docGrid}>
                <CheckDoc name="hasBirthCert" label="Birth Certificate (original + copy)" />
                <CheckDoc name="hasPhotos" label="Passport-size Photos (2 copies)" />
                <CheckDoc name="hasMedicalRecord" label="Vaccination / Medical Record" />
                <CheckDoc name="hasPreviousReport" label="Previous School Report Card" />
              </div>
            </div>
          )}

          {/* Step 5: Confirm */}
          {step === 5 && (
            <div>
              <h2 style={styles.stepTitle}>Review & Submit</h2>
              <p style={styles.stepDesc}>Please review the summary below before submitting.</p>

              {[
                {
                  title: "Parent / Guardian",
                  rows: [
                    ["Name", `${form.parentFirstName} ${form.parentLastName}`],
                    ["Relationship", form.relationship],
                    ["Email", form.parentEmail],
                    ["Phone", form.parentPhone],
                    ["Address", `${form.parentAddress}${form.parentCity ? ", " + form.parentCity : ""}`],
                  ],
                },
                {
                  title: "Child",
                  rows: [
                    ["Name", `${form.childFirstName} ${form.childLastName}`],
                    ["Date of Birth", form.childDob],
                    ["Gender", form.childGender],
                    ["Nationality", form.childNationality],
                  ],
                },
                {
                  title: "Academic",
                  rows: [
                    ["Academic Year", form.enrollmentYear],
                    ["Grade Applying", form.gradeApplying],
                    ["Previous School", form.previousSchool || "—"],
                  ],
                },
              ].map((section) => (
                <div key={section.title} style={styles.summaryBlock}>
                  <div style={styles.summaryTitle}>{section.title}</div>
                  {section.rows.map(([k, v]) => (
                    <div key={k} style={styles.summaryRow}>
                      <span style={styles.summaryKey}>{k}</span>
                      <span style={styles.summaryVal}>{v || "—"}</span>
                    </div>
                  ))}
                </div>
              ))}

              <div style={styles.divider} />
              <div style={styles.field}>
                <label style={styles.checkRow}>
                  <input type="checkbox" checked={form.agreeTerms}
                    onChange={(e) => update("agreeTerms", e.target.checked)} style={styles.checkbox} />
                  <span style={styles.checkLabel}>
                    I confirm that the information provided is accurate and true to the best of my knowledge.
                  </span>
                </label>
                {errors.agreeTerms && <span style={styles.errorMsg}>{errors.agreeTerms}</span>}
              </div>
              <div style={styles.field}>
                <label style={styles.checkRow}>
                  <input type="checkbox" checked={form.agreePrivacy}
                    onChange={(e) => update("agreePrivacy", e.target.checked)} style={styles.checkbox} />
                  <span style={styles.checkLabel}>
                    I agree that this school may use the provided information for student registration and communication purposes.
                  </span>
                </label>
                {errors.agreePrivacy && <span style={styles.errorMsg}>{errors.agreePrivacy}</span>}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div style={styles.navRow}>
            {step > 1 && (
              <button style={styles.btnSecondary} onClick={prev}>← Back</button>
            )}
            <div style={{ flex: 1 }} />
            {step < 5 ? (
              <button style={styles.btnPrimary} onClick={next}>Continue →</button>
            ) : (
              <button style={styles.btnSubmit} onClick={handleSubmit}>
                Submit Application ✓
              </button>
            )}
          </div>
        </div>

        <div style={styles.footer}>
          &copy; {new Date().getFullYear()} School Enrollment Portal · All information is kept confidential
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e8f0fe 0%, #f0f7f4 100%)",
    fontFamily: "'Georgia', 'Times New Roman', serif",
  },
  header: {
    background: "#1a3a5c",
    padding: "18px 32px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.18)",
  },
  headerInner: {
    maxWidth: 780,
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  schoolLogo: { fontSize: 36 },
  schoolName: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  schoolSub: { color: "#a8c7e8", fontSize: 13, marginTop: 2 },
  container: { maxWidth: 780, margin: "0 auto", padding: "32px 16px 48px" },
  stepper: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    marginBottom: 28,
    gap: 0,
    position: "relative",
  },
  stepperItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    flex: 1,
  },
  stepCircle: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    background: "#fff",
    border: "2px solid #ccd",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    zIndex: 1,
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    transition: "all 0.3s",
  },
  stepActive: {
    border: "3px solid #1a3a5c",
    background: "#1a3a5c",
    color: "#fff",
    boxShadow: "0 4px 14px rgba(26,58,92,0.3)",
  },
  stepDone: {
    border: "2px solid #2e7d32",
    background: "#2e7d32",
    color: "#fff",
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: "600",
    marginTop: 6,
    textAlign: "center",
    letterSpacing: 0.3,
  },
  stepLine: {
    position: "absolute",
    top: 22,
    left: "calc(50% + 22px)",
    width: "calc(100% - 44px)",
    height: 2,
    background: "#dde",
    transition: "background 0.3s",
  },
  card: {
    background: "#fff",
    borderRadius: 16,
    padding: "36px 40px",
    boxShadow: "0 8px 32px rgba(26,58,92,0.10)",
    border: "1px solid #e4eaf3",
  },
  stepTitle: {
    color: "#1a3a5c",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 6,
    marginTop: 0,
  },
  stepDesc: { color: "#667", fontSize: 14, marginBottom: 24 },
  subTitle: { color: "#1a3a5c", fontSize: 16, marginTop: 0, marginBottom: 14 },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" },
  field: { marginBottom: 18 },
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: "600",
    color: "#334",
    marginBottom: 6,
    letterSpacing: 0.2,
  },
  req: { color: "#c0392b" },
  input: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: 8,
    border: "1.5px solid #d0d8e8",
    fontSize: 14,
    color: "#223",
    background: "#fafcff",
    boxSizing: "border-box",
    outline: "none",
    fontFamily: "inherit",
    transition: "border 0.2s",
  },
  inputError: { border: "1.5px solid #c0392b", background: "#fff5f5" },
  textarea: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: 8,
    border: "1.5px solid #d0d8e8",
    fontSize: 14,
    color: "#223",
    background: "#fafcff",
    boxSizing: "border-box",
    outline: "none",
    fontFamily: "inherit",
    resize: "vertical",
  },
  errorMsg: { color: "#c0392b", fontSize: 12, marginTop: 4, display: "block" },
  divider: { borderTop: "1px solid #eef", margin: "24px 0" },
  checkRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    cursor: "pointer",
    marginBottom: 10,
  },
  checkbox: { marginTop: 2, accentColor: "#1a3a5c", width: 16, height: 16 },
  checkLabel: { fontSize: 14, color: "#334", lineHeight: 1.5 },
  docGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 },
  navRow: { display: "flex", alignItems: "center", marginTop: 32, gap: 12 },
  btnPrimary: {
    background: "#1a3a5c",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "12px 28px",
    fontSize: 15,
    fontWeight: "bold",
    cursor: "pointer",
    letterSpacing: 0.3,
    fontFamily: "inherit",
  },
  btnSecondary: {
    background: "#fff",
    color: "#1a3a5c",
    border: "2px solid #1a3a5c",
    borderRadius: 8,
    padding: "11px 24px",
    fontSize: 15,
    fontWeight: "bold",
    cursor: "pointer",
    fontFamily: "inherit",
  },
  btnSubmit: {
    background: "linear-gradient(135deg, #2e7d32, #388e3c)",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "12px 32px",
    fontSize: 15,
    fontWeight: "bold",
    cursor: "pointer",
    letterSpacing: 0.3,
    fontFamily: "inherit",
    boxShadow: "0 4px 14px rgba(46,125,50,0.3)",
  },
  summaryBlock: {
    background: "#f5f8ff",
    borderRadius: 10,
    padding: "14px 18px",
    marginBottom: 14,
    border: "1px solid #e0e8f5",
  },
  summaryTitle: {
    fontWeight: "bold",
    color: "#1a3a5c",
    fontSize: 13,
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 14,
    padding: "4px 0",
    borderBottom: "1px solid #e8eef8",
  },
  summaryKey: { color: "#667", flex: 1 },
  summaryVal: { color: "#223", fontWeight: "600", flex: 2, textAlign: "right" },
  successCard: {
    maxWidth: 480,
    margin: "80px auto",
    background: "#fff",
    borderRadius: 20,
    padding: "48px 40px",
    textAlign: "center",
    boxShadow: "0 12px 40px rgba(26,58,92,0.12)",
  },
  successIcon: { fontSize: 64, marginBottom: 16 },
  successTitle: { color: "#1a3a5c", fontSize: 26, fontWeight: "bold", marginBottom: 12 },
  successText: { color: "#445", fontSize: 15, lineHeight: 1.7, marginBottom: 24 },
  refBox: {
    background: "#f0f7f4",
    border: "2px solid #2e7d32",
    borderRadius: 10,
    padding: "14px 20px",
    marginBottom: 20,
  },
  refLabel: { display: "block", fontSize: 11, color: "#2e7d32", fontWeight: "bold", letterSpacing: 1, marginBottom: 4 },
  refNum: { fontSize: 22, color: "#1a3a5c", fontWeight: "bold", letterSpacing: 2 },
  successNote: { color: "#667", fontSize: 13, marginBottom: 28 },
  footer: {
    textAlign: "center",
    color: "#99a",
    fontSize: 12,
    marginTop: 32,
    letterSpacing: 0.3,
  },
};

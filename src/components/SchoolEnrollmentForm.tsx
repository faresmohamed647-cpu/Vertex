import { useState, type FormEvent } from 'react';
import { CheckCircle2, CreditCard, Lock, ShieldCheck, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SchoolEnrollmentFormProps {
  programName: string;
}

export function SchoolEnrollmentForm({ programName }: SchoolEnrollmentFormProps) {
  const { lang } = useLanguage();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState('');
  const [idType, setIdType] = useState<'national-id' | 'passport'>('passport');
  const [idRef, setIdRef] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [certificates, setCertificates] = useState('');
  const [paymentModule, setPaymentModule] = useState<'full-invoice' | 'modular' | 'institutional'>('full-invoice');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const validateStep1 = () => {
    if (!fullName.trim()) {
      setError(lang === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full legal name.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(lang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please provide a valid email address.');
      return false;
    }
    if (!idRef.trim()) {
      setError(
        lang === 'ar'
          ? 'يرجى إدخال رقم مرجعي مبدئي للهوية/جواز السفر أو كتابة "يُقدّم عند التأكيد".'
          : 'Please enter a preliminary ID/Passport reference code or note "Provided at verification".'
      );
      return false;
    }
    setError('');
    return true;
  };

  const validateStep2 = () => {
    if (!affiliation.trim()) {
      setError(
        lang === 'ar'
          ? 'يرجى إدخال جهة العمل أو الانتماء المؤسسي.'
          : 'Please specify your hospital, laboratory, or institutional affiliation.'
      );
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateStep1() || !validateStep2()) return;
    if (!privacyAccepted) {
      setError(
        lang === 'ar'
          ? 'يرجى الموافقة على إشعار الخصوصية وحماية البيانات قبل الإرسال.'
          : 'Please acknowledge the privacy and data-handling notice before submitting.'
      );
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-xl bg-[var(--v-surface)] border border-[var(--v-teal)]/60 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-[var(--v-teal)] mx-auto" />
        <h5 className="font-display text-2xl font-medium text-[var(--v-ink)]">
          {lang === 'ar' ? 'تم استلام طلب التسجيل المبدئي' : 'Division Enrollment Application Recorded'}
        </h5>
        <p className="text-xs sm:text-sm text-[var(--v-muted)] max-w-lg mx-auto leading-relaxed">
          {lang === 'ar'
            ? `شكراً لك، ${fullName}. تم تسجيل طلبك لبرنامج "${programName}" (${affiliation}) وسيتم التواصل معك عبر ${email} لاستكمال التحقق الرسمي وإجراءات الرسوم عبر القنوات الآمنة.`
            : `Thank you, ${fullName}. Your preliminary enrollment request for "${programName}" (${affiliation}) has been recorded. Admissions will contact ${email} for secure verification and confirmed payment module instructions.`}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setStep(1);
          }}
          className="px-5 py-2 text-xs font-medium text-[var(--v-ink)] bg-[var(--v-bg)] border border-[var(--v-border-strong)] hover:border-[var(--v-accent)] rounded-md transition-colors"
        >
          {lang === 'ar' ? 'تقديم طلب آخر' : 'Start Another Enrollment'}
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 rounded-xl bg-[var(--v-surface)] border border-[var(--v-border-strong)] space-y-6">
      {/* Privacy & Data-Handling Safeguard Banner */}
      <div className="flex items-start gap-3 p-4 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)] text-xs text-[var(--v-muted)] leading-relaxed">
        <Lock className="w-4 h-4 text-[var(--v-gold)] shrink-0 mt-0.5" />
        <p>
          {lang === 'ar'
            ? 'إشعار الخصوصية وأمن البيانات: يجمع هذا النموذج بيانات الالتحاق والتفضيل المبدئي فقط. لا تطلب المنصة رفع صور الهوية/جواز السفر أو إدخال أرقام البطاقات البنكية هنا؛ وتُستكمل التحققات الرسمية والدفع عبر القنوات المؤسسية المؤمنة لاحقاً.'
            : 'Privacy & Data-Handling Notice: This structured intake captures preliminary enrollment details only. Do not enter full sensitive identity numbers or payment card numbers; official document verification and secure billing are handled exclusively through verified institutional channels after admissions review.'}
        </p>
      </div>

      {/* Step Indicator */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { num: 1 as const, label: lang === 'ar' ? '1. البيانات الشخصية' : '1. Applicant Identity', icon: User },
          { num: 2 as const, label: lang === 'ar' ? '2. المؤهلات والانتماء' : '2. Affiliations & Certificates', icon: ShieldCheck },
          { num: 3 as const, label: lang === 'ar' ? '3. نظام الدفع والتأكيد' : '3. Payment Module & Submit', icon: CreditCard },
        ].map((item) => {
          const Icon = item.icon;
          const active = step === item.num;
          const done = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                if (item.num < step) setStep(item.num);
              }}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-md border text-[11px] sm:text-xs font-medium transition-colors ${
                active
                  ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] border-[var(--v-accent)]'
                  : done
                  ? 'bg-[var(--v-elevated)] text-[var(--v-teal)] border-[var(--v-teal)]/60'
                  : 'bg-[var(--v-bg)] text-[var(--v-muted)] border-[var(--v-border)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-[var(--v-teal)] bg-[var(--v-bg)] border border-[var(--v-teal)]/50 rounded-md px-3.5 py-2.5">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="enroll-name" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                  {lang === 'ar' ? 'الاسم الكامل (كما يظهر في الشهادة)' : 'Full Name (As Printed on Certificate)'}
                </label>
                <input
                  id="enroll-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={lang === 'ar' ? 'د. / أ. الاسم الكامل' : 'Dr. / Specialist Full Name'}
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                />
              </div>
              <div>
                <label htmlFor="enroll-email" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                  {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <input
                  id="enroll-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@hospital.org"
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="enroll-id-type" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                  {lang === 'ar' ? 'نوع الهوية / جواز السفر' : 'ID / Passport Type'}
                </label>
                <select
                  id="enroll-id-type"
                  value={idType}
                  onChange={(e) => setIdType(e.target.value as 'national-id' | 'passport')}
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
                >
                  <option value="passport">{lang === 'ar' ? 'جواز سفر (Passport)' : 'Passport Reference'}</option>
                  <option value="national-id">{lang === 'ar' ? 'بطاقة هوية وطنية (National ID)' : 'National ID Reference'}</option>
                </select>
              </div>
              <div>
                <label htmlFor="enroll-id-ref" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                  {lang === 'ar' ? 'رمز مرجعي للهوية / الجواز (آخر 4 أرقام أو ملاحظة)' : 'ID / Passport Reference (Last 4 chars or Note)'}
                </label>
                <input
                  id="enroll-id-ref"
                  type="text"
                  value={idRef}
                  onChange={(e) => setIdRef(e.target.value)}
                  placeholder={lang === 'ar' ? 'مثال: آخر 4 أرقام أو "عند التأكيد"' : 'e.g., Last 4 characters or "At verification"'}
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  if (validateStep1()) setStep(2);
                }}
                className="px-6 py-2.5 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
              >
                {lang === 'ar' ? 'التالي: الانتماء والمؤهلات' : 'Next: Affiliations & Certificates'}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label htmlFor="enroll-affiliation" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                {lang === 'ar' ? 'الانتماء المؤسسي (المستشفى / المختبر / الجامعة)' : 'Institutional Affiliations (Hospital / Laboratory / University)'}
              </label>
              <input
                id="enroll-affiliation"
                type="text"
                value={affiliation}
                onChange={(e) => setAffiliation(e.target.value)}
                placeholder={lang === 'ar' ? 'مثال: مختبر الميكروبيولوجيا — مستشفى ...' : 'e.g., Microbiology Dept., Regional Medical Center'}
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
              />
            </div>

            <div>
              <label htmlFor="enroll-certs" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                {lang === 'ar' ? 'الشهادات والمؤهلات العلمية السابقة' : 'Prior Certificates & Academic Qualifications'}
              </label>
              <textarea
                id="enroll-certs"
                rows={3}
                value={certificates}
                onChange={(e) => setCertificates(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'اذكر الدرجة العلمية وأي شهادات مهنية أو دورات سابقة (بدون إرفاق ملفات).'
                    : 'List your highest degree and relevant laboratory/clinical certificates (text summary only).'
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 text-xs font-medium text-[var(--v-ink)] border border-[var(--v-border-strong)] hover:bg-[var(--v-elevated)] rounded-md transition-colors"
              >
                {lang === 'ar' ? 'السابق' : 'Back'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (validateStep2()) setStep(3);
                }}
                className="px-6 py-2.5 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
              >
                {lang === 'ar' ? 'التالي: وحدة الدفع' : 'Next: Payment Modules'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <span className="block text-xs font-medium text-[var(--v-ink)]/85 mb-2">
                {lang === 'ar' ? 'اختيار آلية السداد المفضلة (Payment Modules)' : 'Preferred Payment Module (Invoice Coordination)'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    {
                      id: 'full-invoice',
                      title: lang === 'ar' ? 'دفعة كاملة (فاتورة رسمية)' : 'Single Cohort Invoice',
                      desc: lang === 'ar' ? 'سداد موحد عند تأكيد المقعد' : 'Full fee upon seat confirmation',
                    },
                    {
                      id: 'modular',
                      title: lang === 'ar' ? 'أقساط حسب الوحدات' : 'Modular Installment',
                      desc: lang === 'ar' ? 'مجدول عبر وحدات المنهج' : 'Scheduled across curriculum modules',
                    },
                    {
                      id: 'institutional',
                      title: lang === 'ar' ? 'رعاية مؤسسية / مستشفى' : 'Institutional Sponsorship',
                      desc: lang === 'ar' ? 'فوترة موجهة لجهة العمل' : 'Billed to hospital or lab sponsor',
                    },
                  ] as const
                ).map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentModule(pm.id)}
                    className={`text-start p-3.5 rounded-md border transition-colors ${
                      paymentModule === pm.id
                        ? 'bg-[var(--v-elevated)] border-[var(--v-teal)]'
                        : 'bg-[var(--v-bg)] border-[var(--v-border)] hover:border-[var(--v-border-strong)]'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[var(--v-ink)] mb-1">{pm.title}</p>
                    <p className="text-[11px] text-[var(--v-muted)]">{pm.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[var(--v-muted)] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={privacyAccepted}
                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                className="mt-0.5 accent-[var(--v-accent)]"
              />
              <span>
                {lang === 'ar'
                  ? 'أقر بأن هذا التسجيل المبدئي لا يتضمن سداداً إلكترونياً فورياً وأن مراجعة الوثائق والدفع تتم لاحقاً عبر القنوات الآمنة المعتمدة في VERTEX.'
                  : 'I understand that this preliminary registration collects no live card payment and that official verification and billing are completed securely via VERTEX Admissions.'}
              </span>
            </label>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 text-xs font-medium text-[var(--v-ink)] border border-[var(--v-border-strong)] hover:bg-[var(--v-elevated)] rounded-md transition-colors"
              >
                {lang === 'ar' ? 'السابق' : 'Back'}
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
              >
                {lang === 'ar' ? 'إرسال طلب الالتحاق' : 'Submit Division Enrollment'}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

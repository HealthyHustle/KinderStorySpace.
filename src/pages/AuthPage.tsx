import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff, KeyRound, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { assetUrl } from '../utils/assets';
import { BrandLogo } from '../components/BrandLogo';
import { FloatingDecorations } from '../components/FloatingDecorations';
import type { UserStatus } from '../types';

interface AuthPageProps {
  mode: 'login' | 'register';
}

const USER_STATUS_OPTIONS: { value: UserStatus; label: string; desc: string }[] = [
  { value: 'Mahasiswa', label: 'Mahasiswa PGPAUD', desc: 'Akses cerita interaktif, modul kuliah, & kuis' },
  { value: 'Guru', label: 'Guru PAUD', desc: 'Inspirasi storytelling & media kelas PAUD' },
  { value: 'Dosen', label: 'Dosen PGPAUD', desc: 'Bahan ajar & pendamping perkuliahan' },
  { value: 'Orang Tua', label: 'Orang Tua', desc: 'Membaca cerita edukatif bersama anak' },
];

export const AuthPage: React.FC<AuthPageProps> = ({ mode }) => {
  const { login, register, requestPasswordReset, authProvider } = useAuth();
  const navigate = useNavigate();

  // Shared state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Register-only state
  const [fullName, setFullName] = useState('');
  const [userStatus, setUserStatus] = useState<UserStatus>('Mahasiswa');
  const [institution, setInstitution] = useState('');
  const [noInstitution, setNoInstitution] = useState(false);

  // Forgot password state
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [generatedCodeHint, setGeneratedCodeHint] = useState('');
  const [forgotStep, setForgotStep] = useState<'request' | 'confirm'>('request');

  // Accessible polite live region for validation sync (modern-web-guidance `validate-input-after-interaction`)
  const announcerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setErrorMsg('');
    setSuccessMsg('');
    setShowForgot(false);
  }, [mode]);

  const handleFieldBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const el = e.currentTarget;
    const isValid = el.validity.valid;
    el.setAttribute('aria-invalid', isValid ? 'false' : 'true');
    const errId = el.dataset.error;
    if (errId) {
      const currentDesc = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errId);
      if (!isValid) currentDesc.push(errId);
      if (currentDesc.length) el.setAttribute('aria-describedby', currentDesc.join(' '));
      else el.removeAttribute('aria-describedby');

      if (!isValid && announcerRef.current) {
        const errNode = document.getElementById(errId);
        if (errNode) {
          announcerRef.current.textContent = errNode.textContent || '';
        }
      }
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email.trim() || !password) {
      setErrorMsg('Harap lengkapi alamat Gmail dan password Anda.');
      return;
    }

    setSubmitting(true);
    try {
      const loggedIn = await login(email, password);
      setSuccessMsg(`Login berhasil! Mengarahkan ke ${loggedIn.role === 'admin' ? 'Admin Dashboard' : 'Beranda'}...`);
      setTimeout(() => {
        navigate(loggedIn.role === 'admin' ? '/admin' : '/home', { replace: true });
      }, 350);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal login. Periksa kembali akun Anda.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Nama lengkap minimal terdiri dari 2 karakter.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Masukkan format alamat Gmail/email yang valid (contoh: nama@gmail.com).');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password minimal terdiri dari 6 karakter.');
      return;
    }
    if (!noInstitution && institution.trim().length < 2) {
      setErrorMsg('Isi nama instansi Anda atau centang "Tidak Ada Instansi".');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        fullName,
        userStatus,
        email,
        password,
        institution,
        noInstitution,
      });
      setSuccessMsg('Registrasi berhasil! Selamat datang di Kinder Story Space.');
      setTimeout(() => {
        navigate('/home', { replace: true });
      }, 450);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Registrasi gagal. Coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setSubmitting(true);
    try {
      const res = await requestPasswordReset(forgotEmail);
      setSuccessMsg(res.message);
      if (res.localResetCode) {
        setGeneratedCodeHint(res.localResetCode);
        setForgotStep('confirm');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal mengirim permintaan reset password.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setSubmitting(true);
    try {
      const res = await api.resetPassword({
        email: forgotEmail,
        code: resetCode,
        newPassword,
      });
      setSuccessMsg(res.message);
      setShowForgot(false);
      setForgotStep('request');
      setEmail(forgotEmail);
      setPassword('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal memperbarui password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-dvh relative flex items-center justify-center px-4 py-8">
      <FloatingDecorations variant="auth" />
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <div className="relative z-10 w-full max-w-5xl kss-shell overflow-hidden grid lg:grid-cols-12">
        {/* Left Playful Showcase Panel */}
        <div
          className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden"
          style={{
            background: 'linear-gradient(160deg, #D5F2FF 0%, #EAF8FF 52%, #FFF2F8 100%)',
          }}
        >
          <div>
            <BrandLogo size="lg" showTagline />
            <h1 className="font-display text-3xl lg:text-[2rem] font-bold text-[#20233A] mt-6 leading-snug">
              Masuk ke Dunia Cerita &amp; Belajar PGPAUD!
            </h1>
            <p className="text-[#4D5876] mt-3 text-sm leading-relaxed">
              Platform edukasi interaktif untuk mahasiswa PGPAUD, guru PAUD, dosen, dan orang tua, lengkap dengan
              10 buku cerita dwibahasa dan 6 modul pembelajaran PGPAUD.
            </p>
          </div>

          <div className="my-6 relative">
            <img
              src={assetUrl('assets/hero/hero-storybook.svg')}
              alt="Ilustrasi anak membaca buku cerita terbuka Kinder Story Space"
              fetchPriority="high"
              className="w-full max-w-xs mx-auto rounded-3xl drop-shadow-md"
            />
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-xs font-bold text-[#1D6B99] shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#F5A7CE]" aria-hidden="true" />
                10 Cerita Anak Dwibahasa
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-xs font-bold text-[#6C4FB3] shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3BA7D9]" aria-hidden="true" />
                6 Modul PGPAUD &amp; Kuis
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-white/85 border border-[#CBEBFF] p-3.5 text-xs text-[#4A5572]">
            <p className="font-bold text-[#1D5B85] mb-1">
              Sistem Autentikasi Aktif: {authProvider === 'firebase' ? 'Firebase Auth + Firestore' : 'Backend Express + SQLite'}
            </p>
            <p className="m-0 leading-relaxed">
              Setiap pengguna wajib login terlebih dahulu. Akses Administrator diverifikasi melalui role khusus di
              backend/database.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 bg-white flex flex-col justify-center">
          {/* Mode Tabs */}
          <div className="inline-flex p-1.5 rounded-full bg-[#EAF8FF] border border-[#CBEBFF] self-start mb-6">
            <Link
              to="/login"
              className={`px-5 py-2 rounded-full font-display font-semibold text-sm no-underline transition ${
                mode === 'login' && !showForgot
                  ? 'bg-white text-[#186EA3] shadow-sm'
                  : 'text-[#54617F] hover:text-[#20233A]'
              }`}
            >
              Login
            </Link>
            <Link
              to="/register"
              className={`px-5 py-2 rounded-full font-display font-semibold text-sm no-underline transition ${
                mode === 'register'
                  ? 'bg-white text-[#186EA3] shadow-sm'
                  : 'text-[#54617F] hover:text-[#20233A]'
              }`}
            >
              Daftar Akun Baru
            </Link>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 rounded-2xl bg-[#FFF2F4] border-2 border-[#F9C6D0] px-4 py-3 text-sm font-semibold text-[#B3263B]"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="mb-4 flex items-start gap-2.5 rounded-2xl bg-[#EEFCF4] border-2 border-[#B3E8C9] px-4 py-3 text-sm font-semibold text-[#1B6E43]"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{successMsg}</span>
            </div>
          )}

          {mode === 'login' && !showForgot && (
            <form ref={formRef} onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#20233A]">Selamat Datang Kembali!</h2>
                <p className="text-sm text-[#56607E] mt-1">
                  Masuk menggunakan akun Gmail yang sudah terdaftar untuk melanjutkan membaca &amp; belajar.
                </p>
              </div>

              <div className="kss-field">
                <label htmlFor="login-email" className="block font-bold text-sm text-[#20233A] mb-1">
                  Alamat Gmail
                </label>
                <span id="login-email-hint" className="block text-xs text-[#606B8A] mb-1.5">
                  Format: namaanda@gmail.com
                </span>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  aria-invalid="false"
                  aria-describedby="login-email-hint"
                  data-error="login-email-error"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={handleFieldBlur}
                  placeholder="contoh: sari.pgpaud@gmail.com"
                  className="kss-input"
                />
                <div id="login-email-error" className="kss-error-msg">
                  <span role="img" aria-label="Error">⚠️</span> Masukkan alamat Gmail yang valid (contoh: nama@gmail.com).
                </div>
              </div>

              <div className="kss-field">
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="login-password" className="block font-bold text-sm text-[#20233A]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgot(true);
                      setForgotEmail(email);
                      setErrorMsg('');
                      setSuccessMsg('');
                    }}
                    className="text-xs font-bold text-[#278EC4] hover:underline bg-transparent border-0 cursor-pointer"
                  >
                    Lupa Password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    enterKeyHint="done"
                    required
                    minLength={6}
                    aria-invalid="false"
                    data-error="login-password-error"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={handleFieldBlur}
                    placeholder="Masukkan password Anda"
                    className="kss-input pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#56607E] hover:text-[#20233A] p-1 bg-transparent border-0 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <div id="login-password-error" className="kss-error-msg">
                  <span role="img" aria-label="Error">⚠️</span> Masukkan password minimal 6 karakter.
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="kss-btn-primary w-full py-3.5 text-base disabled:opacity-60"
              >
                {submitting ? 'Memverifikasi Akun...' : 'Login ke Kinder Story Space'}
              </button>

              <p className="text-center text-sm text-[#56607E] pt-2">
                Belum punya akun?{' '}
                <Link to="/register" className="font-bold text-[#2589C0] hover:underline">
                  Daftar Sekarang
                </Link>
              </p>
            </form>
          )}

          {mode === 'login' && showForgot && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#1E75A8]">
                <KeyRound className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[#20233A] m-0">Reset Password</h2>
              </div>
              <p className="text-sm text-[#56607E]">
                Masukkan Gmail terdaftar untuk membuat kode verifikasi reset password.
              </p>

              {forgotStep === 'request' ? (
                <form onSubmit={handleRequestReset} className="space-y-4">
                  <div className="kss-field">
                    <label htmlFor="forgot-email" className="block font-bold text-sm text-[#20233A] mb-1">
                      Alamat Gmail Terdaftar
                    </label>
                    <input
                      id="forgot-email"
                      name="forgot-email"
                      type="email"
                      autoComplete="username"
                      spellCheck={false}
                      required
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="nama@gmail.com"
                      className="kss-input"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="kss-btn-primary flex-1 py-3 text-sm disabled:opacity-60"
                    >
                      {submitting ? 'Memproses...' : 'Kirim Permintaan Reset'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForgot(false)}
                      className="kss-btn-outline px-5 py-3 text-sm"
                    >
                      Kembali
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleConfirmReset} className="space-y-4">
                  {generatedCodeHint && (
                    <div className="rounded-2xl bg-[#FFF9E3] border-2 border-[#FFD66B] p-3.5 text-xs text-[#6B4E00]">
                      <strong>Kode Verifikasi Lokal (Server Development):</strong>{' '}
                      <code className="px-2 py-0.5 rounded bg-white font-bold text-sm">{generatedCodeHint}</code>
                    </div>
                  )}
                  <div className="kss-field">
                    <label htmlFor="reset-code" className="block font-bold text-sm text-[#20233A] mb-1">
                      Kode Verifikasi 6 Digit
                    </label>
                    <input
                      id="reset-code"
                      name="reset-code"
                      type="text"
                      inputMode="numeric"
                      required
                      value={resetCode}
                      onChange={(e) => setResetCode(e.target.value)}
                      placeholder="Masukkan 6 digit kode"
                      className="kss-input"
                    />
                  </div>
                  <div className="kss-field">
                    <label htmlFor="reset-new-pw" className="block font-bold text-sm text-[#20233A] mb-1">
                      Password Baru (Minimal 6 karakter)
                    </label>
                    <input
                      id="reset-new-pw"
                      name="new-password"
                      type="password"
                      autoComplete="new-password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Buat password baru"
                      className="kss-input"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="kss-btn-primary flex-1 py-3 text-sm disabled:opacity-60"
                    >
                      {submitting ? 'Menyimpan...' : 'Simpan Password Baru'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowForgot(false);
                        setForgotStep('request');
                      }}
                      className="kss-btn-outline px-5 py-3 text-sm"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {mode === 'register' && (
            <form ref={formRef} onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#20233A]">Buat Akun Kinder Story Space</h2>
                <p className="text-sm text-[#56607E] mt-1">
                  Lengkapi data diri Anda untuk mulai mengakses koleksi buku cerita dan modul PGPAUD.
                </p>
              </div>

              {/* 1. Nama Lengkap */}
              <div className="kss-field">
                <label htmlFor="reg-fullname" className="block font-bold text-sm text-[#20233A] mb-1">
                  Nama Lengkap
                </label>
                <input
                  id="reg-fullname"
                  name="full-name"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  minLength={2}
                  aria-invalid="false"
                  data-error="reg-fullname-error"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  onBlur={handleFieldBlur}
                  placeholder="Contoh: Siti Rahmawati"
                  className="kss-input"
                />
                <div id="reg-fullname-error" className="kss-error-msg">
                  <span role="img" aria-label="Error">⚠️</span> Masukkan nama lengkap minimal 2 karakter.
                </div>
              </div>

              {/* 2. Status Pengguna */}
              <div>
                <span className="block font-bold text-sm text-[#20233A] mb-1.5">Status Pengguna</span>
                <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Status Pengguna">
                  {USER_STATUS_OPTIONS.map((opt) => {
                    const active = userStatus === opt.value;
                    return (
                      <label
                        key={opt.value}
                        className={`flex flex-col rounded-2xl border-2 p-3 cursor-pointer transition ${
                          active
                            ? 'border-[#3BA7D9] bg-[#EAF8FF] shadow-sm'
                            : 'border-[#E2F2FF] bg-[#FAFDFF] hover:border-[#8ED8F5]'
                        }`}
                      >
                        <span className="flex items-center gap-2 font-display font-semibold text-sm text-[#20233A]">
                          <input
                            type="radio"
                            name="userStatus"
                            value={opt.value}
                            checked={active}
                            onChange={() => setUserStatus(opt.value)}
                            className="accent-[#3BA7D9]"
                          />
                          {opt.label}
                        </span>
                        <span className="text-[11px] text-[#5B6785] mt-1 pl-5">{opt.desc}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 3. Gmail & 4. Password */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div className="kss-field">
                  <label htmlFor="reg-email" className="block font-bold text-sm text-[#20233A] mb-1">
                    Gmail
                  </label>
                  <span id="reg-email-hint" className="block text-xs text-[#606B8A] mb-1">
                    Format: nama@gmail.com
                  </span>
                  <input
                    id="reg-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    spellCheck={false}
                    enterKeyHint="next"
                    required
                    aria-invalid="false"
                    aria-describedby="reg-email-hint"
                    data-error="reg-email-error"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={handleFieldBlur}
                    placeholder="nama@gmail.com"
                    className="kss-input"
                  />
                  <div id="reg-email-error" className="kss-error-msg">
                    <span role="img" aria-label="Error">⚠️</span> Masukkan alamat Gmail yang valid.
                  </div>
                </div>

                <div className="kss-field">
                  <label htmlFor="reg-password" className="block font-bold text-sm text-[#20233A] mb-1">
                    Password
                  </label>
                  <span id="reg-password-hint" className="block text-xs text-[#606B8A] mb-1">
                    Minimal 6 karakter
                  </span>
                  <div className="relative">
                    <input
                      id="reg-password"
                      name="new-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      enterKeyHint="next"
                      required
                      minLength={6}
                      aria-invalid="false"
                      aria-describedby="reg-password-hint"
                      data-error="reg-password-error"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onBlur={handleFieldBlur}
                      placeholder="Buat password aman"
                      className="kss-input pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#56607E] hover:text-[#20233A] p-1 bg-transparent border-0 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <div id="reg-password-error" className="kss-error-msg">
                    <span role="img" aria-label="Error">⚠️</span> Password minimal 6 karakter.
                  </div>
                </div>
              </div>

              {/* 5. Asal Instansi */}
              <div className="kss-field">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label htmlFor="reg-institution" className="block font-bold text-sm text-[#20233A]">
                    Asal Instansi
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E75A8] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={noInstitution}
                      onChange={(e) => {
                        setNoInstitution(e.target.checked);
                        if (e.target.checked) setInstitution('');
                      }}
                      className="accent-[#3BA7D9] w-4 h-4"
                    />
                    Tidak Ada Instansi
                  </label>
                </div>
                <input
                  id="reg-institution"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  enterKeyHint="done"
                  disabled={noInstitution}
                  required={!noInstitution}
                  value={noInstitution ? 'Tidak Ada Instansi' : institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Contoh: Universitas Pendidikan Indonesia / TK Ceria Nusantara"
                  className="kss-input disabled:bg-[#EEF6FB] disabled:text-[#667391]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="kss-btn-primary w-full py-3.5 text-base disabled:opacity-60"
              >
                {submitting ? 'Mendaftarkan Akun...' : 'Daftar Akun'}
              </button>

              <p className="text-center text-sm text-[#56607E] pt-1">
                Sudah punya akun?{' '}
                <Link to="/login" className="font-bold text-[#2589C0] hover:underline">
                  Login
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

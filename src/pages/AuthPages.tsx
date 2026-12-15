import { useEffect, useState } from 'react';
import {
  Check,
  KeyRound,
  LogOut,
  Package,
  User as UserIcon,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatETB } from '../data/products';

export function LoginPage() {
  const { currentUser, loginUser, resetPasswordByEmail, navigate } = useStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Forgot password inline panel
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetNewPass, setResetNewPass] = useState('');
  const [resetMsg, setResetMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    const res = loginUser(email, password);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    navigate('account');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim() || resetNewPass.length < 6) {
      setResetMsg({
        ok: false,
        text: 'Enter your registered email and a new password (min 6 characters).',
      });
      return;
    }
    const res = resetPasswordByEmail(resetEmail, resetNewPass);
    setResetMsg({ ok: res.ok, text: res.message });
    if (res.ok) {
      setEmail(resetEmail);
      setPassword('');
    }
  };

  const handleDemoFill = () => {
    setEmail('dawit@jrmobile.et');
    setPassword('Password123');
    setError('');
  };

  return (
    <div className="bg-white min-h-[75vh] flex items-center justify-center px-4 py-14">
      <div className="max-w-md w-full rounded-3xl border border-black/[0.08] bg-[#F5F5F7] p-7 sm:p-9 space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111113]">
            Customer Login
          </h1>
          <p className="text-sm text-[#6E6E73] mt-1">
            Sign in to view orders, leave reviews, and manage your JR Mobile profile.
          </p>
        </div>

        {currentUser && (
          <div className="rounded-2xl border border-[#FF6A00]/25 bg-white p-3.5 flex items-center justify-between gap-3">
            <p className="text-xs text-[#111113]">
              Signed in as <span className="font-bold">{currentUser.name}</span>.
            </p>
            <button
              type="button"
              onClick={() => navigate('account')}
              className="px-3 py-1.5 rounded-lg bg-[#111113] hover:bg-[#FF6A00] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              My Account
            </button>
          </div>
        )}

        {!forgotOpen ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-[#111113] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="text-xs font-semibold text-[#111113]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotOpen(true);
                    setResetMsg(null);
                  }}
                  className="text-xs font-semibold text-[#FF6A00] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-sm font-bold transition-colors"
            >
              Login
            </button>

            <button
              type="button"
              onClick={handleDemoFill}
              className="w-full py-2.5 rounded-xl border border-black/10 bg-white hover:bg-black/5 text-xs font-semibold text-[#111113] transition-colors"
            >
              Fill Demo Customer (dawit@jrmobile.et)
            </button>
          </form>
        ) : (
          <form onSubmit={handleForgotSubmit} noValidate className="space-y-4">
            <p className="text-xs text-[#6E6E73]">
              Enter your account email and choose a new password.
            </p>
            <div>
              <label
                htmlFor="reset-email"
                className="block text-xs font-semibold text-[#111113] mb-1.5"
              >
                Registered Email
              </label>
              <input
                id="reset-email"
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="dawit@jrmobile.et"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
            <div>
              <label
                htmlFor="reset-new-pass"
                className="block text-xs font-semibold text-[#111113] mb-1.5"
              >
                New Password
              </label>
              <input
                id="reset-new-pass"
                type="password"
                value={resetNewPass}
                onChange={(e) => setResetNewPass(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            {resetMsg && (
              <p
                className={`text-xs font-medium ${
                  resetMsg.ok ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {resetMsg.text}
              </p>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-black/10 bg-white text-xs font-semibold"
              >
                Back to Login
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-[#FF6A00] text-white text-xs font-bold"
              >
                Reset Password
              </button>
            </div>
          </form>
        )}

        <div className="pt-4 border-t border-black/[0.08] text-center text-xs text-[#6E6E73]">
          New to JR Mobile?{' '}
          <button
            type="button"
            onClick={() => navigate('register')}
            className="font-bold text-[#FF6A00] hover:underline"
          >
            Create an Account
          </button>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { registerUser, navigate } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) nextErrors.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (phone.trim().length < 9) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const res = registerUser({ name, email, phone, password });
    if (!res.ok) {
      setErrors({ email: res.message });
      return;
    }
    navigate('account');
  };

  return (
    <div className="bg-white min-h-[75vh] flex items-center justify-center px-4 py-14">
      <div className="max-w-md w-full rounded-3xl border border-black/[0.08] bg-[#F5F5F7] p-7 sm:p-9 space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111113]">
            Create Account
          </h1>
          <p className="text-sm text-[#6E6E73] mt-1">
            Join JR Mobile for faster checkout and warranty order tracking.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="reg-name"
              className="block text-xs font-semibold text-[#111113] mb-1.5"
            >
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Selamawit Tadesse"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
            />
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="block text-xs font-semibold text-[#111113] mb-1.5"
            >
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="reg-phone"
              className="block text-xs font-semibold text-[#111113] mb-1.5"
            >
              Phone Number
            </label>
            <input
              id="reg-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+251 9XX XXX XXX"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
            />
            {errors.phone && (
              <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="reg-pass"
              className="block text-xs font-semibold text-[#111113] mb-1.5"
            >
              Password
            </label>
            <input
              id="reg-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
            />
            {errors.password && (
              <p className="text-xs text-red-600 mt-1">{errors.password}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="reg-confirm"
              className="block text-xs font-semibold text-[#111113] mb-1.5"
            >
              Confirm Password
            </label>
            <input
              id="reg-confirm"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
            />
            {errors.confirmPassword && (
              <p className="text-xs text-red-600 mt-1">{errors.confirmPassword}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-sm font-bold transition-colors"
          >
            Create Account
          </button>
        </form>

        <div className="pt-4 border-t border-black/[0.08] text-center text-xs text-[#6E6E73]">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('login')}
            className="font-bold text-[#FF6A00] hover:underline"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export function AccountPage() {
  const {
    currentUser,
    orders,
    updateUserProfile,
    changePassword,
    logoutUser,
    navigate,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'orders'>(
    'orders'
  );

  // Profile form state
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [profileMsg, setProfileMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  useEffect(() => {
    setName(currentUser?.name || '');
    setEmail(currentUser?.email || '');
    setPhone(currentUser?.phone || '');
    setAddress(currentUser?.address || '');
  }, [currentUser?.id, currentUser?.name, currentUser?.email, currentUser?.phone, currentUser?.address]);

  // Password change state
  const [currPass, setCurrPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmNewPass, setConfirmNewPass] = useState('');
  const [passMsg, setPassMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  if (!currentUser) {
    return (
      <div className="bg-white min-h-[65vh] flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-[#111113]">Please log in</h1>
          <button
            type="button"
            onClick={() => navigate('login')}
            className="px-6 py-3 rounded-xl bg-[#FF6A00] text-white text-sm font-bold"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const userOrders = orders.filter(
    (o) =>
      o.userId === currentUser.id ||
      o.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
  );

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setProfileMsg({ ok: false, text: 'Name, email, and phone are required.' });
      return;
    }
    const res = updateUserProfile({ name, email, phone, address });
    setProfileMsg({ ok: res.ok, text: res.message });
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass.length < 6) {
      setPassMsg({
        ok: false,
        text: 'New password must be at least 6 characters.',
      });
      return;
    }
    if (newPass !== confirmNewPass) {
      setPassMsg({ ok: false, text: 'New passwords do not match.' });
      return;
    }
    const res = changePassword(currPass, newPass);
    setPassMsg({ ok: res.ok, text: res.message });
    if (res.ok) {
      setCurrPass('');
      setNewPass('');
      setConfirmNewPass('');
    }
  };

  return (
    <div className="bg-white min-h-[75vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-black/[0.08]">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111113]">
              My Account
            </h1>
            <p className="text-sm text-[#6E6E73] mt-1">
              Welcome back, {currentUser.name} ({currentUser.email})
            </p>
          </div>
          <button
            type="button"
            onClick={logoutUser}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 text-xs font-semibold text-[#111113] hover:text-red-600 hover:border-red-200 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Tabs */}
          <nav className="lg:col-span-3 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`inline-flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'orders'
                  ? 'bg-[#FF6A00] text-white'
                  : 'bg-[#F5F5F7] text-[#111113] hover:bg-[#EAEAEF]'
              }`}
            >
              <Package className="w-4 h-4" aria-hidden="true" />
              <span>Order History ({userOrders.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`inline-flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'profile'
                  ? 'bg-[#FF6A00] text-white'
                  : 'bg-[#F5F5F7] text-[#111113] hover:bg-[#EAEAEF]'
              }`}
            >
              <UserIcon className="w-4 h-4" aria-hidden="true" />
              <span>Personal Information</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('password')}
              className={`inline-flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'password'
                  ? 'bg-[#FF6A00] text-white'
                  : 'bg-[#F5F5F7] text-[#111113] hover:bg-[#EAEAEF]'
              }`}
            >
              <KeyRound className="w-4 h-4" aria-hidden="true" />
              <span>Change Password</span>
            </button>
          </nav>

          {/* Active Panel */}
          <div className="lg:col-span-9">
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-[#111113]">Order History</h2>
                {userOrders.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-[#F5F5F7] text-center space-y-3">
                    <p className="text-sm text-[#6E6E73]">
                      You haven’t placed any orders yet.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('shop')}
                      className="px-5 py-2.5 rounded-xl bg-[#FF6A00] text-white text-xs font-bold"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  userOrders.map((order) => (
                    <article
                      key={order.id}
                      className="p-6 rounded-2xl border border-black/[0.08] bg-white space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/[0.06]">
                        <div>
                          <p className="text-sm font-bold text-[#111113] font-mono">
                            {order.orderNumber}
                          </p>
                          <p className="text-xs text-[#6E6E73]">
                            Placed on {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-[#FF6A00]">
                            Status: {order.status}
                          </span>
                          <p className="text-sm font-extrabold text-[#111113] tabular-nums">
                            {formatETB(order.totalETB)}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {order.items.map((item) => (
                          <div
                            key={item.key}
                            className="flex items-center justify-between text-xs text-[#6E6E73]"
                          >
                            <span className="text-[#111113] font-medium">
                              {item.name} · {item.storage} · {item.color.name} ×{' '}
                              {item.quantity}
                            </span>
                            <span className="tabular-nums font-semibold text-[#111113]">
                              {formatETB(item.unitPriceETB * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <form
                onSubmit={handleProfileSave}
                className="p-6 sm:p-8 rounded-3xl bg-[#F5F5F7] border border-black/[0.06] space-y-5 max-w-2xl"
              >
                <h2 className="text-xl font-bold text-[#111113]">
                  Update Personal Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="acc-name"
                      className="block text-xs font-semibold text-[#111113] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="acc-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="acc-phone"
                      className="block text-xs font-semibold text-[#111113] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="acc-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="acc-email"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="acc-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="acc-address"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    Default Delivery Address
                  </label>
                  <input
                    id="acc-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Subcity, Woreda, Street..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                {profileMsg && (
                  <p
                    className={`text-xs font-medium flex items-center gap-1 ${
                      profileMsg.ok ? 'text-emerald-700' : 'text-red-600'
                    }`}
                  >
                    {profileMsg.ok && <Check className="w-3.5 h-3.5" />}
                    <span>{profileMsg.text}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-xs font-bold transition-colors"
                >
                  Save Changes
                </button>
              </form>
            )}

            {activeTab === 'password' && (
              <form
                onSubmit={handlePasswordSave}
                className="p-6 sm:p-8 rounded-3xl bg-[#F5F5F7] border border-black/[0.06] space-y-4 max-w-xl"
              >
                <h2 className="text-xl font-bold text-[#111113]">
                  Change Password
                </h2>

                <div>
                  <label
                    htmlFor="curr-pass"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    Current Password
                  </label>
                  <input
                    id="curr-pass"
                    type="password"
                    value={currPass}
                    onChange={(e) => setCurrPass(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-pass"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    New Password
                  </label>
                  <input
                    id="new-pass"
                    type="password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirm-new-pass"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="confirm-new-pass"
                    type="password"
                    value={confirmNewPass}
                    onChange={(e) => setConfirmNewPass(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                {passMsg && (
                  <p
                    className={`text-xs font-medium ${
                      passMsg.ok ? 'text-emerald-700' : 'text-red-600'
                    }`}
                  >
                    {passMsg.text}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-xs font-bold transition-colors"
                >
                  Update Password
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

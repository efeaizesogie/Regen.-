import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Eye, EyeOff, TreePine, Sparkles, LogIn, UserPlus } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: { email: string; name: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onAuthSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Local storage structures
  const getUsers = () => {
    try {
      const usersStr = localStorage.getItem('regen_users');
      return usersStr ? JSON.parse(usersStr) : [];
    } catch {
      return [];
    }
  };

  const saveUsers = (users: any[]) => {
    localStorage.setItem('regen_users', JSON.stringify(users));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password || (isSignUp && !name)) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const users = getUsers();

    if (isSignUp) {
      // Check if user already exists
      const existingUser = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
      if (existingUser) {
        setError('An account with this email already exists.');
        return;
      }

      // Create new user
      const newUser = {
        email: email.toLowerCase(),
        name,
        password, // stored securely in local state for simulation
        backedProjects: ['Redwood Restoration'], // default starting project
        pledges: { 'Redwood Restoration': 25 }, // default starting pledge ($25)
        completedTasks: ['Reduce Single-Use Plastics'], // default completed task
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      saveUsers(users);
      localStorage.setItem('regen_current_user', newUser.email);

      setSuccess('Account created successfully! Loading your dashboard...');
      setTimeout(() => {
        onAuthSuccess({ email: newUser.email, name: newUser.name });
        onClose();
        // Reset fields
        setEmail('');
        setPassword('');
        setName('');
      }, 1500);

    } else {
      // Log In verification
      const user = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
      if (!user) {
        setError('No account found with this email. Try signing up!');
        return;
      }

      if (user.password !== password) {
        setError('Incorrect password. Please try again.');
        return;
      }

      localStorage.setItem('regen_current_user', user.email);
      setSuccess(`Welcome back, ${user.name}!`);
      setTimeout(() => {
        onAuthSuccess({ email: user.email, name: user.name });
        onClose();
        // Reset fields
        setEmail('');
        setPassword('');
      }, 1200);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white border border-stone-100 shadow-2xl z-10"
          >
            {/* Design header lines */}
            <div className="relative h-32 bg-nature-900 flex items-center px-8 text-white">
              {/* Abstract decorative graphic */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(57,164,99,0.3),transparent_60%)] pointer-events-none" />
              <div className="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-sm">
                <TreePine className="text-nature-300 w-6 h-6 animate-pulse" />
              </div>

              <div>
                <h3 className="font-serif text-3xl font-bold tracking-tight">
                  {isSignUp ? "Join Regen" : "Welcome Back"}
                </h3>
                <p className="text-xs text-nature-200/80 uppercase tracking-widest mt-1">
                  {isSignUp ? "Activate your ecological legacy" : "Manage your regenerative impact"}
                </p>
              </div>

              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white/70 hover:text-white hover:bg-white/10 rounded-full p-1.5 transition-colors"
                id="auth-modal-close-btn"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-8">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium"
                >
                  {error}
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-5 p-3.5 rounded-xl bg-nature-50 border border-nature-200 text-nature-800 text-xs font-medium flex items-center gap-2"
                >
                  <Sparkles size={14} className="text-nature-500 shrink-0" />
                  {success}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider block" htmlFor="auth-name-input">
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 w-4.5 h-4.5" />
                      <input
                        id="auth-name-input"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Sarah Jenkins"
                        className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-850 text-sm focus:outline-none focus:ring-2 focus:ring-nature-500 focus:bg-white transition-all font-sans"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-wider block" htmlFor="auth-email-input">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 w-4.5 h-4.5" />
                    <input
                      id="auth-email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="planner@city.gov"
                      className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-850 text-sm focus:outline-none focus:ring-2 focus:ring-nature-500 focus:bg-white transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-wider block" htmlFor="auth-password-input">
                      Password
                    </label>
                    {!isSignUp && (
                      <button
                        type="button"
                        onClick={() => setError("Password reset is simulated. Just enter any password or create an account!")}
                        className="text-[11px] text-nature-600 hover:underline font-medium"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 w-4.5 h-4.5" />
                    <input
                      id="auth-password-input"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-11 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-850 text-sm focus:outline-none focus:ring-2 focus:ring-nature-500 focus:bg-white transition-all font-sans"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-0.5"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <button
                  id="auth-submit-btn"
                  type="submit"
                  className="w-full py-3.5 mt-2 bg-nature-700 hover:bg-nature-800 text-white rounded-xl font-medium text-sm tracking-wide transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isSignUp ? (
                    <>
                      <UserPlus size={16} /> Create Account
                    </>
                  ) : (
                    <>
                      <LogIn size={16} /> Access Dashboard
                    </>
                  )}
                </button>
              </form>

              <div className="relative my-6 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-stone-200"></div>
                </div>
                <span className="relative bg-white px-3 text-xs text-stone-450 uppercase tracking-widest bg-white">OR</span>
              </div>

              <div className="text-center text-xs text-stone-500 leading-normal">
                {isSignUp ? (
                  <p>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setIsSignUp(false);
                        setError('');
                      }}
                      className="text-nature-700 hover:underline font-bold"
                    >
                      Log In instead
                    </button>
                  </p>
                ) : (
                  <p>
                    New to the regenerative front?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setIsSignUp(true);
                        setError('');
                      }}
                      className="text-nature-700 hover:underline font-bold"
                    >
                      Create an account now
                    </button>
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

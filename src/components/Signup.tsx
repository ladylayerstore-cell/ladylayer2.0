import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, User, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const result = await signup(name, email, password);
      if (result.success) {
        if (result.needsConfirmation) {
          // Show success message and redirect to login
          setEmailSent(true);
          setUserEmail(email);
          // Clear form
          setName('');
          setPassword('');
          setConfirmPassword('');
          // Redirect to login after 5 seconds
          setTimeout(() => {
            navigate('/login');
          }, 5000);
        } else {
          // No email confirmation needed, go directly to account
          navigate('/account');
        }
      } else {
        setError(result.error || 'An account with this email already exists.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/20 to-black pt-24 pb-12 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.1),transparent_70%)] pointer-events-none"></div>
      
      <div className="max-w-md mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-white/10 via-white/5 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-pink-500/10"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl mb-4 shadow-lg shadow-pink-500/50"
            >
              <User size={32} className="text-white" />
            </motion.div>
            <h1 className="text-5xl mb-3 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Create Account
            </h1>
            <p className="text-gray-300 text-lg">Join LadyLayer and discover luxury lingerie</p>
          </div>

          {/* Success Message - Email Confirmation */}
          {emailSent && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-6 bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/50 rounded-xl"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle2 className="text-green-400" size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-green-300 font-semibold text-lg mb-2">
                    Account Created Successfully!
                  </h3>
                  <p className="text-green-200 text-sm mb-3">
                    We've sent a confirmation email to <span className="font-semibold text-green-300">{userEmail}</span>
                  </p>
                  <p className="text-green-200/80 text-sm mb-4">
                    Please check your email and click the confirmation link to activate your account. After confirming, you can sign in.
                  </p>
                  <div className="flex items-center gap-2 text-green-300/80 text-xs">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-green-300/30 border-t-green-300 rounded-full"
                    />
                    <span>Redirecting to login page in a few seconds...</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Error Message */}
          {error && !emailSent && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Signup Form */}
          {!emailSent && (
            <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-200 mb-2.5">
                Full Name
              </label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-400 transition-colors pointer-events-none z-10" size={20} />
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  className="pr-4 h-12 bg-white/10 border-2 border-white/20 text-white placeholder-gray-400 focus:border-pink-400 focus:bg-white/15 focus:ring-2 focus:ring-pink-500/20 transition-all duration-300 rounded-xl w-full"
                  style={{ paddingLeft: '3rem', paddingRight: '1rem' }}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2.5">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-400 transition-colors pointer-events-none z-10" size={20} />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="pr-4 h-12 bg-white/10 border-2 border-white/20 text-white placeholder-gray-400 focus:border-pink-400 focus:bg-white/15 focus:ring-2 focus:ring-pink-500/20 transition-all duration-300 rounded-xl w-full"
                  style={{ paddingLeft: '3rem', paddingRight: '1rem' }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-2.5">
                Password
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-400 transition-colors pointer-events-none z-10" size={20} />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  required
                  className="h-12 bg-white/10 border-2 border-white/20 text-white placeholder-gray-400 focus:border-pink-400 focus:bg-white/15 focus:ring-2 focus:ring-pink-500/20 transition-all duration-300 rounded-xl w-full"
                  style={{ paddingLeft: '3rem', paddingRight: '3rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-300 transition-colors p-1 z-10"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-200 mb-2.5">
                Confirm Password
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-400 transition-colors pointer-events-none z-10" size={20} />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  required
                  className="h-12 bg-white/10 border-2 border-white/20 text-white placeholder-gray-400 focus:border-pink-400 focus:bg-white/15 focus:ring-2 focus:ring-pink-500/20 transition-all duration-300 rounded-xl w-full"
                  style={{ paddingLeft: '3rem', paddingRight: '3rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-300 transition-colors p-1 z-10"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="pt-2"
            >
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white py-6 rounded-xl hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 disabled:opacity-50 text-lg font-medium"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Creating Account...
                  </span>
                ) : (
                  'Create Account'
                )}
              </Button>
            </motion.div>
          </form>
          )}

          {/* Divider */}
          {!emailSent && (
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-transparent text-gray-400">or</span>
            </div>
          </div>
          )}

          {/* Login Link */}
          {!emailSent && (
          <div className="text-center">
            <p className="text-gray-300 text-sm mb-1">
              Already have an account?
            </p>
            <Link
              to="/login"
              className="inline-block text-pink-300 hover:text-pink-400 transition-colors font-semibold text-base hover:underline"
            >
              Sign In
            </Link>
          </div>
          )}

          {/* Go to Login Button (when email sent) */}
          {emailSent && (
            <div className="text-center mt-6">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-pink-300 hover:text-pink-400 transition-colors font-semibold text-base hover:underline"
              >
                Go to Login Page
              </Link>
            </div>
          )}
        </motion.div>
      </div>

      {/* Load Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&display=swap"
        rel="stylesheet"
      />
    </div>
  );
}


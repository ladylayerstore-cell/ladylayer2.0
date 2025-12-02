import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await resetPassword(email);
      if (result.success) {
        setEmailSent(true);
        setEmail('');
      } else {
        setError(result.error || 'Failed to send reset email. Please try again.');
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
          {/* Back Button */}
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-pink-300 transition-colors mb-6 text-sm"
          >
            <ArrowLeft size={18} />
            Back to Login
          </Link>

          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl mb-4 shadow-lg shadow-pink-500/50"
            >
              <Mail size={32} className="text-white" />
            </motion.div>
            <h1 className="text-5xl mb-3 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Reset Password
            </h1>
            <p className="text-gray-300 text-lg">We'll send you a link to reset your password</p>
          </div>

          {/* Success Message */}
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
                    Reset Email Sent!
                  </h3>
                  <p className="text-green-200 text-sm mb-3">
                    We've sent a password reset link to your email address.
                  </p>
                  <p className="text-green-200/80 text-sm">
                    Please check your inbox and click the link to reset your password. The link will expire in 1 hour.
                  </p>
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

          {/* Reset Form */}
          {!emailSent && (
            <form onSubmit={handleSubmit} className="space-y-6">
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
                <p className="mt-2 text-xs text-gray-400">
                  Enter the email address associated with your account
                </p>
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
                      Sending...
                    </span>
                  ) : (
                    'Send Reset Link'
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
                Remember your password?
              </p>
              <Link
                to="/login"
                className="inline-block text-pink-300 hover:text-pink-400 transition-colors font-semibold text-base hover:underline"
              >
                Sign In
              </Link>
            </div>
          )}

          {/* Back to Login (when email sent) */}
          {emailSent && (
            <div className="text-center mt-6">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-pink-300 hover:text-pink-400 transition-colors font-semibold text-base hover:underline"
              >
                <ArrowLeft size={18} />
                Back to Login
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


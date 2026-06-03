import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { forgotPassword, verifySecurity } from '../api/auth';
import { Box, ArrowLeft, Shield } from 'lucide-react';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState('');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFindEmail = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await forgotPassword({ email });
      setSecurityQuestion(res.data.securityQuestion);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Email not found');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAnswer = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await verifySecurity({ email, securityAnswer });
      setResetToken(res.data.resetToken);
      navigate('/reset-password', { state: { resetToken: res.data.resetToken } });
    } catch (err) {
      setError(err.response?.data?.message || 'Incorrect answer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cream to-peach/30 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Shield className="w-12 h-12 text-rust mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-ink">Forgot Password</h1>
          <p className="text-graphite/60">Reset your password securely</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 1 ? 'bg-rust text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
            <div className="w-12 h-0.5 bg-gray-200" />
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 2 ? 'bg-rust text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
          </div>

          {step === 1 ? (
            <form onSubmit={handleFindEmail} className="space-y-4">
              {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</div>}
              <div>
                <label className="block text-sm font-medium text-graphite mb-1.5">Email Address</label>
                <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} className="input-field" placeholder="Enter your registered email" required />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Searching...' : 'Find Account'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyAnswer} className="space-y-4">
              {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</div>}
              <div className="bg-rust/5 p-4 rounded-lg">
                <p className="text-sm font-medium text-graphite">Security Question</p>
                <p className="text-ink mt-1">{securityQuestion}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-graphite mb-1.5">Your Answer</label>
                <input type="text" value={securityAnswer} onChange={(e) => { setSecurityAnswer(e.target.value); setError(''); }} className="input-field" placeholder="Enter your security answer" required />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Verifying...' : 'Verify Answer'}
              </button>
            </form>
          )}

          <div className="mt-4 text-center">
            <Link to="/login" className="text-sm text-rust hover:text-ember inline-flex items-center gap-1 transition-colors">
              <ArrowLeft className="w-3 h-3" /> Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

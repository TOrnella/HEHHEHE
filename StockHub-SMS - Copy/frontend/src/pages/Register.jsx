import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Box, UserPlus, Eye, EyeOff } from 'lucide-react';

const securityQuestions = [
  'What is your mother\'s maiden name?',
  'What was the name of your first pet?',
  'What city were you born in?',
  'What is your favorite book?',
  'What was the make of your first car?',
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', phone: '',
    securityQuestion: securityQuestions[0], securityAnswer: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.fullName || form.fullName.length < 3) errs.fullName = 'Name must be at least 3 characters';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email is required';
    if (!form.password || form.password.length < 8) errs.password = 'Password must be at least 8 characters';
    if (!form.phone || !/^(078|079|072|073)\d{7}$/.test(form.phone)) errs.phone = 'Phone must be Rwanda format (078/079/072/073 XXXXXXX)';
    if (!form.securityAnswer) errs.securityAnswer = 'Security answer is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cream to-peach/30 px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Box className="w-12 h-12 text-rust mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-ink">Create Account</h1>
          <p className="text-graphite/60">Join StockHub SMS</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4">
          {apiError && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{apiError}</div>
          )}

          <div>
            <label className="block text-sm font-medium text-graphite mb-1.5">Full Name</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} className="input-field" placeholder="John Doe" />
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-graphite mb-1.5">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} className="input-field" placeholder="john@example.com" />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-graphite mb-1.5">Password</label>
            <div className="relative">
              <input type={showPassword ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} className="input-field pr-10" placeholder="Min 8 characters" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-graphite/40">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-graphite mb-1.5">Phone (Rwanda)</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="078XXXXXXX" />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-graphite mb-1.5">Security Question</label>
            <select name="securityQuestion" value={form.securityQuestion} onChange={handleChange} className="input-field">
              {securityQuestions.map((q) => <option key={q} value={q}>{q}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-graphite mb-1.5">Security Answer</label>
            <input name="securityAnswer" value={form.securityAnswer} onChange={handleChange} className="input-field" placeholder="Your answer" />
            {errors.securityAnswer && <p className="text-red-500 text-xs mt-1">{errors.securityAnswer}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
            ) : (
              <><UserPlus className="w-4 h-4" /> Create Account</>
            )}
          </button>

          <p className="text-center text-sm text-graphite/60">
            Already have an account?{' '}
            <Link to="/login" className="text-rust hover:text-ember font-medium transition-colors">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

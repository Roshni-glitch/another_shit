import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Mail, Lock, ShieldCheck } from 'lucide-react';
import './Auth.css';

const Auth = () => {
  const [searchParams] = useSearchParams();
  const isInvite = searchParams.get('invite') !== null;
  const prefilledEmail = searchParams.get('email') || '';
  
  const [isLogin, setIsLogin] = useState(!isInvite);
  const [email, setEmail] = useState(prefilledEmail);
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  const login = useAuthStore(state => state.login);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    if (isInvite && !isLogin) {
      // Mocking accepting an invite and logging in
      login({
        id: Date.now().toString(),
        name: name || 'New Teammate',
        email: email,
        roleId: '3' // Default mock to Manager
      });
      navigate('/team');
    } else {
      // Standard Mock Login
      login({
        id: 'u1',
        name: 'System Owner',
        email: email,
        roleId: '1' // Owner
      });
      navigate('/');
    }
  };

  return (
    <div className="auth-container flex-center">
      <div className="auth-card glass-panel animate-fade-in">
        <div className="text-center mb-8">
          <div className="auth-logo-icon flex-center mx-auto mb-4">PX</div>
          <h2 className="text-2xl font-bold mb-2">
            {isInvite ? 'You have been invited to Pixel!' : isLogin ? 'Welcome Back' : 'Create an Account'}
          </h2>
          <p className="text-secondary text-sm">
            {isInvite 
              ? 'Join your team and get access to the workspace immediately.' 
              : 'Enter your credentials to access the Pixel workspace.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex-col gap-4">
          {!isLogin && (
            <Input 
              label="Full Name" 
              placeholder="e.g. Emily Chen" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <Input 
            label="Email Address" 
            type="email" 
            placeholder="name@company.com" 
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isInvite}
            required
          />
          
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••" 
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" className="w-full mt-4" size="lg" icon={isInvite ? ShieldCheck : null}>
            {isInvite ? 'Accept Invite & Join Team' : isLogin ? 'Sign In to Workspace' : 'Sign Up'}
          </Button>
        </form>

        {!isInvite && (
          <div className="text-center mt-6 text-sm text-secondary">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              className="text-blue bg-transparent border-none cursor-pointer hover:underline p-0 font-medium"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;

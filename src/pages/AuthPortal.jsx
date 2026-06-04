import React, { useState } from 'react';
import { Radio, Sparkles, Mail, Lock, User, Briefcase, Download, ArrowRight } from 'lucide-react';
import { exportUsersToExcel } from '../utils/excelExport';

const AuthPortal = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [brand, setBrand] = useState('FabIndia');

  // Submit action
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill in all credentials!");
      return;
    }
    if (!isLogin && !name) {
      alert("Please enter your name!");
      return;
    }

    const rawUsers = localStorage.getItem('retainiq_users');
    let users = [];
    try {
      users = rawUsers ? JSON.parse(rawUsers) : [];
    } catch (err) {
      users = [];
    }

    if (isLogin) {
      // Find user
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        localStorage.setItem('retainiq_session', JSON.stringify(user));
        onLoginSuccess(user);
      } else {
        // Fallback for easy demo: if users array is empty, let them sign in automatically and create the account
        if (users.length === 0) {
          const defaultUser = {
            name: 'Siddharth R.',
            email: email,
            password: password,
            brand: 'All Brands',
            registeredAt: new Date().toISOString()
          };
          users.push(defaultUser);
          localStorage.setItem('retainiq_users', JSON.stringify(users));
          localStorage.setItem('retainiq_session', JSON.stringify(defaultUser));
          onLoginSuccess(defaultUser);
        } else {
          alert("Invalid email or password! (Or create an account first)");
        }
      }
    } else {
      // Sign up
      if (users.some(u => u.email === email)) {
        alert("This email is already registered! Please Sign In.");
        return;
      }

      const newUser = {
        name,
        email,
        password,
        brand,
        registeredAt: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem('retainiq_users', JSON.stringify(users));
      localStorage.setItem('retainiq_session', JSON.stringify(newUser));
      onLoginSuccess(newUser);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-page)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(108, 99, 255, 0.05) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(20, 184, 166, 0.05) 0%, transparent 40%)',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', maxWidth: '420px' }}>
        
        {/* RetainIQ Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              backgroundColor: 'var(--accent)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px var(--accent-glow)',
            }}
          >
            <Radio size={20} color="#ffffff" strokeWidth={2.5} />
          </div>
          <span
            style={{
              fontFamily: 'var(--font-headings)',
              fontSize: '1.6rem',
              fontWeight: 'var(--weight-display)',
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
            }}
          >
            RetainIQ
          </span>
        </div>

        {/* Auth Box Container */}
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--radius-large)',
            padding: '2rem 1.75rem',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 'var(--weight-heading)', marginBottom: '0.25rem' }}>
              {isLogin ? 'Sign in to platform' : 'Create brand account'}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {isLogin ? 'Enter your credentials to access the SaaS desk' : 'Set up parameters to create your workspace'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            {/* Name - Register only */}
            {!isLogin && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>FULL NAME</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.8rem 0.65rem 2.25rem' }}
                    required
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>EMAIL ADDRESS</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  placeholder="name@brand.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem 0.8rem 0.65rem 2.25rem' }}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem 0.8rem 0.65rem 2.25rem' }}
                  required
                />
              </div>
            </div>

            {/* Default Brand Selector - Register only */}
            {!isLogin && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>BRAND DOMAIN</label>
                <div style={{ position: 'relative' }}>
                  <Briefcase size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem 0.8rem 0.65rem 2.25rem' }}
                  >
                    <option value="FabIndia">FabIndia</option>
                    <option value="Subway India">Subway India</option>
                    <option value="Taco Bell">Taco Bell</option>
                    <option value="Aditya Birla">Aditya Birla</option>
                    <option value="Harsha BGS">Harsha BGS</option>
                  </select>
                </div>
              </div>
            )}

            {/* Action CTA Button */}
            <button
              type="submit"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                width: '100%',
                padding: '0.75rem',
                backgroundColor: 'var(--accent)',
                color: '#ffffff',
                fontWeight: '600',
                fontSize: '0.9rem',
                boxShadow: '0 4px 14px rgba(108, 99, 255, 0.3)',
                marginTop: '0.5rem',
              }}
              onMouseEnter={(e) => e.currentTarget.style.filter = 'brightness(1.1)'}
              onMouseLeave={(e) => e.currentTarget.style.filter = 'brightness(1)'}
            >
              <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Toggle Tab */}
          <div style={{ display: 'flex', justifyContent: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <span>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                style={{
                  backgroundColor: 'transparent',
                  color: 'var(--accent)',
                  fontWeight: '600',
                  border: 'none',
                  padding: 0,
                  fontSize: 'inherit',
                  textDecoration: 'underline',
                  display: 'inline',
                }}
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </span>
          </div>

        </div>

        {/* Database Exporter Box at the bottom */}
        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--radius-card)',
            padding: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-primary)' }}>Excel Accounts Database</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Download sheet of registered credentials</span>
          </div>
          <button
            onClick={exportUsersToExcel}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.8rem',
              backgroundColor: 'var(--accent-muted)',
              border: '1px solid rgba(108, 99, 255, 0.2)',
              color: 'var(--accent)',
              fontSize: '0.7rem',
              fontWeight: '700',
              borderRadius: 'var(--radius-button)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--accent)';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--accent-muted)';
              e.currentTarget.style.color = 'var(--accent)';
            }}
          >
            <Download size={12} />
            Excel Export
          </button>
        </div>

      </div>
    </div>
  );
};

export default AuthPortal;

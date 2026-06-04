import React from 'react';
import { LayoutDashboard, Megaphone, Award, Sparkles, Radio } from 'lucide-react';

const Sidebar = ({ active, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
    { id: 'loyalty', label: 'Loyalty Program', icon: Award },
    { id: 'ai-agent', label: 'AI Agent', icon: Sparkles },
  ];

  return (
    <aside
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        width: '220px',
        backgroundColor: 'var(--bg-card)',
        borderRight: '1px solid var(--card-border)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        zIndex: 100,
        padding: '1.5rem 0',
      }}
    >
      {/* Top Logo Section */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0 1.5rem',
            marginBottom: '2.5rem',
          }}
        >
          {/* Logo Graphic */}
          <div
            style={{
              width: '32px',
              height: '32px',
              backgroundColor: 'var(--accent)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 12px var(--accent-glow)',
            }}
          >
            <Radio size={18} color="#ffffff" strokeWidth={2.5} />
          </div>
          {/* Logo Title */}
          <span
            style={{
              fontFamily: 'var(--font-headings)',
              fontSize: '1.3rem',
              fontWeight: 'var(--weight-display)',
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
            }}
          >
            RetainIQ
          </span>
        </div>

        {/* Navigation Items */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  width: '100%',
                  padding: '0.85rem 1.5rem',
                  backgroundColor: isActive ? 'var(--accent-muted)' : 'transparent',
                  border: 'none',
                  borderLeft: isActive ? '3px solid var(--accent)' : '3px solid transparent',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.95rem',
                  fontWeight: isActive ? '600' : '400',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  outline: 'none',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = 'var(--text-primary)';
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <Icon
                  size={18}
                  color={isActive ? 'var(--accent)' : 'currentColor'}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  style={{ transition: 'color 0.2s ease' }}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Live Agents Monitor */}
      <div
        style={{
          margin: '0 1rem',
          padding: '1rem',
          backgroundColor: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--card-border)',
          borderRadius: 'var(--radius-card)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <span className="pulse-dot"></span>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              color: 'var(--green)',
              letterSpacing: '0.05em',
            }}
          >
            AI AGENTS LIVE
          </span>
        </div>
        <div
          style={{
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
          }}
        >
          3 campaigns running
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

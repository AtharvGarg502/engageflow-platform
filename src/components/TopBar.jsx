import React, { useState, useEffect, useRef } from 'react';
import { Bell, User, ChevronDown, LogOut, Download, Sparkles, AlertCircle } from 'lucide-react';
import { exportUsersToExcel } from '../utils/excelExport';

const TopBar = ({ activePage, selectedBrand, setSelectedBrand, currentUser, onLogout }) => {
  const [isBrandOpen, setIsBrandOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  // Notification items state
  const [notifications, setNotifications] = useState([
    { id: 1, text: "AI Message Agent generated WhatsApp copies for FabIndia.", time: "Just now", read: false },
    { id: 2, text: "Rahul Verma upgraded to Platinum Tier.", time: "2 hours ago", read: false },
    { id: 3, text: "Diwali Loyalty Boost campaign started tracking.", time: "1 day ago", read: false }
  ]);

  const brandRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  const brands = [
    'All Brands',
    'FabIndia',
    'Subway India',
    'Taco Bell',
    'Aditya Birla',
    'Harsha BGS'
  ];

  // Close dropdowns on outside clicks
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (brandRef.current && !brandRef.current.contains(e.target)) {
        setIsBrandOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const getPageTitle = (page) => {
    switch (page) {
      case 'dashboard':
        return 'Engagement Overview';
      case 'campaigns':
        return 'Campaigns Center';
      case 'loyalty':
        return 'Loyalty Programs';
      case 'ai-agent':
        return 'AI Message Agent';
      default:
        return 'Overview';
    }
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleSelectBrand = (brandName) => {
    setSelectedBrand(brandName);
    setIsBrandOpen(false);
  };

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: '1.5rem',
        borderBottom: '1px solid var(--card-border)',
        marginBottom: '2rem',
        position: 'relative',
      }}
    >
      {/* Title Area */}
      <div>
        <h1
          style={{
            fontSize: '1.75rem',
            fontWeight: 'var(--weight-heading)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          {getPageTitle(activePage)}
          {activePage === 'ai-agent' && (
            <Sparkles size={20} color="var(--accent)" style={{ display: 'inline-block' }} />
          )}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
          Welcome back, {currentUser?.name || 'Siddharth R.'} · {currentUser?.brand || 'All Brands'} Desk
        </p>
      </div>

      {/* Right Action Icons & Avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', zIndex: 10 }}>
        
        {/* Brand Selector Dropdown */}
        <div ref={brandRef} style={{ position: 'relative' }}>
          <button
            onClick={() => setIsBrandOpen(!isBrandOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 0.75rem',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--radius-button)',
              fontSize: '0.8rem',
              color: 'var(--text-primary)',
              fontWeight: '600',
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)'}
            onMouseLeave={(e) => {
              if (!isBrandOpen) e.currentTarget.style.borderColor = 'var(--card-border)';
            }}
          >
            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', borderRadius: '50%' }}></span>
            <span>{selectedBrand}</span>
            <ChevronDown size={14} style={{ transform: isBrandOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </button>

          {/* Brand Dropdown Menu */}
          {isBrandOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                right: 0,
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--radius-card)',
                width: '180px',
                padding: '0.4rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                animation: 'fadeIn 0.15s ease forwards',
              }}
            >
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => handleSelectBrand(b)}
                  style={{
                    padding: '0.5rem 0.75rem',
                    backgroundColor: selectedBrand === b ? 'var(--accent-muted)' : 'transparent',
                    color: selectedBrand === b ? 'var(--accent)' : 'var(--text-primary)',
                    textAlign: 'left',
                    fontSize: '0.8rem',
                    fontWeight: selectedBrand === b ? '600' : '400',
                    border: 'none',
                    borderRadius: 'var(--radius-button)',
                    cursor: 'pointer',
                    width: '100%',
                  }}
                  onMouseEnter={(e) => {
                    if (selectedBrand !== b) e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                  }}
                  onMouseLeave={(e) => {
                    if (selectedBrand !== b) e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  {b}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notification Bell Dropdown */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            style={{
              position: 'relative',
              cursor: 'pointer',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--card-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              outline: 'none',
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--card-border)'}
          >
            <Bell size={18} color={unreadCount > 0 ? 'var(--text-primary)' : 'currentColor'} />
            {/* Unread dot */}
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '8px',
                  right: '9px',
                  width: '7px',
                  height: '7px',
                  backgroundColor: 'var(--red)',
                  borderRadius: '50%',
                  border: '2px solid var(--bg-card)',
                }}
              ></span>
            )}
          </button>

          {/* Notifications Panel */}
          {isNotifOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                right: 0,
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--radius-card)',
                width: '320px',
                padding: '1rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
                animation: 'fadeIn 0.15s ease forwards',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>Notifications ({unreadCount})</span>
                {notifications.length > 0 && (
                  <button
                    onClick={handleClearNotifications}
                    style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: '600', backgroundColor: 'transparent', border: 'none', textDecoration: 'underline' }}
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '200px', overflowY: 'auto' }}>
                {notifications.length > 0 ? (
                  notifications.map((n) => (
                    <div key={n.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                      <div style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', borderRadius: '50%', marginTop: '5px', flexShrink: 0 }}></div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-primary)', lineHeight: '1.3' }}>{n.text}</span>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{n.time}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', padding: '1rem 0', color: 'var(--text-muted)' }}>
                    <AlertCircle size={20} />
                    <span style={{ fontSize: '0.75rem' }}>No new notifications</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--card-border)' }}></div>

        {/* User Account Info Dropdown */}
        <div ref={profileRef} style={{ position: 'relative' }}>
          <div
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              cursor: 'pointer',
            }}
          >
            {/* Avatar Placeholder */}
            <div
              style={{
                position: 'relative',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
                fontSize: '0.85rem',
                color: '#ffffff',
                boxShadow: '0 0 10px rgba(108, 99, 255, 0.25)',
              }}
            >
              {(currentUser?.name || 'IQ').slice(0, 2).toUpperCase()}
              {/* Status dot */}
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: '10px',
                  height: '10px',
                  backgroundColor: 'var(--green)',
                  borderRadius: '50%',
                  border: '2px solid var(--bg-page)',
                }}
              ></span>
            </div>

            {/* User Name Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                {currentUser?.name || 'Siddharth R.'}
                <ChevronDown size={12} style={{ transform: isProfileOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {currentUser?.brand || 'Administrator'}
              </span>
            </div>
          </div>

          {/* Profile Dropdown Actions */}
          {isProfileOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                right: 0,
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--radius-card)',
                width: '210px',
                padding: '0.5rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                animation: 'fadeIn 0.15s ease forwards',
              }}
            >
              <div style={{ padding: '0.5rem 0.75rem', borderBottom: '1px solid var(--card-border)', marginBottom: '0.25rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Signed in as</div>
                <div style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-primary)', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                  {currentUser?.email}
                </div>
              </div>

              {/* Export Button */}
              <button
                onClick={() => {
                  exportUsersToExcel();
                  setIsProfileOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 0.75rem',
                  backgroundColor: 'transparent',
                  color: 'var(--text-primary)',
                  textAlign: 'left',
                  fontSize: '0.8rem',
                  border: 'none',
                  borderRadius: 'var(--radius-button)',
                  cursor: 'pointer',
                  width: '100%',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <Download size={14} color="var(--accent)" />
                Export Accounts (Excel)
              </button>

              {/* Logout Button */}
              <button
                onClick={() => {
                  onLogout();
                  setIsProfileOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 0.75rem',
                  backgroundColor: 'transparent',
                  color: 'var(--red)',
                  textAlign: 'left',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  border: 'none',
                  borderRadius: 'var(--radius-button)',
                  cursor: 'pointer',
                  width: '100%',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.08)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <LogOut size={14} />
                Sign Out Desk
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default TopBar;

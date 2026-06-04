import React, { useState } from 'react';
import { 
  Plus, 
  Send, 
  Eye, 
  TrendingUp, 
  Calendar, 
  Share2, 
  DollarSign, 
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { CAMPAIGNS as initialCampaigns } from '../data/mockData';

const Campaigns = ({ selectedBrand = 'All Brands' }) => {
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [activeFilter, setActiveFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form states for new campaign
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    brand: selectedBrand !== 'All Brands' ? selectedBrand : 'FabIndia',
    type: 'loyalty',
    channel: 'WhatsApp',
    sent: 0,
    opened: 0,
    converted: 0,
    revenue: 0,
    status: 'scheduled',
    startDate: '',
    endDate: ''
  });

  // Filter campaigns by brand first for stats calculation
  const brandFilteredForStats = campaigns.filter(c => {
    return selectedBrand === 'All Brands' || c.brand.toLowerCase() === selectedBrand.toLowerCase();
  });

  // Calculate dynamic stats
  const activeCount = brandFilteredForStats.filter(c => c.status === 'active').length;
  const totalSent = brandFilteredForStats.reduce((sum, c) => sum + c.sent, 0);
  const totalRevenue = brandFilteredForStats.reduce((sum, c) => sum + c.revenue, 0);

  // Filter campaigns based on status tab and global brand selector
  const filteredCampaigns = campaigns.filter(c => {
    const matchesStatus = activeFilter === 'all' || c.status === activeFilter;
    const matchesBrand = selectedBrand === 'All Brands' || c.brand.toLowerCase() === selectedBrand.toLowerCase();
    return matchesStatus && matchesBrand;
  });

  // Type badge styling helper
  const getTypeBadgeStyles = (type) => {
    switch (type) {
      case 'loyalty':
        return { color: 'var(--teal)', bg: 'var(--teal-muted)' };
      case 'retention':
        return { color: 'var(--accent)', bg: 'var(--accent-muted)' };
      case 'acquisition':
        return { color: 'var(--green)', bg: 'var(--green-muted)' };
      case 'reactivation':
        return { color: 'var(--amber)', bg: 'var(--amber-muted)' };
      default:
        return { color: 'var(--text-secondary)', bg: 'rgba(255,255,255,0.05)' };
    }
  };

  // Status badge styling helper
  const getStatusBadgeStyles = (status) => {
    switch (status) {
      case 'active':
        return { color: 'var(--green)', bg: 'var(--green-muted)', text: 'Active' };
      case 'scheduled':
        return { color: 'var(--amber)', bg: 'var(--amber-muted)', text: 'Scheduled' };
      case 'completed':
        return { color: 'var(--accent)', bg: 'var(--accent-muted)', text: 'Completed' };
      default:
        return { color: 'var(--text-secondary)', bg: 'rgba(255,255,255,0.05)', text: 'Draft' };
    }
  };

  // Handle campaign form submission
  const handleCreateCampaign = (e) => {
    e.preventDefault();
    if (!newCampaign.name || !newCampaign.startDate || !newCampaign.endDate) {
      alert("Please fill in the campaign name and dates!");
      return;
    }

    // Set mock numbers for scheduled and active
    let sentVal = 0;
    let openedVal = 0;
    let convertedVal = 0;
    let revenueVal = 0;

    if (newCampaign.status === 'active') {
      sentVal = Math.floor(Math.random() * 15000) + 5000;
      openedVal = Math.floor(sentVal * (Math.random() * 0.4 + 0.4)); // 40-80% open rate
      convertedVal = Math.floor(openedVal * (Math.random() * 0.15 + 0.05)); // 5-20% conv rate
      revenueVal = convertedVal * (Math.floor(Math.random() * 150) + 150); // average order value ₹150-300
    }

    const createdCampaign = {
      ...newCampaign,
      id: campaigns.length + 1,
      sent: sentVal,
      opened: openedVal,
      converted: convertedVal,
      revenue: revenueVal,
    };

    setCampaigns([createdCampaign, ...campaigns]);
    setIsModalOpen(false);
    
    // Reset form
    setNewCampaign({
      name: '',
      brand: 'FabIndia',
      type: 'loyalty',
      channel: 'WhatsApp',
      sent: 0,
      opened: 0,
      converted: 0,
      revenue: 0,
      status: 'scheduled',
      startDate: '',
      endDate: ''
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', position: 'relative' }}>
      
      {/* Sub Header and CTA */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '-0.5rem' }}>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Monitor, coordinate, and orchestrate campaign communications
        </p>
        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.6rem 1.2rem',
            backgroundColor: 'var(--accent)',
            color: '#ffffff',
            fontWeight: '600',
            fontSize: '0.85rem',
            boxShadow: '0 4px 14px rgba(108, 99, 255, 0.3)',
          }}
          onMouseEnter={(e) => e.currentTarget.style.filter = 'brightness(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.filter = 'brightness(1)'}
        >
          <Plus size={16} />
          New Campaign
        </button>
      </div>

      {/* Summary Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-card)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--green-muted)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
            <span className="pulse-dot"></span>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Active Now</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 'var(--weight-heading)', fontFamily: 'var(--font-headings)', marginTop: '2px' }}>{activeCount} Campaigns</div>
          </div>
        </div>

        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-card)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--accent-muted)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
            <Send size={18} color="var(--accent)" />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Total Sent</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 'var(--weight-heading)', fontFamily: 'var(--font-headings)', marginTop: '2px' }}>{totalSent.toLocaleString()} Messages</div>
          </div>
        </div>

        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-card)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--teal-muted)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
            <DollarSign size={18} color="var(--teal)" />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Revenue Driven</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 'var(--weight-heading)', fontFamily: 'var(--font-headings)', marginTop: '2px' }}>₹{totalRevenue.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
        {['all', 'active', 'scheduled', 'completed'].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            style={{
              padding: '0.45rem 1rem',
              backgroundColor: activeFilter === filter ? 'var(--accent)' : 'transparent',
              border: activeFilter === filter ? '1px solid var(--accent)' : '1px solid var(--card-border)',
              borderRadius: '20px',
              color: activeFilter === filter ? '#ffffff' : 'var(--text-secondary)',
              fontSize: '0.8rem',
              fontWeight: '600',
              textTransform: 'capitalize',
            }}
            onMouseEnter={(e) => {
              if (activeFilter !== filter) {
                e.currentTarget.style.borderColor = 'var(--text-secondary)';
                e.currentTarget.style.color = 'var(--text-primary)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeFilter !== filter) {
                e.currentTarget.style.borderColor = 'var(--card-border)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }
            }}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid of Campaign Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {filteredCampaigns.map((camp) => {
          const statusStyles = getStatusBadgeStyles(camp.status);
          const typeStyles = getTypeBadgeStyles(camp.type);
          
          // Conversion rate calculations
          const openRate = camp.sent > 0 ? ((camp.opened / camp.sent) * 100) : 0;
          const convRate = camp.opened > 0 ? ((camp.converted / camp.opened) * 100) : 0;

          return (
            <div
              key={camp.id}
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--radius-card)',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
                position: 'relative',
                transition: 'border-color 0.2s ease, transform 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--card-border)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Card Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {/* Status Badge */}
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: '700',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      backgroundColor: statusStyles.bg,
                      color: statusStyles.color,
                      textTransform: 'uppercase',
                    }}
                  >
                    {statusStyles.text}
                  </span>
                  
                  {/* Type Badge */}
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: '700',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      backgroundColor: typeStyles.bg,
                      color: typeStyles.color,
                      textTransform: 'uppercase',
                    }}
                  >
                    {camp.type}
                  </span>
                </div>

                {/* Brand Name */}
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {camp.brand}
                </span>
              </div>

              {/* Title & Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                  {camp.name}
                </h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  <Share2 size={12} color="var(--accent)" />
                  <span>{camp.channel}</span>
                  <span style={{ color: 'var(--text-muted)' }}>|</span>
                  <Calendar size={12} />
                  <span>{camp.startDate} - {camp.endDate}</span>
                </div>
              </div>

              {/* Stats Row */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '0.5rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--card-border)',
                  borderRadius: 'var(--radius-button)',
                  padding: '0.75rem',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '500' }}>Sent</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>
                    {camp.sent > 0 ? camp.sent.toLocaleString() : '-'}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '500' }}>Open Rate</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>
                    {camp.sent > 0 ? `${openRate.toFixed(1)}%` : '-'}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '500' }}>Conversions</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>
                    {camp.sent > 0 ? camp.converted.toLocaleString() : '-'}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '500' }}>Revenue</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--green)', marginTop: '2px' }}>
                    {camp.revenue > 0 ? `₹${camp.revenue.toLocaleString()}` : '-'}
                  </div>
                </div>
              </div>

              {/* Progress bar container */}
              {camp.status !== 'scheduled' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Conversion rate (opens)</span>
                    <span style={{ color: 'var(--green)', fontWeight: '700' }}>{convRate.toFixed(1)}%</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-input)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        width: `${Math.min(convRate * 3.5, 100)}%`, // visual scaling
                        height: '100%', 
                        backgroundColor: 'var(--green)', 
                        borderRadius: '3px',
                        transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)' 
                      }}
                    ></div>
                  </div>
                </div>
              ) : (
                /* Scheduled AI Message Alert Box */
                <div
                  style={{
                    backgroundColor: 'var(--amber-muted)',
                    border: '1px solid rgba(245, 158, 11, 0.25)',
                    borderRadius: 'var(--radius-button)',
                    padding: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                  }}
                >
                  <AlertCircle size={16} color="var(--amber)" />
                  <span style={{ fontSize: '0.75rem', color: 'var(--amber)', fontWeight: '600' }}>
                    AI agent will auto-launch on {camp.startDate}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* New Campaign Modal Backdrop */}
      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(5, 5, 8, 0.85)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          {/* Modal Container */}
          <div
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--radius-large)',
              width: '100%',
              maxWidth: '500px',
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              position: 'relative',
              animation: 'fadeIn 0.2s ease forwards',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                backgroundColor: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'var(--weight-heading)', fontFamily: 'var(--font-headings)' }}>
                Create Brand Campaign
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Set parameters for targeting. Autopilot will handle routing.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateCampaign} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              {/* Campaign Name */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Campaign Name</label>
                <input
                  type="text"
                  placeholder="e.g. Winter Collection Reveal"
                  value={newCampaign.name}
                  onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem 0.8rem' }}
                  required
                />
              </div>

              {/* Grid selectors */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {/* Brand Selection */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Brand</label>
                  <select
                    value={newCampaign.brand}
                    onChange={(e) => setNewCampaign({ ...newCampaign, brand: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.8rem' }}
                  >
                    <option value="FabIndia">FabIndia</option>
                    <option value="Subway India">Subway India</option>
                    <option value="Taco Bell">Taco Bell</option>
                    <option value="Aditya Birla">Aditya Birla</option>
                    <option value="Harsha BGS">Harsha BGS</option>
                  </select>
                </div>

                {/* Campaign Goal/Type */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Target Type</label>
                  <select
                    value={newCampaign.type}
                    onChange={(e) => setNewCampaign({ ...newCampaign, type: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.8rem' }}
                  >
                    <option value="loyalty">Loyalty</option>
                    <option value="retention">Retention</option>
                    <option value="acquisition">Acquisition</option>
                    <option value="reactivation">Reactivation</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {/* Channel Selector */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Channel</label>
                  <select
                    value={newCampaign.channel}
                    onChange={(e) => setNewCampaign({ ...newCampaign, channel: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.8rem' }}
                  >
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Email">Email</option>
                    <option value="SMS">SMS</option>
                    <option value="Push">Push Notification</option>
                    <option value="WhatsApp + Email">WhatsApp + Email</option>
                    <option value="SMS + Push">SMS + Push</option>
                  </select>
                </div>

                {/* Initial Status */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Status</label>
                  <select
                    value={newCampaign.status}
                    onChange={(e) => setNewCampaign({ ...newCampaign, status: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.8rem' }}
                  >
                    <option value="scheduled">Scheduled (AI Autolaunch)</option>
                    <option value="active">Active (Simulate traffic)</option>
                  </select>
                </div>
              </div>

              {/* Date Selectors */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Start Date</label>
                  <input
                    type="date"
                    value={newCampaign.startDate}
                    onChange={(e) => setNewCampaign({ ...newCampaign, startDate: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.8rem' }}
                    required
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>End Date</label>
                  <input
                    type="date"
                    value={newCampaign.endDate}
                    onChange={(e) => setNewCampaign({ ...newCampaign, endDate: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.8rem' }}
                    required
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: 'var(--accent)',
                  color: '#ffffff',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  marginTop: '0.5rem',
                  boxShadow: '0 4px 14px rgba(108, 99, 255, 0.3)',
                }}
                onMouseEnter={(e) => e.currentTarget.style.filter = 'brightness(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.filter = 'brightness(1)'}
              >
                Schedule & Create Campaign
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Campaigns;

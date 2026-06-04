import React, { useState } from 'react';
import { Search, Award, TrendingUp, Sparkles, Filter } from 'lucide-react';
import { CUSTOMERS } from '../data/mockData';

// Color map for Tiers
const TIER_COLORS = {
  Bronze: '#cd7f32',
  Silver: '#c0c0c0',
  Gold: '#f59e0b',
  Platinum: '#6c63ff',
};

const TIER_BG_MUTED = {
  Bronze: 'rgba(205, 127, 50, 0.15)',
  Silver: 'rgba(192, 192, 192, 0.15)',
  Gold: 'rgba(245, 158, 11, 0.15)',
  Platinum: 'rgba(108, 99, 255, 0.15)',
};

const Loyalty = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTier, setSelectedTier] = useState('All');

  // Calculations for summary pills
  const totalMembers = CUSTOMERS.length;
  const avgPoints = Math.round(CUSTOMERS.reduce((sum, c) => sum + c.points, 0) / totalMembers);
  const platinumCount = CUSTOMERS.filter(c => c.tier === 'Platinum').length;

  // Tier calculation helper
  const getNextTierDetails = (points) => {
    if (points >= 15000) {
      return { next: null, threshold: 15000, needed: 0, percent: 100 };
    } else if (points >= 5000) {
      const needed = 15000 - points;
      const percent = Math.round((points / 15000) * 100);
      return { next: 'Platinum', threshold: 15000, needed, percent };
    } else if (points >= 1000) {
      const needed = 5000 - points;
      const percent = Math.round((points / 5000) * 100);
      return { next: 'Gold', threshold: 5000, needed, percent };
    } else {
      const needed = 1000 - points;
      const percent = Math.round((points / 1000) * 100);
      return { next: 'Silver', threshold: 1000, needed, percent };
    }
  };

  // Get Initials
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Filter logic
  const filteredCustomers = CUSTOMERS.filter((cust) => {
    const matchesSearch = cust.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          cust.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = selectedTier === 'All' || cust.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Sub Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '-0.5rem' }}>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Manage customer reward parameters, loyalty progress, and historical values.
        </p>
      </div>

      {/* Summary Pills */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-card)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--card-border)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Award size={18} color="var(--text-secondary)" />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Total Members</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 'var(--weight-heading)', fontFamily: 'var(--font-headings)', marginTop: '2px' }}>{totalMembers} Profiles</div>
          </div>
        </div>

        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-card)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--card-border)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUp size={18} color="var(--text-secondary)" />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Average Points</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 'var(--weight-heading)', fontFamily: 'var(--font-headings)', marginTop: '2px' }}>{avgPoints.toLocaleString()} Points</div>
          </div>
        </div>

        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-card)', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--accent-muted)', border: '1px solid rgba(108, 99, 255, 0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={18} color="var(--accent)" />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Platinum Members</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 'var(--weight-heading)', fontFamily: 'var(--font-headings)', marginTop: '2px' }}>{platinumCount} Members</div>
          </div>
        </div>
      </div>

      {/* Tier Scale Bar Legend */}
      <div
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--card-border)',
          borderRadius: 'var(--radius-card)',
          padding: '1.25rem 1.5rem',
        }}
      >
        <div style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
          REWARD TIER SCALE & THRESHOLDS
        </div>
        
        {/* Tier Line Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1px', height: '6px', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '3px', marginBottom: '1.25rem', overflow: 'hidden' }}>
          <div style={{ flex: '1', height: '100%', backgroundColor: TIER_COLORS.Bronze }}></div>
          <div style={{ flex: '2', height: '100%', backgroundColor: TIER_COLORS.Silver }}></div>
          <div style={{ flex: '3', height: '100%', backgroundColor: TIER_COLORS.Gold }}></div>
          <div style={{ flex: '4', height: '100%', backgroundColor: TIER_COLORS.Platinum }}></div>
        </div>

        {/* Labels Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: TIER_COLORS.Bronze }}></span>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-primary)' }}>Bronze</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '12px', marginTop: '2px' }}>&lt; 1,000 pts</div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: TIER_COLORS.Silver }}></span>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-primary)' }}>Silver</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '12px', marginTop: '2px' }}>1,000 - 5,000 pts</div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: TIER_COLORS.Gold }}></span>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-primary)' }}>Gold</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '12px', marginTop: '2px' }}>5,000 - 15,000 pts</div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: TIER_COLORS.Platinum }}></span>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-primary)' }}>Platinum</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '12px', marginTop: '2px' }}>15,000+ pts</div>
          </div>
        </div>
      </div>

      {/* Customer Listing Section */}
      <div
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--card-border)',
          borderRadius: 'var(--radius-large)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        {/* Controls Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 'var(--weight-heading)' }}>
            Program Member Directory
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {/* Search Input */}
            <div style={{ position: 'relative', width: '250px' }}>
              <Search
                size={16}
                color="var(--text-secondary)"
                style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                placeholder="Search name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem 0.75rem 0.5rem 2rem',
                  fontSize: '0.85rem',
                }}
              />
            </div>

            {/* Tier Filter dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={14} color="var(--text-secondary)" />
              <select
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                style={{
                  padding: '0.5rem 1.5rem 0.5rem 0.5rem',
                  fontSize: '0.85rem',
                }}
              >
                <option value="All">All Tiers</option>
                <option value="Bronze">Bronze</option>
                <option value="Silver">Silver</option>
                <option value="Gold">Gold</option>
                <option value="Platinum">Platinum</option>
              </select>
            </div>
          </div>
        </div>

        {/* Customer Table */}
        <div style={{ overflowX: 'auto', width: '100%' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              textAlign: 'left',
              fontSize: '0.875rem',
            }}
          >
            <thead>
              <tr style={{ borderBottom: '1px solid var(--card-border)', color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Customer</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Tier</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Points</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Total Spend</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Visits</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Last Seen</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600', width: '220px' }}>Progress to Next Tier</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((cust) => {
                  const { next, needed, percent } = getNextTierDetails(cust.points);
                  return (
                    <tr
                      key={cust.id}
                      style={{
                        borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
                        transition: 'background-color 0.2s ease',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      {/* Customer Info (Avatar + Details) */}
                      <td style={{ padding: '0.85rem 1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          {/* Circle initials avatar */}
                          <div
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '50%',
                              backgroundColor: TIER_BG_MUTED[cust.tier],
                              color: TIER_COLORS[cust.tier],
                              border: `1px solid ${TIER_COLORS[cust.tier]}30`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: '700',
                              fontSize: '0.8rem',
                            }}
                          >
                            {getInitials(cust.name)}
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{cust.name}</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{cust.email}</span>
                          </div>
                        </div>
                      </td>

                      {/* Tier Badge */}
                      <td style={{ padding: '0.85rem 1rem' }}>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            padding: '0.2rem 0.5rem',
                            borderRadius: '4px',
                            color: TIER_COLORS[cust.tier],
                            backgroundColor: TIER_BG_MUTED[cust.tier],
                            border: `1px solid ${TIER_COLORS[cust.tier]}25`,
                          }}
                        >
                          {cust.tier}
                        </span>
                      </td>

                      {/* Points */}
                      <td style={{ padding: '0.85rem 1rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                        {cust.points.toLocaleString()}
                      </td>

                      {/* Total Spend */}
                      <td style={{ padding: '0.85rem 1rem', color: 'var(--text-primary)' }}>
                        ₹{cust.totalSpend.toLocaleString()}
                      </td>

                      {/* Visits */}
                      <td style={{ padding: '0.85rem 1rem', color: 'var(--text-primary)' }}>
                        {cust.visits}
                      </td>

                      {/* Last Seen */}
                      <td style={{ padding: '0.85rem 1rem', color: 'var(--text-secondary)' }}>
                        {cust.lastSeen}
                      </td>

                      {/* Progress Bar or MAX TIER */}
                      <td style={{ padding: '0.85rem 1rem' }}>
                        {next ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem' }}>
                              <span style={{ color: 'var(--text-muted)' }}>{percent}% complete</span>
                              <span style={{ color: TIER_COLORS[next], fontWeight: '600' }}>
                                {needed.toLocaleString()} pts to {next}
                              </span>
                            </div>
                            <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--bg-input)', borderRadius: '2px', overflow: 'hidden' }}>
                              <div
                                style={{
                                  width: `${percent}%`,
                                  height: '100%',
                                  backgroundColor: TIER_COLORS[next],
                                  borderRadius: '2px',
                                }}
                              ></div>
                            </div>
                          </div>
                        ) : (
                          <span
                            style={{
                              fontSize: '0.7rem',
                              fontWeight: '800',
                              color: 'var(--accent)',
                              letterSpacing: '0.05em',
                            }}
                          >
                            MAX TIER
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" style={{ padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No loyalty profiles found matching the search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Loyalty;

import React from 'react';
import { 
  IndianRupee, 
  Users, 
  TrendingUp, 
  Heart, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar
} from 'recharts';
import { CAMPAIGNS, REVENUE_TREND, CHANNEL_DATA } from '../data/mockData';

// Custom Tooltip matching design system
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-recharts-tooltip">
        <p style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '4px' }}>{label}</p>
        {payload.map((item, idx) => (
          <p key={idx} style={{ color: item.color || 'var(--accent)', fontSize: '0.8rem' }}>
            {item.name}: {item.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Dashboard = ({ selectedBrand = 'All Brands' }) => {
  // 1. Filter campaigns based on selected brand
  const filteredCampaigns = selectedBrand === 'All Brands'
    ? CAMPAIGNS
    : CAMPAIGNS.filter(c => c.brand.toLowerCase() === selectedBrand.toLowerCase());

  const activeCampaignsCount = filteredCampaigns.filter(c => c.status === 'active').length;

  // 2. Scale metrics dynamically to make the dashboard highly responsive
  const getBrandStats = (brandName) => {
    switch (brandName) {
      case 'FabIndia':
        return { rev: '₹1.45Cr', cust: '42,500', roi: '5.2x', ltv: '₹16,200', revColor: 'var(--teal)', roiChange: '+0.8x', ltvChange: '+1.5%' };
      case 'Subway India':
        return { rev: '₹0.38Cr', cust: '11,400', roi: '4.1x', ltv: '₹8,400', revColor: 'var(--teal)', roiChange: '+0.2x', ltvChange: '-1.2%' };
      case 'Taco Bell':
        return { rev: '₹0.62Cr', cust: '19,200', roi: '4.6x', ltv: '₹9,800', revColor: 'var(--teal)', roiChange: '+0.5x', ltvChange: '+2.1%' };
      case 'Aditya Birla':
        return { rev: '₹0.45Cr', cust: '12,900', roi: '3.9x', ltv: '₹18,400', revColor: 'var(--teal)', roiChange: '-0.1x', ltvChange: '-2.8%' };
      case 'Harsha BGS':
        return { rev: '₹0.35Cr', cust: '8,200', roi: '5.8x', ltv: '₹32,000', revColor: 'var(--teal)', roiChange: '+1.2x', ltvChange: '+4.5%' };
      default: // All Brands
        return { rev: '₹3.25Cr', cust: '94,200', roi: '4.8x', ltv: '₹14,800', revColor: 'var(--teal)', roiChange: '+0.6x', ltvChange: '-2.3%' };
    }
  };

  const brandStats = getBrandStats(selectedBrand);

  const metrics = [
    {
      title: 'Total Revenue',
      value: brandStats.rev,
      change: '+18.4%',
      isPositive: true,
      icon: IndianRupee,
      iconColor: 'var(--teal)',
      bgColor: 'var(--teal-muted)',
    },
    {
      title: 'Active Customers',
      value: brandStats.cust,
      change: '+12.1%',
      isPositive: true,
      icon: Users,
      iconColor: 'var(--accent)',
      bgColor: 'var(--accent-muted)',
    },
    {
      title: 'Campaign ROI',
      value: brandStats.roi,
      change: brandStats.roiChange,
      isPositive: !brandStats.roiChange.startsWith('-'),
      icon: TrendingUp,
      iconColor: 'var(--green)',
      bgColor: 'var(--green-muted)',
    },
    {
      title: 'Avg. LTV',
      value: brandStats.ltv,
      change: brandStats.ltvChange,
      isPositive: brandStats.ltvChange.startsWith('+'),
      icon: Heart,
      iconColor: brandStats.ltvChange.startsWith('+') ? 'var(--green)' : 'var(--red)',
      bgColor: brandStats.ltvChange.startsWith('+') ? 'var(--green-muted)' : 'var(--red-muted)',
    },
  ];

  // 3. Scale chart datasets dynamically based on brand share
  const getScaleRatio = (brandName) => {
    switch (brandName) {
      case 'FabIndia': return 0.45;
      case 'Subway India': return 0.12;
      case 'Taco Bell': return 0.19;
      case 'Aditya Birla': return 0.14;
      case 'Harsha BGS': return 0.10;
      default: return 1.0;
    }
  };

  const scale = getScaleRatio(selectedBrand);

  const scaledRevenueTrend = REVENUE_TREND.map(d => ({
    month: d.month,
    revenue: Number((d.revenue * scale).toFixed(2)),
    customers: Math.round(d.customers * scale)
  }));

  // 4. Calculate dynamic channel engagement mix for the brand
  const getDynamicChannelData = () => {
    if (selectedBrand === 'All Brands') return CHANNEL_DATA;

    const channelSent = {};
    filteredCampaigns.forEach(c => {
      // Split compound channels like "WhatsApp + Email"
      const channels = c.channel.split(' + ');
      channels.forEach(ch => {
        channelSent[ch] = (channelSent[ch] || 0) + (c.sent || 1000);
      });
    });

    const total = Object.values(channelSent).reduce((sum, val) => sum + val, 0);
    if (total === 0) return CHANNEL_DATA; // Fallback to global shares if brand has no metrics yet

    return Object.keys(channelSent).map(name => ({
      name,
      value: Math.round((channelSent[name] / total) * 100)
    }));
  };

  const currentChannelData = getDynamicChannelData();

  // Pie colors matching design system
  const COLORS = ['#6c63ff', '#14b8a6', '#f59e0b', '#ef4444'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Subtitle Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '-0.5rem' }}>
        <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--green)', borderRadius: '50%', boxShadow: '0 0 6px var(--green)' }}></div>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {selectedBrand === 'All Brands' ? 'Omnichannel' : selectedBrand} Analytics · November 2024 · {activeCampaignsCount} campaigns active
        </span>
      </div>

      {/* Metrics Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--radius-card)',
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'transform 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--card-border)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
                  {metric.title}
                </span>
                <span style={{ fontSize: '1.6rem', fontWeight: 'var(--weight-heading)', fontFamily: 'var(--font-headings)' }}>
                  {metric.value}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  {metric.isPositive ? (
                    <ArrowUpRight size={14} color="var(--green)" />
                  ) : (
                    <ArrowDownRight size={14} color="var(--red)" />
                  )}
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      color: metric.isPositive ? 'var(--green)' : 'var(--red)',
                    }}
                  >
                    {metric.change}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}> vs last month</span>
                </div>
              </div>

              {/* Icon Container */}
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: 'var(--radius-button)',
                  backgroundColor: metric.bgColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon size={20} color={metric.iconColor} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {/* Revenue Trend Area Chart */}
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--radius-large)',
            padding: '1.5rem',
            height: '350px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 'var(--weight-heading)', marginBottom: '0.25rem' }}>
              Revenue Trend (Cr) - {selectedBrand}
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Monthly platform attributed revenue in ₹ Crores
            </p>
          </div>
          <div style={{ width: '100%', height: '80%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scaledRevenueTrend} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255, 255, 255, 0.04)" strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={11} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  name="Revenue (₹ Cr)" 
                  stroke="var(--accent)" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#revenueGrad)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Channel Mix Pie Chart */}
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--radius-large)',
            padding: '1.5rem',
            height: '350px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 'var(--weight-heading)', marginBottom: '0.25rem' }}>
              Channel Engagement Mix - {selectedBrand}
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              Percentage distribution of messaging volume
            </p>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', height: '80%', width: '100%' }}>
            <div style={{ width: '50%', height: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={currentChannelData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {currentChannelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Custom Legend */}
            <div style={{ width: '50%', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {currentChannelData.map((item, index) => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '10px', height: '10px', backgroundColor: COLORS[index % COLORS.length], borderRadius: '2px' }}></div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '500' }}>
                      {item.name}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Customers Reached Bar Chart */}
      <div
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--card-border)',
          borderRadius: 'var(--radius-large)',
          padding: '1.5rem',
          height: '300px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 'var(--weight-heading)', marginBottom: '0.25rem' }}>
            Customers Reached - {selectedBrand}
          </h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Volume of unique profiles engaged per month
          </p>
        </div>
        <div style={{ width: '100%', height: '75%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={scaledRevenueTrend} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255, 255, 255, 0.04)" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={11} tickLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="customers" name="Reached Users" fill="var(--accent)" radius={[4, 4, 0, 0]}>
                {scaledRevenueTrend.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={index === scaledRevenueTrend.length - 1 ? 'var(--accent)' : 'rgba(108, 99, 255, 0.45)'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Agent Status Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(108, 99, 255, 0.15) 0%, rgba(20, 184, 166, 0.15) 100%)',
          border: '1px solid var(--accent)',
          borderRadius: 'var(--radius-card)',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Glow backdrop decoration */}
        <div
          style={{
            position: 'absolute',
            width: '150px',
            height: '150px',
            background: 'var(--accent)',
            borderRadius: '50%',
            filter: 'blur(80px)',
            opacity: 0.15,
            top: '-50px',
            right: '-50px',
            pointerEvents: 'none',
          }}
        ></div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', zIndex: 1 }}>
          {/* Icon Container */}
          <div
            style={{
              width: '42px',
              height: '42px',
              backgroundColor: 'var(--accent)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(108, 99, 255, 0.4)',
            }}
          >
            <Zap size={20} color="#ffffff" fill="#ffffff" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 'var(--weight-heading)' }}>
              AI Autopilot Active
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              RetainIQ AI is autonomously monitoring channels, adjusting coupon rates, and writing copy for {activeCampaignsCount} campaigns.
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 0.8rem',
            backgroundColor: 'rgba(34, 197, 94, 0.12)',
            border: '1px solid rgba(34, 197, 94, 0.25)',
            borderRadius: '20px',
            zIndex: 1,
          }}
        >
          <span className="pulse-dot"></span>
          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--green)' }}>
            Autonomously managing {activeCampaignsCount} campaigns
          </span>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;

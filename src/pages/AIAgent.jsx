import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Copy, 
  Check, 
  MessageSquare, 
  Mail, 
  Bell, 
  Smartphone, 
  AlertCircle,
  Play,
  RotateCcw
} from 'lucide-react';

const AIAgent = () => {
  const [brand, setBrand] = useState('FabIndia');
  const [selectedTiers, setSelectedTiers] = useState(['Gold']); // multi-select pills
  const [goal, setGoal] = useState('Loyalty Boost');
  const [channel, setChannel] = useState('WhatsApp');
  const [tone, setTone] = useState('Celebratory');
  
  // Status states
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [generatedMessages, setGeneratedMessages] = useState([]);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [useSimulation, setUseSimulation] = useState(false);

  const tiersList = ['Bronze', 'Silver', 'Gold', 'Platinum'];

  // Toggle tier selection
  const handleToggleTier = (tier) => {
    if (selectedTiers.includes(tier)) {
      // Don't allow empty selection
      if (selectedTiers.length > 1) {
        setSelectedTiers(selectedTiers.filter(t => t !== tier));
      }
    } else {
      setSelectedTiers([...selectedTiers, tier]);
    }
  };

  // Channel icon resolver
  const getChannelIcon = (ch) => {
    switch (ch) {
      case 'WhatsApp':
        return <MessageSquare size={16} color="#22c55e" />;
      case 'Email':
        return <Mail size={16} color="#14b8a6" />;
      case 'SMS':
        return <MessageSquare size={16} color="#f59e0b" />;
      case 'Push Notification':
        return <Bell size={16} color="#6c63ff" />;
      default:
        return <Smartphone size={16} />;
    }
  };

  // Copy to clipboard
  const handleCopyText = (text, index) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => {
          setCopiedIndex(index);
          setTimeout(() => setCopiedIndex(null), 2000);
        })
        .catch(err => {
          console.error("Copy failed: ", err);
        });
    } else {
      // Fallback
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
      } catch (err) {
        console.error("Fallback copy failed: ", err);
      }
      document.body.removeChild(textArea);
    }
  };

  // Client-side local generator fallback (simulates high quality response)
  const generateSimulatedMessages = (brand, tiers, goal, channel, tone) => {
    const tierStr = tiers.join(' & ');
    const maxChars = channel === 'SMS' ? 160 : 300;

    let templates = [];
    if (tone === 'Celebratory') {
      templates = [
        `🎉 Sparkle in style, ${tierStr} Member! To celebrate Diwali, ${brand} brings you an exclusive 25% off our premium handcrafted range. Use code FESTIVE25 at checkout. Valid till Sunday! ✨ Shop now: rtiq.co/diwali`,
        `Greetings ${tierStr} VIP! 🌟 You've earned special rewards at ${brand}. Grab your double points bonus on all celebratory collections this week. Let's make this season memorable. T&C apply. Shop: rtiq.co/festive`,
        `A toast to our finest! 🥂 As a valued ${tierStr} customer, we invite you to the private pre-sale launch at ${brand}. Enjoy priority checkout and flat 20% off with coupon VIPCELEB. Shop here: rtiq.co/vip`
      ];
    } else if (tone === 'Urgent') {
      templates = [
        `🚨 HUrry! Your ${tierStr} reward points are expiring in 48 hours at ${brand}. Don't lose ₹500 worth of loyalty value. Use code EXP48 to redeem instantly on your next basket! Shop: rtiq.co/exp`,
        `LAST CHANCE: ${brand} ${tierStr} exclusive offer ends tonight! ⏱️ Get your complimentary dessert or free side on orders above ₹499. Apply coupon LASTCALL at checkout. Order now: rtiq.co/last`,
        `Clock is ticking! ⏰ Exclusive loyalty rewards for ${tierStr} tier members expire soon at ${brand}. Complete your 5th visit today to unlock the next level benefits. Book slot: rtiq.co/timer`
      ];
    } else if (tone === 'Friendly') {
      templates = [
        `Hey there! 👋 Just a friendly reminder from ${brand}. As a ${tierStr} member, your favorite custom meals are waiting. Use code LOYALFRIEND for a free upgrade on your drink today. Order: rtiq.co/fresh`,
        `We love having you with us! ❤️ To thank you for being a top ${tierStr} member, ${brand} has loaded a special ₹200 gift card into your account. Treat yourself this week! Claim here: rtiq.co/gift`,
        `Hi! Hope you're having a great day. 🌸 We noticed you haven't visited ${brand} lately. Here is a friendly 15% discount code HELLO15 to welcome you back. See you soon! Details: rtiq.co/hello`
      ];
    } else { // Formal
      templates = [
        `Dear ${tierStr} Member, ${brand} is pleased to present our curated seasonal catalog. In recognition of your continued patronage, enjoy early access with complimentary shipping using code CURATED. View: rtiq.co/formal`,
        `RetainIQ Loyalty Update: ${brand} requests the honor of your presence at our upcoming member preview. Redeem your ${tierStr} reward points for exclusive passes. RSVP: rtiq.co/rsvp`,
        `Valued Client, ${brand} appreciates your dedication. We have updated your account parameters. Kindly apply coupon PARTNER at checkout to unlock your tailored 15% corporate discount. Log in: rtiq.co/login`
      ];
    }

    // Trim messages to fit length requirements
    return templates.map(msg => msg.slice(0, maxChars));
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setErrorMsg('');
    setGeneratedMessages([]);

    const joinedTiers = selectedTiers.join(', ');
    
    // Add your Anthropic API key here
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

    // Check if API Key is present or if user explicitly requested simulation
    if (!apiKey || useSimulation) {
      // Simulate API call latency (1.2 seconds)
      setTimeout(() => {
        try {
          const results = generateSimulatedMessages(brand, selectedTiers, goal, channel, tone);
          setGeneratedMessages(results);
        } catch (err) {
          setErrorMsg(`Failed to generate simulated messages: ${err.message}`);
        } finally {
          setIsLoading(false);
        }
      }, 1200);
      return;
    }

    // Real API Call to Anthropic
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "dangerously-allow-browser": "true" // Allows fetch from client-side SPA
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are an AI marketing agent for ${brand}. 
            Generate exactly 3 short, punchy, personalized marketing messages for 
            ${joinedTiers} tier customers. Goal: ${goal}. Channel: ${channel}. Tone: ${tone}.
            Return ONLY a JSON array of 3 strings, no extra text.
            Each message max 160 chars for SMS, 300 chars for others.`
          }]
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.error?.message || `API error (Status ${response.status})`);
      }

      const data = await response.json();
      const rawText = data.content[0].text;
      
      // Attempt to parse JSON array from model output
      // Find JSON block if Claude included markdown
      const jsonStart = rawText.indexOf('[');
      const jsonEnd = rawText.lastIndexOf(']') + 1;
      
      if (jsonStart === -1 || jsonEnd === 0) {
        throw new Error("Invalid format returned by AI. Please try again.");
      }
      
      const parsedArray = JSON.parse(rawText.slice(jsonStart, jsonEnd));
      if (!Array.isArray(parsedArray) || parsedArray.length !== 3) {
        throw new Error("Expected an array of exactly 3 messages.");
      }

      setGeneratedMessages(parsedArray);
    } catch (err) {
      console.error(err);
      setErrorMsg(`Anthropic API call failed: ${err.message}. (Click the 'Simulate Locally' option to run offline)`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Sub Title */}
      <div style={{ marginTop: '-0.5rem' }}>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Create hyper-personalized, contextualized campaign copies tailored for specific customer segments.
        </p>
      </div>

      {/* Main Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.25fr',
          gap: '1.5rem',
          alignItems: 'flex-start',
        }}
      >
        {/* Left Input Form Panel */}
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
          <h3 style={{ fontSize: '1.1rem', fontWeight: 'var(--weight-heading)', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.75rem' }}>
            Generation Parameters
          </h3>

          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>BRAND CONTEXT</label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              style={{ width: '100%', padding: '0.65rem 0.8rem' }}
            >
              <option value="FabIndia">FabIndia (Ethnic fashion & lifestyle)</option>
              <option value="Subway India">Subway India (Healthy sandwiches & salads)</option>
              <option value="Taco Bell">Taco Bell (Mexican fast food)</option>
              <option value="Aditya Birla">Aditya Birla (Apparel & fashion brands)</option>
              <option value="Harsha BGS">Harsha BGS (Premium electronics retail)</option>
            </select>
          </div>

          {/* Customer Tier - Multi-Select Pills */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
              TARGET CUSTOMER TIERS (SELECT MULTIPLE)
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
              {tiersList.map((tier) => {
                const isSelected = selectedTiers.includes(tier);
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => handleToggleTier(tier)}
                    style={{
                      padding: '0.45rem 0.9rem',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      border: '1px solid',
                      borderColor: isSelected ? 'var(--accent)' : 'var(--card-border)',
                      backgroundColor: isSelected ? 'var(--accent-muted)' : 'var(--bg-input)',
                      color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {tier}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Goals and Channels Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {/* Goal */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>CAMPAIGN GOAL</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.8rem' }}
              >
                <option value="Retention">Retention</option>
                <option value="Re-engagement">Re-engagement</option>
                <option value="Loyalty Boost">Loyalty Boost</option>
                <option value="Upsell">Upsell Promotion</option>
              </select>
            </div>

            {/* Channel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>CHANNEL</label>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.8rem' }}
              >
                <option value="WhatsApp">WhatsApp</option>
                <option value="Email">Email</option>
                <option value="SMS">SMS</option>
                <option value="Push Notification">Push Notification</option>
              </select>
            </div>
          </div>

          {/* Tone */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>BRAND TONE</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              style={{ width: '100%', padding: '0.65rem 0.8rem' }}
            >
              <option value="Friendly">Friendly & Approachable</option>
              <option value="Formal">Formal & Professional</option>
              <option value="Urgent">Urgent (Scarcity Driven)</option>
              <option value="Celebratory">Celebratory (Festive & Joyful)</option>
            </select>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.6rem',
              width: '100%',
              padding: '0.75rem',
              backgroundColor: 'var(--accent)',
              color: '#ffffff',
              fontWeight: '700',
              fontSize: '0.9rem',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.7 : 1,
              boxShadow: '0 4px 14px rgba(108, 99, 255, 0.3)',
              marginTop: '0.5rem',
            }}
            onMouseEnter={(e) => {
              if (!isLoading) e.currentTarget.style.filter = 'brightness(1.1)';
            }}
            onMouseLeave={(e) => {
              if (!isLoading) e.currentTarget.style.filter = 'brightness(1)';
            }}
          >
            <Sparkles size={16} />
            {isLoading ? 'Generating Copies...' : 'Generate Messages'}
          </button>

          {/* API Key Simulation Switcher */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.75rem',
              backgroundColor: 'var(--bg-input)',
              borderRadius: 'var(--radius-button)',
              border: '1px solid var(--card-border)',
              marginTop: '0.5rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-primary)', fontWeight: '600' }}>Local Simulation Mode</span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Generate mock results without API key</span>
            </div>
            <button
              onClick={() => setUseSimulation(!useSimulation)}
              style={{
                width: '40px',
                height: '20px',
                borderRadius: '10px',
                backgroundColor: useSimulation ? 'var(--green)' : 'var(--text-muted)',
                position: 'relative',
                transition: 'background-color 0.2s ease',
                padding: 0,
              }}
            >
              <span
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  position: 'absolute',
                  top: '2px',
                  left: useSimulation ? '22px' : '2px',
                  transition: 'left 0.2s ease',
                }}
              ></span>
            </button>
          </div>
        </div>

        {/* Right Output Panel */}
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--radius-large)',
            padding: '1.5rem',
            minHeight: '450px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <h3 style={{ fontSize: '1.1rem', fontWeight: 'var(--weight-heading)', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
            AI Generated Copies
          </h3>

          {/* Conditionally Render Empty, Shimmer, Error, or Message Cards */}
          {errorMsg && (
            <div
              style={{
                backgroundColor: 'var(--red-muted)',
                border: '1px solid rgba(239, 68, 68, 0.25)',
                borderRadius: 'var(--radius-card)',
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                color: 'var(--red)',
              }}
            >
              <AlertCircle size={20} style={{ flexShrink: 0 }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>Execution Error</span>
                <span style={{ fontSize: '0.8rem', lineHeight: '1.4' }}>{errorMsg}</span>
                <button
                  onClick={() => {
                    setUseSimulation(true);
                    setErrorMsg('');
                  }}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    color: 'var(--text-primary)',
                    padding: '0.4rem 0.8rem',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 'var(--radius-button)',
                    alignSelf: 'flex-start',
                    marginTop: '0.25rem',
                  }}
                >
                  Switch to Local Simulator
                </button>
              </div>
            </div>
          )}

          {/* Shimmer Loader */}
          {isLoading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', flexGrow: 1 }}>
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="shimmer-card"
                  style={{
                    height: '110px',
                    borderRadius: 'var(--radius-card)',
                    border: '1px solid var(--card-border)',
                  }}
                ></div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !errorMsg && generatedMessages.length === 0 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                flexGrow: 1,
                gap: '1rem',
                textAlign: 'center',
                padding: '2rem 1rem',
              }}
            >
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  backgroundColor: 'var(--accent-muted)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent)',
                  boxShadow: '0 0 15px rgba(108, 99, 255, 0.1)',
                }}
              >
                <Sparkles size={28} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 'var(--weight-heading)', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                  Awaiting Input Configuration
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: '280px', lineHeight: '1.4' }}>
                  Hit generate to create AI-powered personalized messages for your brand campaigns.
                </p>
              </div>
            </div>
          )}

          {/* Message List */}
          {!isLoading && !errorMsg && generatedMessages.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', flexGrow: 1 }}>
              {generatedMessages.map((msg, idx) => {
                const charCount = msg.length;
                const maxCount = channel === 'SMS' ? 160 : 300;
                
                return (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.01)',
                      border: '1px solid var(--card-border)',
                      borderRadius: 'var(--radius-card)',
                      padding: '1rem 1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      transition: 'border-color 0.2s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--card-border)'}
                  >
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {getChannelIcon(channel)}
                        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                          Option {idx + 1}
                        </span>
                      </div>
                      
                      {/* Target segment list */}
                      <div style={{ display: 'flex', gap: '0.35rem' }}>
                        {selectedTiers.map(t => (
                          <span
                            key={t}
                            style={{
                              fontSize: '0.65rem',
                              fontWeight: '700',
                              padding: '0.15rem 0.4rem',
                              borderRadius: '4px',
                              backgroundColor: 'rgba(108, 99, 255, 0.1)',
                              color: 'var(--accent)',
                              border: '1px solid rgba(108, 99, 255, 0.15)',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Copy Text Body */}
                    <div
                      style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-primary)',
                        lineHeight: '1.5',
                        backgroundColor: 'var(--bg-input)',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-button)',
                        border: '1px solid rgba(255,255,255,0.02)',
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {msg}
                    </div>

                    {/* Footer Actions */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      {/* Character Count */}
                      <span
                        style={{
                          fontSize: '0.7rem',
                          color: charCount > maxCount ? 'var(--red)' : 'var(--text-muted)',
                        }}
                      >
                        {charCount} / {maxCount} characters
                      </span>

                      {/* Copy CTA */}
                      <button
                        onClick={() => handleCopyText(msg, idx)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          padding: '0.4rem 0.8rem',
                          backgroundColor: copiedIndex === idx ? 'var(--green-muted)' : 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid',
                          borderColor: copiedIndex === idx ? 'rgba(34, 197, 94, 0.2)' : 'var(--card-border)',
                          borderRadius: 'var(--radius-button)',
                          color: copiedIndex === idx ? 'var(--green)' : 'var(--text-secondary)',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                        }}
                        onMouseEnter={(e) => {
                          if (copiedIndex !== idx) {
                            e.currentTarget.style.color = 'var(--text-primary)';
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (copiedIndex !== idx) {
                            e.currentTarget.style.color = 'var(--text-secondary)';
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                          }
                        }}
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check size={12} />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            Copy Copy
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default AIAgent;

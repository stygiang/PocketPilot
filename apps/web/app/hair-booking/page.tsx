'use client';

import { useState } from 'react';

const SERVICES = [
  { id: 'cut', name: 'Haircut & Style', duration: '45 min', price: 65 },
  { id: 'color', name: 'Full Color', duration: '2 hr', price: 120 },
  { id: 'highlights', name: 'Highlights', duration: '2.5 hr', price: 150 },
  { id: 'blowout', name: 'Blowout', duration: '30 min', price: 45 },
  { id: 'treatment', name: 'Deep Treatment', duration: '1 hr', price: 80 },
  { id: 'keratin', name: 'Keratin Treatment', duration: '3 hr', price: 250 },
];

const STYLISTS = [
  { id: 'maya', name: 'Maya Chen', specialty: 'Color Specialist', rating: 4.9, reviews: 312, emoji: '👩🏻' },
  { id: 'jordan', name: 'Jordan Lee', specialty: 'Cut & Style', rating: 4.8, reviews: 247, emoji: '🧑🏽' },
  { id: 'sofia', name: 'Sofia Reyes', specialty: 'Extensions & Texture', rating: 4.9, reviews: 189, emoji: '👩🏾' },
  { id: 'alex', name: 'Alex Kim', specialty: 'Precision Cuts', rating: 4.7, reviews: 421, emoji: '🧑🏻' },
];

const TIMES = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'];

function generateDates() {
  const dates: { label: string; day: string; date: Date }[] = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() !== 0) {
      dates.push({ label: `${months[d.getMonth()]} ${d.getDate()}`, day: days[d.getDay()], date: d });
    }
  }
  return dates;
}

const DATES = generateDates();

type Step = 'service' | 'stylist' | 'datetime' | 'details' | 'confirm';

export default function HairBookingPage() {
  const [step, setStep] = useState<Step>('service');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedStylist, setSelectedStylist] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' });
  const [booked, setBooked] = useState(false);

  const service = SERVICES.find(s => s.id === selectedService);
  const stylist = STYLISTS.find(s => s.id === selectedStylist);

  const steps: Step[] = ['service', 'stylist', 'datetime', 'details', 'confirm'];
  const stepIdx = steps.indexOf(step);

  const canNext = () => {
    if (step === 'service') return !!selectedService;
    if (step === 'stylist') return !!selectedStylist;
    if (step === 'datetime') return !!selectedDate && !!selectedTime;
    if (step === 'details') return !!form.name && !!form.email && !!form.phone;
    return true;
  };

  const next = () => {
    const idx = steps.indexOf(step);
    if (idx < steps.length - 1) setStep(steps[idx + 1]);
  };
  const back = () => {
    const idx = steps.indexOf(step);
    if (idx > 0) setStep(steps[idx - 1]);
  };

  const handleBook = () => setBooked(true);

  const s: Record<string, React.CSSProperties> = {
    page: { minHeight: '100vh', background: 'linear-gradient(135deg, #1a0a2e 0%, #16213e 50%, #0f3460 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 16px 40px', fontFamily: "'Space Grotesk', sans-serif", color: '#fff' },
    header: { width: '100%', maxWidth: 680, textAlign: 'center', padding: '48px 0 32px' },
    logo: { fontSize: 14, letterSpacing: 4, color: '#c084fc', textTransform: 'uppercase', marginBottom: 8, fontWeight: 600 },
    title: { fontSize: 42, fontWeight: 700, letterSpacing: -1, marginBottom: 6, lineHeight: 1.1 },
    subtitle: { color: '#94a3b8', fontSize: 15 },
    card: { width: '100%', maxWidth: 680, background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: 32 },
    progress: { display: 'flex', gap: 6, marginBottom: 32, alignItems: 'center' },
    progressDot: (active: boolean, done: boolean): React.CSSProperties => ({ height: 4, flex: 1, borderRadius: 999, background: done ? '#c084fc' : active ? 'linear-gradient(90deg,#c084fc,#818cf8)' : 'rgba(255,255,255,0.1)', transition: 'all 0.3s' }),
    stepLabel: { fontSize: 13, color: '#94a3b8', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 2, fontWeight: 600 },
    stepTitle: { fontSize: 22, fontWeight: 700, marginBottom: 24 },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 },
    serviceCard: (sel: boolean): React.CSSProperties => ({ background: sel ? 'rgba(192,132,252,0.15)' : 'rgba(255,255,255,0.04)', border: sel ? '1.5px solid #c084fc' : '1.5px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '18px 16px', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left' }),
    serviceName: { fontWeight: 600, fontSize: 15, marginBottom: 4 },
    serviceMeta: { fontSize: 13, color: '#94a3b8', display: 'flex', justifyContent: 'space-between' },
    stylistGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 },
    stylistCard: (sel: boolean): React.CSSProperties => ({ background: sel ? 'rgba(192,132,252,0.15)' : 'rgba(255,255,255,0.04)', border: sel ? '1.5px solid #c084fc' : '1.5px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '20px 16px', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'center' }),
    avatar: { fontSize: 42, marginBottom: 8 },
    stylistName: { fontWeight: 600, fontSize: 15, marginBottom: 2 },
    stylistSpec: { fontSize: 12, color: '#94a3b8', marginBottom: 6 },
    rating: { fontSize: 12, color: '#fbbf24' },
    dateScroll: { display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 20, scrollbarWidth: 'none' },
    dateBtn: (sel: boolean): React.CSSProperties => ({ flexShrink: 0, background: sel ? '#c084fc' : 'rgba(255,255,255,0.04)', border: sel ? '1.5px solid #c084fc' : '1.5px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '10px 14px', cursor: 'pointer', textAlign: 'center', minWidth: 60, transition: 'all 0.2s', color: sel ? '#fff' : '#cbd5e1' }),
    dateBtnDay: { fontSize: 11, fontWeight: 500, marginBottom: 4, opacity: 0.7 },
    dateBtnDate: { fontSize: 15, fontWeight: 700 },
    timesGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 },
    timeBtn: (sel: boolean): React.CSSProperties => ({ background: sel ? '#c084fc' : 'rgba(255,255,255,0.04)', border: sel ? '1.5px solid #c084fc' : '1.5px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 6px', cursor: 'pointer', fontSize: 13, fontWeight: 500, color: sel ? '#fff' : '#cbd5e1', transition: 'all 0.2s', textAlign: 'center' }),
    label: { fontSize: 13, color: '#94a3b8', marginBottom: 6, fontWeight: 500 },
    input: { width: '100%', background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 16px', fontSize: 15, color: '#fff', outline: 'none', boxSizing: 'border-box', marginBottom: 16, fontFamily: "'Space Grotesk', sans-serif" },
    summaryRow: { display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: 15 },
    summaryLabel: { color: '#94a3b8' },
    summaryValue: { fontWeight: 600 },
    total: { display: 'flex', justifyContent: 'space-between', padding: '16px 0 0', fontSize: 18, fontWeight: 700 },
    btnRow: { display: 'flex', gap: 12, marginTop: 28 },
    btnBack: { flex: 1, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14, padding: '14px', fontSize: 15, fontWeight: 600, color: '#fff', cursor: 'pointer' },
    btnNext: (enabled: boolean): React.CSSProperties => ({ flex: 2, background: enabled ? 'linear-gradient(135deg, #c084fc, #818cf8)' : 'rgba(255,255,255,0.08)', border: 'none', borderRadius: 14, padding: '14px', fontSize: 15, fontWeight: 700, color: enabled ? '#fff' : '#4b5563', cursor: enabled ? 'pointer' : 'not-allowed', transition: 'all 0.2s' }),
    successIcon: { fontSize: 64, marginBottom: 16, textAlign: 'center' as const },
    successTitle: { fontSize: 28, fontWeight: 700, textAlign: 'center' as const, marginBottom: 8 },
    successSub: { color: '#94a3b8', textAlign: 'center' as const, marginBottom: 28, lineHeight: 1.6 },
    tag: { display: 'inline-block', background: 'rgba(192,132,252,0.15)', border: '1px solid rgba(192,132,252,0.3)', borderRadius: 999, padding: '4px 12px', fontSize: 13, color: '#c084fc', marginBottom: 24 },
  };

  if (booked) {
    return (
      <div style={s.page}>
        <div style={s.header}>
          <div style={s.logo}>✦ Lumière Studio</div>
          <div style={s.title}>You're all set!</div>
        </div>
        <div style={s.card}>
          <div style={s.successIcon}>🎉</div>
          <div style={s.successTitle}>Booking Confirmed</div>
          <div style={s.successSub}>
            A confirmation has been sent to <strong>{form.email}</strong>.<br />
            We look forward to seeing you!
          </div>
          <div style={{ ...s.summaryRow, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <span style={s.summaryLabel}>Service</span>
            <span style={s.summaryValue}>{service?.name}</span>
          </div>
          <div style={s.summaryRow}>
            <span style={s.summaryLabel}>Stylist</span>
            <span style={s.summaryValue}>{stylist?.name}</span>
          </div>
          <div style={s.summaryRow}>
            <span style={s.summaryLabel}>Date & Time</span>
            <span style={s.summaryValue}>{selectedDate} at {selectedTime}</span>
          </div>
          <div style={{ ...s.summaryRow, borderBottom: 'none' }}>
            <span style={s.summaryLabel}>Name</span>
            <span style={s.summaryValue}>{form.name}</span>
          </div>
          <div style={{ paddingTop: 20 }}>
            <button onClick={() => { setBooked(false); setStep('service'); setSelectedService(null); setSelectedStylist(null); setSelectedDate(null); setSelectedTime(null); setForm({ name: '', email: '', phone: '', notes: '' }); }} style={{ ...s.btnNext(true), width: '100%' }}>
              Book Another Appointment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div style={s.logo}>✦ Lumière Studio</div>
        <h1 style={s.title}>Book Your Appointment</h1>
        <p style={s.subtitle}>Premium hair care in the heart of the city</p>
      </div>

      <div style={s.card}>
        {/* Progress bar */}
        <div style={s.progress}>
          {steps.map((st, i) => (
            <div key={st} style={s.progressDot(i === stepIdx, i < stepIdx)} />
          ))}
        </div>

        {/* Step: Service */}
        {step === 'service' && (
          <>
            <div style={s.stepLabel}>Step 1 of 5</div>
            <div style={s.stepTitle}>Choose a Service</div>
            <div style={s.grid}>
              {SERVICES.map(svc => (
                <div key={svc.id} style={s.serviceCard(selectedService === svc.id)} onClick={() => setSelectedService(svc.id)}>
                  <div style={s.serviceName}>{svc.name}</div>
                  <div style={s.serviceMeta}>
                    <span>{svc.duration}</span>
                    <span style={{ color: selectedService === svc.id ? '#c084fc' : '#e2e8f0', fontWeight: 600 }}>${svc.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Step: Stylist */}
        {step === 'stylist' && (
          <>
            <div style={s.stepLabel}>Step 2 of 5</div>
            <div style={s.stepTitle}>Choose Your Stylist</div>
            <div style={s.stylistGrid}>
              {STYLISTS.map(st => (
                <div key={st.id} style={s.stylistCard(selectedStylist === st.id)} onClick={() => setSelectedStylist(st.id)}>
                  <div style={s.avatar}>{st.emoji}</div>
                  <div style={s.stylistName}>{st.name}</div>
                  <div style={s.stylistSpec}>{st.specialty}</div>
                  <div style={s.rating}>★ {st.rating} <span style={{ color: '#64748b' }}>({st.reviews})</span></div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Step: Date & Time */}
        {step === 'datetime' && (
          <>
            <div style={s.stepLabel}>Step 3 of 5</div>
            <div style={s.stepTitle}>Pick a Date & Time</div>
            <div style={{ marginBottom: 8, ...s.label }}>Available Dates</div>
            <div style={s.dateScroll}>
              {DATES.map(d => (
                <div key={d.label} style={s.dateBtn(selectedDate === d.label)} onClick={() => setSelectedDate(d.label)}>
                  <div style={s.dateBtnDay}>{d.day}</div>
                  <div style={s.dateBtnDate}>{d.label.split(' ')[1]}</div>
                  <div style={{ fontSize: 10, opacity: 0.6, marginTop: 2 }}>{d.label.split(' ')[0]}</div>
                </div>
              ))}
            </div>
            {selectedDate && (
              <>
                <div style={{ ...s.label, marginBottom: 10 }}>Available Times for {selectedDate}</div>
                <div style={s.timesGrid}>
                  {TIMES.map(t => (
                    <div key={t} style={s.timeBtn(selectedTime === t)} onClick={() => setSelectedTime(t)}>{t}</div>
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* Step: Details */}
        {step === 'details' && (
          <>
            <div style={s.stepLabel}>Step 4 of 5</div>
            <div style={s.stepTitle}>Your Details</div>
            <div style={s.label}>Full Name *</div>
            <input style={s.input} placeholder="Jane Smith" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            <div style={s.label}>Email Address *</div>
            <input style={s.input} type="email" placeholder="jane@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            <div style={s.label}>Phone Number *</div>
            <input style={s.input} type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
            <div style={s.label}>Special Requests (optional)</div>
            <textarea style={{ ...s.input, minHeight: 90, resize: 'vertical' }} placeholder="Any allergies, preferences, or notes..." value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
          </>
        )}

        {/* Step: Confirm */}
        {step === 'confirm' && (
          <>
            <div style={s.stepLabel}>Step 5 of 5</div>
            <div style={s.stepTitle}>Review & Confirm</div>
            <div style={s.summaryRow}><span style={s.summaryLabel}>Service</span><span style={s.summaryValue}>{service?.name}</span></div>
            <div style={s.summaryRow}><span style={s.summaryLabel}>Stylist</span><span style={s.summaryValue}>{stylist?.emoji} {stylist?.name}</span></div>
            <div style={s.summaryRow}><span style={s.summaryLabel}>Date</span><span style={s.summaryValue}>{selectedDate}</span></div>
            <div style={s.summaryRow}><span style={s.summaryLabel}>Time</span><span style={s.summaryValue}>{selectedTime}</span></div>
            <div style={s.summaryRow}><span style={s.summaryLabel}>Duration</span><span style={s.summaryValue}>{service?.duration}</span></div>
            <div style={s.summaryRow}><span style={s.summaryLabel}>Name</span><span style={s.summaryValue}>{form.name}</span></div>
            <div style={{ ...s.summaryRow, borderBottom: 'none' }}><span style={s.summaryLabel}>Contact</span><span style={s.summaryValue}>{form.phone}</span></div>
            <div style={s.total}><span>Total</span><span style={{ color: '#c084fc' }}>${service?.price}</span></div>
            <div style={{ fontSize: 13, color: '#64748b', marginTop: 8 }}>✓ Free cancellation up to 24 hours before</div>
          </>
        )}

        {/* Nav buttons */}
        <div style={s.btnRow}>
          {stepIdx > 0 && (
            <button onClick={back} style={s.btnBack}>← Back</button>
          )}
          {step !== 'confirm' ? (
            <button onClick={next} disabled={!canNext()} style={s.btnNext(canNext())}>
              Continue →
            </button>
          ) : (
            <button onClick={handleBook} style={s.btnNext(true)}>
              Confirm Booking
            </button>
          )}
        </div>
      </div>

      <div style={{ marginTop: 24, fontSize: 13, color: '#334155', textAlign: 'center' }}>
        Questions? Call us at <span style={{ color: '#c084fc' }}>(555) 867-5309</span>
      </div>
    </div>
  );
}

import { useState, useEffect, useCallback, useRef } from "react";

// ─── PREGNANCY DATA ───────────────────────────────────────────────────────────
const WEEK_DATA = {
  4:  { size: "Poppy Seed", sizeEmoji: "🌱", cm: 0.1, description: "Your baby is a tiny cluster of cells called a blastocyst, nestling into your uterine lining.", tip: "Start prenatal vitamins with folic acid immediately.", symptoms: ["Missed period", "Light spotting", "Mild cramping"] },
  5:  { size: "Apple Seed", sizeEmoji: "🍎", cm: 0.13, description: "The neural tube is forming — this becomes your baby's brain and spinal cord.", tip: "Stay hydrated and rest when needed.", symptoms: ["Nausea", "Breast tenderness", "Fatigue"] },
  6:  { size: "Sweet Pea", sizeEmoji: "🫛", cm: 0.6, description: "Tiny arm and leg buds are sprouting! The heart is beating at about 100-160 bpm.", tip: "Ginger tea can help ease morning sickness.", symptoms: ["Morning sickness", "Frequent urination", "Mood swings"] },
  7:  { size: "Blueberry", sizeEmoji: "🫐", cm: 1.0, description: "Baby's facial features are beginning to form. The brain is growing rapidly.", tip: "Small, frequent meals help combat nausea.", symptoms: ["Fatigue", "Food aversions", "Heightened smell"] },
  8:  { size: "Raspberry", sizeEmoji: "🍓", cm: 1.6, description: "All essential organs have begun to develop. Baby's fingers and toes are webbing.", tip: "Light walks can boost energy levels.", symptoms: ["Bloating", "Heartburn", "Vivid dreams"] },
  9:  { size: "Cherry", sizeEmoji: "🍒", cm: 2.3, description: "Baby is now officially called a fetus! Tiny muscles are forming.", tip: "Schedule your first prenatal appointment if you haven't.", symptoms: ["Nausea", "Fatigue", "Breast changes"] },
  10: { size: "Strawberry", sizeEmoji: "🍓", cm: 3.1, description: "All vital organs are formed and starting to function. Baby can swallow.", tip: "Consider announcing your pregnancy to close family.", symptoms: ["Round ligament pain", "Mild cramping", "Bloating"] },
  11: { size: "Lime", sizeEmoji: "🍋", cm: 4.1, description: "Baby's fingers and toes are separated. Tooth buds are forming.", tip: "Start researching prenatal classes in your area.", symptoms: ["Nausea easing", "More energy", "Skin changes"] },
  12: { size: "Plum", sizeEmoji: "🍑", cm: 5.4, description: "The risk of miscarriage drops significantly. Baby can open and close fists.", tip: "First trimester screening tests are typically done now.", symptoms: ["Reduced nausea", "Visible bump starting", "Headaches"] },
  13: { size: "Peach", sizeEmoji: "🍑", cm: 7.4, description: "You're in the second trimester! Baby has fingerprints now.", tip: "This is a great time to share your news with the world.", symptoms: ["Growing bump", "Increased appetite", "Less fatigue"] },
  14: { size: "Lemon", sizeEmoji: "🍋", cm: 8.7, description: "Baby can make facial expressions and has a functioning thyroid.", tip: "Start moisturizing your belly to prevent stretch marks.", symptoms: ["Decreased nausea", "More energy", "Nasal congestion"] },
  16: { size: "Avocado", sizeEmoji: "🥑", cm: 11.6, description: "Baby's eyes can move, and they can hear your voice for the first time.", tip: "Talk and sing to your baby — they can hear you!", symptoms: ["Backache", "Leg cramps", "Increased appetite"] },
  20: { size: "Banana", sizeEmoji: "🍌", cm: 25.6, description: "Halfway there! Baby's movements become stronger and more noticeable.", tip: "Schedule your anatomy scan ultrasound.", symptoms: ["Baby movements (quickening)", "Swollen feet", "Heartburn"] },
  24: { size: "Ear of Corn", sizeEmoji: "🌽", cm: 30, description: "Baby's brain is developing rapidly. Lungs are maturing.", tip: "Consider starting a birth plan. Research delivery options.", symptoms: ["Braxton Hicks contractions", "Back pain", "Shortness of breath"] },
  28: { size: "Eggplant", sizeEmoji: "🍆", cm: 37.6, description: "Welcome to the third trimester! Baby can blink and has eyelashes.", tip: "Start preparing your hospital bag.", symptoms: ["Frequent urination", "Heartburn", "Difficulty sleeping"] },
  32: { size: "Squash", sizeEmoji: "🎃", cm: 42.4, description: "Baby is practicing breathing movements. Fingernails are fully grown.", tip: "Tour your birth center or hospital.", symptoms: ["Swelling", "Pelvic pressure", "Fatigue"] },
  36: { size: "Honeydew Melon", sizeEmoji: "🍈", cm: 47.4, description: "Baby is almost ready! Most babies settle into head-down position.", tip: "Pack your hospital bag and install the car seat.", symptoms: ["Pelvic pressure", "Frequent urination", "Nesting instinct"] },
  40: { size: "Small Pumpkin", sizeEmoji: "🎃", cm: 51.2, description: "Full term! Your baby is ready to meet the world. You're amazing!", tip: "Rest, stay calm, and trust your body. You've got this, Vinu! 💖", symptoms: ["Contractions", "Water breaking", "Nesting"] },
};

const getWeekData = (week) => {
  const keys = Object.keys(WEEK_DATA).map(Number).sort((a, b) => a - b);
  let best = keys[0];
  for (const k of keys) { if (k <= week) best = k; }
  return WEEK_DATA[best] || WEEK_DATA[12];
};

const DAILY_TIPS = [
  "Stay hydrated — aim for 8-10 glasses of water today 💧",
  "Take your prenatal vitamins with a light snack 💊",
  "A 20-minute walk today will boost your energy and mood 🌸",
  "Practice deep breathing exercises — 5 minutes of calm 🧘",
  "Eat iron-rich foods like spinach, lentils, or lean meat today 🥗",
  "Rest when your body asks. Growing a human is hard work! 😴",
  "Talk to your baby — they can hear your voice and feel your love 💕",
  "Avoid processed foods and opt for wholesome snacks 🍎",
  "Do gentle pelvic floor exercises today 💪",
  "Write in your pregnancy journal — capture these precious moments 📖",
];

const FOODS_TO_EAT = [
  { name: "Spinach", emoji: "🥬", benefit: "Rich in iron & folate", category: "veg" },
  { name: "Lentils", emoji: "🫘", benefit: "Protein & fiber", category: "veg" },
  { name: "Eggs", emoji: "🥚", benefit: "Complete protein & choline", category: "nonveg" },
  { name: "Salmon", emoji: "🐟", benefit: "Omega-3 fatty acids", category: "nonveg" },
  { name: "Sweet Potato", emoji: "🍠", benefit: "Beta-carotene & fiber", category: "veg" },
  { name: "Walnuts", emoji: "🥜", benefit: "Omega-3 & healthy fats", category: "veg" },
  { name: "Yogurt", emoji: "🥛", benefit: "Calcium & probiotics", category: "veg" },
  { name: "Avocado", emoji: "🥑", benefit: "Folate & healthy fats", category: "veg" },
  { name: "Chicken", emoji: "🍗", benefit: "Lean protein & iron", category: "nonveg" },
  { name: "Berries", emoji: "🍓", benefit: "Antioxidants & vitamin C", category: "veg" },
  { name: "Oats", emoji: "🌾", benefit: "Complex carbs & fiber", category: "veg" },
  { name: "Milk", emoji: "🥛", benefit: "Calcium & vitamin D", category: "veg" },
];

const FOODS_TO_AVOID = [
  { name: "Raw Fish/Sushi", emoji: "🍣", reason: "Risk of mercury & bacteria" },
  { name: "Alcohol", emoji: "🍷", reason: "Harmful to baby's development" },
  { name: "Raw Eggs", emoji: "🥚", reason: "Risk of salmonella" },
  { name: "Unpasteurized Cheese", emoji: "🧀", reason: "Risk of listeria" },
  { name: "Caffeine (excess)", emoji: "☕", reason: "Limit to 200mg/day" },
  { name: "Processed Meats", emoji: "🌭", reason: "High sodium & preservatives" },
];

const EXERCISES = [
  { name: "Prenatal Walking", emoji: "🚶‍♀️", duration: "20-30 min", trimester: [1,2,3], description: "Gentle daily walking improves circulation and maintains healthy weight.", benefit: "Cardiovascular health" },
  { name: "Prenatal Yoga", emoji: "🧘‍♀️", duration: "20-40 min", trimester: [1,2,3], description: "Gentle stretches and breathing techniques for flexibility and calm.", benefit: "Flexibility & stress relief" },
  { name: "Swimming", emoji: "🏊‍♀️", duration: "20-30 min", trimester: [1,2,3], description: "Low-impact exercise that relieves joint pressure.", benefit: "Full body workout" },
  { name: "Kegel Exercises", emoji: "💪", duration: "5-10 min", trimester: [1,2,3], description: "Strengthen pelvic floor muscles for delivery and recovery.", benefit: "Pelvic strength" },
  { name: "Prenatal Pilates", emoji: "🤸‍♀️", duration: "20-30 min", trimester: [1,2], description: "Core strengthening exercises adapted for pregnancy.", benefit: "Core & posture" },
  { name: "Deep Breathing", emoji: "🌬️", duration: "5-10 min", trimester: [1,2,3], description: "4-7-8 breathing technique for relaxation and labor prep.", benefit: "Stress reduction" },
  { name: "Cat-Cow Stretch", emoji: "🐱", duration: "5-10 min", trimester: [2,3], description: "Relieves back pain and improves spinal flexibility.", benefit: "Back pain relief" },
  { name: "Birthing Ball", emoji: "⚽", duration: "15-20 min", trimester: [2,3], description: "Gentle bouncing helps baby into optimal position.", benefit: "Labor preparation" },
];

const ARTICLES = [
  { title: "Managing Morning Sickness Naturally", category: "First Trimester", emoji: "🌿", read: "5 min", content: "Morning sickness affects up to 80% of pregnant women. Try ginger tea, small frequent meals, vitamin B6 supplements, and cold foods which often have less smell. Stay hydrated and rest when needed. If vomiting is severe, consult your doctor about hyperemesis gravidarum treatment." },
  { title: "Understanding Your Prenatal Tests", category: "Health", emoji: "🩺", read: "8 min", content: "Key prenatal tests include the NT scan (weeks 11-14), anatomy scan (week 20), glucose tolerance test (weeks 24-28), and GBS test (weeks 35-37). Regular blood tests check iron levels, blood type, and immunity. These tests help ensure both you and baby are healthy." },
  { title: "Preparing for Labor & Delivery", category: "Delivery", emoji: "💗", read: "10 min", content: "Prepare by taking childbirth classes, creating a birth plan, touring your hospital, and packing your bag at 36 weeks. Learn the signs of labor: regular contractions, water breaking, bloody show. Trust your body and your medical team — you are stronger than you know, Vinu!" },
  { title: "Breastfeeding: Getting Started", category: "Baby Care", emoji: "🤱", read: "7 min", content: "Breastfeeding provides optimal nutrition and immunity for your baby. Latch is key — baby's mouth should cover the areola, not just the nipple. Feed on demand, typically every 2-3 hours. Seek a lactation consultant early if you face challenges. Formula is also a valid choice." },
  { title: "Mental Wellness During Pregnancy", category: "Wellness", emoji: "🧠", read: "6 min", content: "Pregnancy hormones can cause anxiety and mood changes. Practice mindfulness, maintain social connections, and discuss your feelings with your partner and doctor. Prenatal depression is common and treatable. You deserve support — don't hesitate to ask for help." },
  { title: "Nutrition Guide: Eating for Two", category: "Nutrition", emoji: "🥗", read: "8 min", content: "You only need about 300 extra calories daily in the second trimester and 500 in the third. Focus on quality over quantity. Essential nutrients include folate (leafy greens), iron (red meat, lentils), calcium (dairy, tofu), and omega-3s (fish, walnuts, flaxseeds)." },
];

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function VinuMomCare() {
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Pregnancy Data
  const [dueDate, setDueDate] = useState(() => {
    const saved = localStorage.getItem("vinu_dueDate");
    if (saved) return saved;
    const d = new Date(); d.setDate(d.getDate() + 140); // ~20 weeks from today as default
    return d.toISOString().split("T")[0];
  });
  const [lmpDate, setLmpDate] = useState(() => localStorage.getItem("vinu_lmpDate") || "");

  // Medicine Reminders
  const [medicines, setMedicines] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vinu_medicines") || "[]"); } catch { return []; }
  });
  const [newMed, setNewMed] = useState({ name: "", dosage: "", time: "08:00", food: "after", notes: "" });
  const [takenMeds, setTakenMeds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vinu_takenMeds") || "{}"); } catch { return {}; }
  });

  // Water Tracker
  const [waterGoal] = useState(2500);
  const [waterLog, setWaterLog] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("vinu_water") || "{}");
      const today = new Date().toDateString();
      return saved[today] || 0;
    } catch { return 0; }
  });

  // Health Tracker
  const [healthLogs, setHealthLogs] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vinu_health") || "[]"); } catch { return []; }
  });
  const [newHealth, setNewHealth] = useState({ weight: "", bp: "", sugar: "", sleep: "", mood: "happy" });

  // Kick Counter
  const [kicks, setKicks] = useState(0);
  const [kickSession, setKickSession] = useState(false);
  const [kickHistory, setKickHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vinu_kicks") || "[]"); } catch { return []; }
  });
  const kickStart = useRef(null);

  // Appointments
  const [appointments, setAppointments] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vinu_appointments") || "[]"); } catch { return []; }
  });
  const [newAppt, setNewAppt] = useState({ title: "", date: "", time: "", doctor: "", notes: "" });

  // Diet filter
  const [dietFilter, setDietFilter] = useState("all");

  // Emergency contacts
  const [contacts, setContacts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vinu_contacts") || JSON.stringify([
      { name: "Husband", phone: "", relation: "Partner" },
      { name: "Doctor", phone: "", relation: "OB/GYN" },
      { name: "Mom", phone: "", relation: "Family" },
    ])); } catch { return []; }
  });

  // Notification
  const [toast, setToast] = useState(null);
  const showToast = useCallback((msg, type = "info") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  // ── Calculated Values ──────────────────────────────────────────────────────
  const today = new Date();
  const due = new Date(dueDate);
  const daysRemaining = Math.max(0, Math.ceil((due - today) / (1000 * 60 * 60 * 24)));
  const totalDays = 280;
  const daysPregnant = totalDays - daysRemaining;
  const currentWeek = Math.max(1, Math.min(40, Math.floor(daysPregnant / 7)));
  const progressPct = Math.min(100, Math.round((daysPregnant / totalDays) * 100));
  const trimester = currentWeek <= 13 ? 1 : currentWeek <= 26 ? 2 : 3;
  const weekInfo = getWeekData(currentWeek);
  const dailyTip = DAILY_TIPS[today.getDay() % DAILY_TIPS.length];
  const todayKey = today.toDateString();
  const waterPct = Math.min(100, Math.round((waterLog / waterGoal) * 100));

  // ── Persist to localStorage ────────────────────────────────────────────────
  useEffect(() => { localStorage.setItem("vinu_dueDate", dueDate); }, [dueDate]);
  useEffect(() => { localStorage.setItem("vinu_medicines", JSON.stringify(medicines)); }, [medicines]);
  useEffect(() => { localStorage.setItem("vinu_takenMeds", JSON.stringify(takenMeds)); }, [takenMeds]);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("vinu_water") || "{}");
    saved[todayKey] = waterLog;
    localStorage.setItem("vinu_water", JSON.stringify(saved));
  }, [waterLog, todayKey]);
  useEffect(() => { localStorage.setItem("vinu_health", JSON.stringify(healthLogs)); }, [healthLogs]);
  useEffect(() => { localStorage.setItem("vinu_kicks", JSON.stringify(kickHistory)); }, [kickHistory]);
  useEffect(() => { localStorage.setItem("vinu_appointments", JSON.stringify(appointments)); }, [appointments]);
  useEffect(() => { localStorage.setItem("vinu_contacts", JSON.stringify(contacts)); }, [contacts]);

  // ── Medicine reminder interval ─────────────────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
      medicines.forEach(med => {
        const key = `${todayKey}_${med.id}`;
        if (med.time === hhmm && !takenMeds[key]) {
          showToast(`💊 Hi Vinu ❤️ Time to take your ${med.name}!`, "medicine");
        }
      });
    }, 30000);
    return () => clearInterval(interval);
  }, [medicines, takenMeds, showToast, todayKey]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const addMedicine = () => {
    if (!newMed.name) return;
    setMedicines(prev => [...prev, { ...newMed, id: Date.now().toString() }]);
    setNewMed({ name: "", dosage: "", time: "08:00", food: "after", notes: "" });
    showToast(`💊 ${newMed.name} reminder added!`, "success");
  };
  const toggleMedTaken = (medId) => {
    const key = `${todayKey}_${medId}`;
    setTakenMeds(prev => ({ ...prev, [key]: !prev[key] }));
  };
  const addWater = (ml) => {
    setWaterLog(prev => Math.min(prev + ml, waterGoal + 500));
    if (waterLog + ml >= waterGoal) showToast("🎉 Daily water goal reached! Great job, Vinu!", "success");
  };
  const logHealth = () => {
    if (!newHealth.weight && !newHealth.bp) return;
    setHealthLogs(prev => [{ ...newHealth, date: today.toLocaleDateString() }, ...prev].slice(0, 30));
    setNewHealth({ weight: "", bp: "", sugar: "", sleep: "", mood: "happy" });
    showToast("✅ Health data saved!", "success");
  };
  const addKick = () => {
    if (!kickSession) return;
    setKicks(prev => prev + 1);
  };
  const startKickSession = () => { setKickSession(true); setKicks(0); kickStart.current = new Date(); };
  const endKickSession = () => {
    setKickSession(false);
    const duration = kickStart.current ? Math.round((new Date() - kickStart.current) / 60000) : 0;
    setKickHistory(prev => [{ kicks, duration, date: today.toLocaleDateString(), time: today.toLocaleTimeString() }, ...prev].slice(0, 14));
    showToast(`👶 ${kicks} kicks recorded in ${duration} min!`, "success");
  };
  const addAppointment = () => {
    if (!newAppt.title || !newAppt.date) return;
    setAppointments(prev => [...prev, { ...newAppt, id: Date.now().toString() }].sort((a,b) => new Date(a.date) - new Date(b.date)));
    setNewAppt({ title: "", date: "", time: "", doctor: "", notes: "" });
    showToast("📅 Appointment added!", "success");
  };

  // ── Upcoming appointment ───────────────────────────────────────────────────
  const nextAppt = appointments.find(a => new Date(a.date) >= today);

  const nav = [
    { id: "dashboard", emoji: "🏠", label: "Dashboard" },
    { id: "tracker", emoji: "📅", label: "Pregnancy Tracker" },
    { id: "medicine", emoji: "💊", label: "Medicine Reminder" },
    { id: "water", emoji: "💧", label: "Water Tracker" },
    { id: "health", emoji: "🩺", label: "Health Tracker" },
    { id: "kicks", emoji: "👶", label: "Kick Counter" },
    { id: "diet", emoji: "🥗", label: "Diet & Nutrition" },
    { id: "exercise", emoji: "🧘", label: "Exercises" },
    { id: "appointments", emoji: "🗓️", label: "Appointments" },
    { id: "articles", emoji: "📚", label: "Articles" },
    { id: "emergency", emoji: "🚨", label: "Emergency" },
  ];

  const goto = (p) => { setPage(p); setSidebarOpen(false); window.scrollTo(0,0); };

  // ── Color helpers ──────────────────────────────────────────────────────────
  const trimColors = ["#FF8FAB","#A78BFA","#F97316"];
  const trimColor = trimColors[trimester-1];
  const moodEmojis = { happy: "😊", good: "🙂", okay: "😐", tired: "😴", anxious: "😰", sad: "😢" };

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "linear-gradient(135deg, #FFF0F5 0%, #FAF0FF 50%, #FFF5F0 100%)", minHeight: "100vh", color: "#3D1F2D" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow-x: hidden; }
        .app-font { font-family: 'Lato', sans-serif; }
        .display-font { font-family: 'Playfair Display', serif; }
        .card { background: rgba(255,255,255,0.85); border-radius: 20px; box-shadow: 0 4px 20px rgba(255,182,193,0.2); backdrop-filter: blur(10px); border: 1px solid rgba(255,182,193,0.25); padding: 20px; margin-bottom: 16px; transition: transform 0.2s, box-shadow 0.2s; }
        .card:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(255,182,193,0.3); }
        .btn-primary { background: linear-gradient(135deg, #FF8FAB, #C084FC); color: white; border: none; border-radius: 14px; padding: 12px 24px; font-size: 15px; font-family: 'Lato', sans-serif; font-weight: 700; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 15px rgba(255,143,171,0.4); }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(255,143,171,0.5); }
        .btn-secondary { background: rgba(255,143,171,0.1); color: #C84B75; border: 2px solid rgba(255,143,171,0.4); border-radius: 12px; padding: 10px 18px; font-size: 14px; font-family: 'Lato', sans-serif; font-weight: 600; cursor: pointer; transition: all 0.2s; }
        .btn-secondary:hover { background: rgba(255,143,171,0.2); }
        .input-field { background: rgba(255,255,255,0.9); border: 2px solid rgba(255,182,193,0.3); border-radius: 12px; padding: 11px 14px; font-size: 14px; font-family: 'Lato', sans-serif; color: #3D1F2D; width: 100%; transition: border-color 0.2s; outline: none; }
        .input-field:focus { border-color: #FF8FAB; box-shadow: 0 0 0 3px rgba(255,143,171,0.15); }
        .nav-item { display: flex; align-items: center; gap: 12px; padding: 12px 18px; border-radius: 14px; cursor: pointer; font-family: 'Lato', sans-serif; font-size: 14px; font-weight: 600; color: #7C4F6B; transition: all 0.2s; margin-bottom: 4px; }
        .nav-item:hover { background: rgba(255,143,171,0.15); color: #C84B75; transform: translateX(4px); }
        .nav-item.active { background: linear-gradient(135deg, rgba(255,143,171,0.25), rgba(192,132,252,0.2)); color: #C84B75; }
        .progress-bar { background: rgba(255,182,193,0.2); border-radius: 999px; overflow: hidden; }
        .progress-fill { height: 100%; border-radius: 999px; transition: width 0.8s ease; }
        .badge { display: inline-flex; align-items: center; gap: 5px; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; font-family: 'Lato', sans-serif; }
        .label { font-family: 'Lato', sans-serif; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #B07A9B; margin-bottom: 6px; }
        .select-field { background: rgba(255,255,255,0.9); border: 2px solid rgba(255,182,193,0.3); border-radius: 12px; padding: 11px 14px; font-size: 14px; font-family: 'Lato', sans-serif; color: #3D1F2D; appearance: none; cursor: pointer; outline: none; }
        .select-field:focus { border-color: #FF8FAB; }
        .section-title { font-family: 'Playfair Display', serif; font-size: 22px; color: #3D1F2D; margin-bottom: 16px; display: flex; align-items: center; gap: 10px; }
        .pill { padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; font-family: 'Lato', sans-serif; cursor: pointer; transition: all 0.2s; border: none; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        @media (max-width: 640px) { .grid-3 { grid-template-columns: 1fr 1fr; } .grid-2 { grid-template-columns: 1fr; } }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: rgba(255,143,171,0.4); border-radius: 3px; }
        .animate-in { animation: fadeSlideUp 0.4s ease forwards; }
        @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes heartbeat { 0%,100% { transform: scale(1); } 14% { transform: scale(1.3); } 28% { transform: scale(1); } 42% { transform: scale(1.2); } }
        .heartbeat { animation: heartbeat 1.5s ease-in-out infinite; display: inline-block; }
        .kick-btn { width: 120px; height: 120px; border-radius: 50%; background: linear-gradient(135deg, #FF8FAB, #C084FC); border: none; font-size: 40px; cursor: pointer; box-shadow: 0 8px 30px rgba(255,143,171,0.5); transition: all 0.15s; display: flex; align-items: center; justify-content: center; }
        .kick-btn:active { transform: scale(0.92); box-shadow: 0 4px 15px rgba(255,143,171,0.4); }
        .water-drop { cursor: pointer; transition: transform 0.2s; display: inline-block; font-size: 28px; }
        .water-drop:hover { transform: scale(1.2); }
        .sidebar-overlay { position: fixed; inset: 0; background: rgba(61,31,45,0.5); z-index: 40; backdrop-filter: blur(4px); }
        .sidebar { position: fixed; left: 0; top: 0; bottom: 0; width: 280px; background: rgba(255,240,245,0.97); backdrop-filter: blur(20px); z-index: 50; overflow-y: auto; border-right: 1px solid rgba(255,182,193,0.3); box-shadow: 4px 0 30px rgba(255,143,171,0.2); transition: transform 0.3s ease; }
        .desktop-sidebar { position: fixed; left: 0; top: 0; bottom: 0; width: 260px; background: rgba(255,240,245,0.95); backdrop-filter: blur(20px); z-index: 30; overflow-y: auto; border-right: 1px solid rgba(255,182,193,0.3); }
        .main-content { transition: margin-left 0.3s; }
        @media (min-width: 1024px) { .main-content { margin-left: 260px; } .mobile-header { display: none !important; } .desktop-sidebar { display: block !important; } }
        @media (max-width: 1023px) { .desktop-sidebar { display: none !important; } }
        .emergency-btn { border: none; border-radius: 16px; padding: 20px; font-size: 16px; font-weight: 700; font-family: 'Lato', sans-serif; cursor: pointer; text-align: center; transition: all 0.2s; width: 100%; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
        .article-card { cursor: pointer; transition: all 0.2s; }
        .article-card:hover { transform: translateY(-3px); }
        .toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); z-index: 100; padding: 14px 24px; border-radius: 16px; font-family: 'Lato', sans-serif; font-size: 14px; font-weight: 600; max-width: 340px; width: 90%; text-align: center; box-shadow: 0 8px 30px rgba(0,0,0,0.15); animation: fadeSlideUp 0.3s ease; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 10px 12px; text-align: left; font-family: 'Lato', sans-serif; font-size: 13px; }
        th { font-weight: 700; color: #B07A9B; border-bottom: 2px solid rgba(255,182,193,0.3); text-transform: uppercase; letter-spacing: 0.5px; }
        td { border-bottom: 1px solid rgba(255,182,193,0.15); color: #3D1F2D; }
        tr:last-child td { border-bottom: none; }
        .week-dot { width: 10px; height: 10px; border-radius: 50%; }
      `}</style>

      {/* Toast */}
      {toast && (
        <div className="toast" style={{
          background: toast.type === "success" ? "linear-gradient(135deg,#86EFAC,#4ADE80)" :
                      toast.type === "medicine" ? "linear-gradient(135deg,#C084FC,#A78BFA)" :
                      "linear-gradient(135deg,#FF8FAB,#FB7185)",
          color: "white"
        }}>
          {toast.msg}
        </div>
      )}

      {/* Mobile Header */}
      <div className="mobile-header" style={{ position: "fixed", top: 0, left: 0, right: 0, height: 64, background: "rgba(255,240,245,0.95)", backdropFilter: "blur(20px)", zIndex: 30, display: "flex", alignItems: "center", padding: "0 16px", borderBottom: "1px solid rgba(255,182,193,0.3)", gap: 12, boxShadow: "0 2px 12px rgba(255,143,171,0.15)" }}>
        <button onClick={() => setSidebarOpen(true)} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", padding: 6 }}>☰</button>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 24 }}>🌸</span>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: "#C84B75", lineHeight: 1 }}>Vinu MomCare</div>
            <div style={{ fontFamily: "Lato, sans-serif", fontSize: 11, color: "#B07A9B" }}>Week {currentWeek} • Trimester {trimester}</div>
          </div>
        </div>
        <div style={{ fontSize: 22 }}><span className="heartbeat">❤️</span></div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      {(sidebarOpen || true) && (
        <div className={sidebarOpen ? "sidebar" : "desktop-sidebar"} style={{ transform: sidebarOpen ? "none" : undefined }}>
          <div style={{ padding: "24px 20px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <div style={{ fontSize: 36 }}>🌸</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "#C84B75" }}>Vinu MomCare</div>
                <div style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "#B07A9B" }}>Welcome Vinu ❤️</div>
              </div>
            </div>
            {/* Trimester badge */}
            <div style={{ background: `${trimColor}20`, border: `1.5px solid ${trimColor}60`, borderRadius: 12, padding: "10px 14px", marginBottom: 20 }}>
              <div style={{ fontFamily: "Lato, sans-serif", fontSize: 11, fontWeight: 700, color: trimColor, textTransform: "uppercase", letterSpacing: "0.8px" }}>Currently</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#3D1F2D", marginTop: 2 }}>Week {currentWeek} • T{trimester} {weekInfo.sizeEmoji}</div>
              <div style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "#7C4F6B", marginTop: 4 }}>{daysRemaining} days to meet baby 🌟</div>
            </div>
            {nav.map(n => (
              <div key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`} onClick={() => goto(n.id)}>
                <span style={{ fontSize: 18 }}>{n.emoji}</span>
                <span>{n.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="main-content" style={{ paddingTop: 80, paddingBottom: 40 }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 16px" }}>

          {/* ── DASHBOARD ──────────────────────────────────────────── */}
          {page === "dashboard" && (
            <div className="animate-in">
              {/* Hero */}
              <div className="card" style={{ background: "linear-gradient(135deg, #FF8FAB20, #C084FC20, #FB923C15)", border: "1.5px solid rgba(255,143,171,0.3)", marginTop: 8 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: "#3D1F2D", lineHeight: 1.2 }}>Good morning, Vinu <span className="heartbeat">❤️</span></div>
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#7C4F6B", marginTop: 6 }}>Your baby is the size of a <strong>{weekInfo.size}</strong> today {weekInfo.sizeEmoji}</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 64 }}>{weekInfo.sizeEmoji}</div>
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 11, color: "#B07A9B", marginTop: 4 }}>{weekInfo.cm} cm</div>
                  </div>
                </div>
                {/* Progress */}
                <div style={{ marginTop: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontFamily: "Lato, sans-serif", fontSize: 13, fontWeight: 700, color: "#7C4F6B" }}>Pregnancy Progress</span>
                    <span style={{ fontFamily: "Lato, sans-serif", fontSize: 13, fontWeight: 700, color: "#C84B75" }}>Week {currentWeek} of 40 ({progressPct}%)</span>
                  </div>
                  <div className="progress-bar" style={{ height: 14 }}>
                    <div className="progress-fill" style={{ width: `${progressPct}%`, background: "linear-gradient(90deg, #FF8FAB, #C084FC)" }} />
                  </div>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid-3" style={{ marginBottom: 16 }}>
                {[
                  { label: "Days Remaining", value: daysRemaining, emoji: "📆", color: "#FF8FAB" },
                  { label: "Current Week", value: currentWeek, emoji: "🗓️", color: "#C084FC" },
                  { label: "Trimester", value: trimester, emoji: "🌸", color: "#FB923C" },
                ].map(s => (
                  <div key={s.label} className="card" style={{ textAlign: "center", padding: "16px 12px" }}>
                    <div style={{ fontSize: 28 }}>{s.emoji}</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</div>
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 11, color: "#7C4F6B", marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Daily Tip */}
              <div className="card" style={{ background: "linear-gradient(135deg, #FFF0F5, #FAF0FF)", borderLeft: "4px solid #C084FC" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: "#7C4F6B", marginBottom: 8 }}>💡 Today's Tip for Vinu</div>
                <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#3D1F2D", lineHeight: 1.6 }}>{dailyTip}</div>
              </div>

              {/* Medicine & Water side by side */}
              <div className="grid-2">
                {/* Medicine today */}
                <div className="card" onClick={() => goto("medicine")} style={{ cursor: "pointer" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, marginBottom: 12, color: "#3D1F2D" }}>💊 Medicines Today</div>
                  {medicines.length === 0 ? (
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#B07A9B" }}>No medicines added yet. Tap to add →</div>
                  ) : medicines.slice(0,3).map(m => {
                    const taken = takenMeds[`${todayKey}_${m.id}`];
                    return (
                      <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: taken ? "#4ADE80" : "#FF8FAB", flexShrink: 0 }} />
                        <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, flex: 1, color: taken ? "#B07A9B" : "#3D1F2D", textDecoration: taken ? "line-through" : "none" }}>{m.name}</div>
                        <div style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "#B07A9B" }}>{m.time}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Water */}
                <div className="card" onClick={() => goto("water")} style={{ cursor: "pointer" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, marginBottom: 12, color: "#3D1F2D" }}>💧 Water Today</div>
                  <div style={{ textAlign: "center", marginBottom: 8 }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: "#60A5FA" }}>{waterLog}<span style={{ fontSize: 14, fontWeight: 400 }}>ml</span></div>
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "#B07A9B" }}>Goal: {waterGoal}ml</div>
                  </div>
                  <div className="progress-bar" style={{ height: 8 }}>
                    <div className="progress-fill" style={{ width: `${waterPct}%`, background: "linear-gradient(90deg, #93C5FD, #60A5FA)" }} />
                  </div>
                  <div style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "#60A5FA", textAlign: "right", marginTop: 4 }}>{waterPct}%</div>
                </div>
              </div>

              {/* Next Appointment */}
              {nextAppt ? (
                <div className="card" style={{ borderLeft: "4px solid #FF8FAB", cursor: "pointer" }} onClick={() => goto("appointments")}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, marginBottom: 8, color: "#3D1F2D" }}>🗓️ Next Appointment</div>
                  <div style={{ fontFamily: "Lato, sans-serif", fontSize: 15, fontWeight: 700, color: "#C84B75" }}>{nextAppt.title}</div>
                  <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#7C4F6B", marginTop: 4 }}>{new Date(nextAppt.date).toLocaleDateString("en-IN", { weekday:"long", year:"numeric", month:"long", day:"numeric" })} {nextAppt.time && `at ${nextAppt.time}`}</div>
                  {nextAppt.doctor && <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#B07A9B" }}>Dr. {nextAppt.doctor}</div>}
                </div>
              ) : (
                <div className="card" style={{ cursor: "pointer", borderLeft: "4px solid rgba(255,182,193,0.5)" }} onClick={() => goto("appointments")}>
                  <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#B07A9B" }}>🗓️ No upcoming appointments. Tap to schedule →</div>
                </div>
              )}

              {/* Baby Info */}
              <div className="card" style={{ background: "linear-gradient(135deg, #FFF0F5, #F5F0FF)" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, marginBottom: 12, color: "#3D1F2D" }}>👶 Baby at Week {currentWeek}</div>
                <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#3D1F2D", lineHeight: 1.7, marginBottom: 12 }}>{weekInfo.description}</div>
                <div>
                  <div className="label">Common Symptoms This Week</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {weekInfo.symptoms.map(s => (
                      <span key={s} style={{ background: "rgba(255,143,171,0.1)", border: "1px solid rgba(255,143,171,0.3)", borderRadius: 8, padding: "4px 10px", fontFamily: "Lato, sans-serif", fontSize: 12, color: "#C84B75" }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick actions */}
              <div className="card">
                <div className="section-title" style={{ fontSize: 18 }}>⚡ Quick Actions</div>
                <div className="grid-3">
                  {[
                    { label: "Log Kicks", emoji: "👶", page: "kicks" },
                    { label: "Log Health", emoji: "🩺", page: "health" },
                    { label: "Add Medicine", emoji: "💊", page: "medicine" },
                    { label: "Log Water", emoji: "💧", page: "water" },
                    { label: "View Exercises", emoji: "🧘", page: "exercise" },
                    { label: "Emergency", emoji: "🚨", page: "emergency" },
                  ].map(a => (
                    <button key={a.page} onClick={() => goto(a.page)} className="btn-secondary" style={{ flexDirection: "column", display: "flex", alignItems: "center", gap: 4, padding: "12px 8px" }}>
                      <span style={{ fontSize: 20 }}>{a.emoji}</span>
                      <span style={{ fontSize: 11 }}>{a.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── PREGNANCY TRACKER ───────────────────────────────────── */}
          {page === "tracker" && (
            <div className="animate-in">
              <div className="section-title">📅 Pregnancy Week Tracker</div>

              <div className="card">
                <div className="label">Set Your Due Date</div>
                <div className="grid-2" style={{ gap: 12, marginBottom: 0 }}>
                  <div>
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "#B07A9B", marginBottom: 6 }}>Due Date (EDD)</div>
                    <input type="date" className="input-field" value={dueDate} onChange={e => setDueDate(e.target.value)} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "#B07A9B", marginBottom: 6 }}>Or LMP Date</div>
                    <input type="date" className="input-field" value={lmpDate} onChange={e => {
                      setLmpDate(e.target.value);
                      if (e.target.value) {
                        const d = new Date(e.target.value);
                        d.setDate(d.getDate() + 280);
                        setDueDate(d.toISOString().split("T")[0]);
                      }
                    }} />
                  </div>
                </div>
              </div>

              {/* Current week highlight */}
              <div className="card" style={{ background: `linear-gradient(135deg, ${trimColor}15, ${trimColor}05)`, border: `2px solid ${trimColor}40` }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 12, fontWeight: 700, color: trimColor, textTransform: "uppercase", letterSpacing: "0.8px" }}>You Are Here</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, color: "#3D1F2D", lineHeight: 1 }}>Week {currentWeek}</div>
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#7C4F6B", marginTop: 4 }}>Trimester {trimester} • {daysRemaining} days to go</div>
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#7C4F6B", marginTop: 2 }}>Baby: {weekInfo.size} {weekInfo.sizeEmoji} ({weekInfo.cm} cm)</div>
                  </div>
                  <div style={{ fontSize: 72 }}>{weekInfo.sizeEmoji}</div>
                </div>
                <div style={{ marginTop: 16 }}>
                  <div className="progress-bar" style={{ height: 12 }}>
                    <div className="progress-fill" style={{ width: `${progressPct}%`, background: `linear-gradient(90deg, ${trimColor}, ${trimColor}aa)` }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontFamily: "Lato, sans-serif", fontSize: 12, color: "#B07A9B" }}>
                    <span>Week 1</span><span>Week 13</span><span>Week 26</span><span>Week 40</span>
                  </div>
                </div>
              </div>

              <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#3D1F2D", lineHeight: 1.7, marginBottom: 16, padding: "0 4px" }}>{weekInfo.description}</div>

              {/* Week-by-week timeline */}
              <div className="card">
                <div className="section-title" style={{ fontSize: 18 }}>📋 Weekly Journey</div>
                <div style={{ maxHeight: 400, overflowY: "auto" }}>
                  {Object.entries(WEEK_DATA).map(([w, d]) => {
                    const wNum = Number(w);
                    const isPast = wNum < currentWeek;
                    const isCurrent = wNum === Number(Object.keys(WEEK_DATA).map(Number).sort((a,b)=>a-b).find((k,i,arr) => {
                      const next = arr[i+1]; return k <= currentWeek && (!next || next > currentWeek);
                    }));
                    return (
                      <div key={w} style={{ display: "flex", gap: 14, marginBottom: 16, opacity: isPast ? 0.6 : 1 }}>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
                          <div style={{ width: 28, height: 28, borderRadius: "50%", background: isCurrent ? "linear-gradient(135deg,#FF8FAB,#C084FC)" : isPast ? "#C084FC40" : "rgba(255,182,193,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, fontFamily: "Lato, sans-serif", color: isCurrent ? "white" : "#7C4F6B", flexShrink: 0, border: isCurrent ? "none" : "2px solid rgba(255,182,193,0.3)", boxShadow: isCurrent ? "0 4px 12px rgba(255,143,171,0.4)" : "none" }}>{w}</div>
                          <div style={{ width: 2, background: "rgba(255,182,193,0.3)", flex: 1, marginTop: 4, minHeight: 20 }} />
                        </div>
                        <div style={{ flex: 1, paddingBottom: 8 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                            <span style={{ fontSize: 20 }}>{d.sizeEmoji}</span>
                            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 600, color: isCurrent ? "#C84B75" : "#3D1F2D" }}>{d.size}</span>
                            {isCurrent && <span style={{ background: "linear-gradient(135deg,#FF8FAB,#C084FC)", color: "white", borderRadius: 6, padding: "2px 8px", fontSize: 11, fontFamily: "Lato, sans-serif", fontWeight: 700 }}>You are here</span>}
                          </div>
                          <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#7C4F6B", lineHeight: 1.5 }}>{d.description}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ── MEDICINE REMINDER ───────────────────────────────────── */}
          {page === "medicine" && (
            <div className="animate-in">
              <div className="section-title">💊 Medicine Reminder</div>

              {/* Add Medicine Form */}
              <div className="card">
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 14, color: "#3D1F2D" }}>➕ Add New Medicine</div>
                <div className="grid-2" style={{ marginBottom: 10 }}>
                  <div>
                    <div className="label">Medicine Name</div>
                    <input className="input-field" placeholder="e.g. Iron Tablet" value={newMed.name} onChange={e => setNewMed(p => ({...p, name: e.target.value}))} />
                  </div>
                  <div>
                    <div className="label">Dosage</div>
                    <input className="input-field" placeholder="e.g. 1 tablet" value={newMed.dosage} onChange={e => setNewMed(p => ({...p, dosage: e.target.value}))} />
                  </div>
                </div>
                <div className="grid-2" style={{ marginBottom: 10 }}>
                  <div>
                    <div className="label">Reminder Time</div>
                    <input type="time" className="input-field" value={newMed.time} onChange={e => setNewMed(p => ({...p, time: e.target.value}))} />
                  </div>
                  <div>
                    <div className="label">Before / After Food</div>
                    <select className="select-field" style={{ width: "100%" }} value={newMed.food} onChange={e => setNewMed(p => ({...p, food: e.target.value}))}>
                      <option value="before">Before Food</option>
                      <option value="after">After Food</option>
                      <option value="with">With Food</option>
                    </select>
                  </div>
                </div>
                <input className="input-field" placeholder="Notes (optional)" value={newMed.notes} onChange={e => setNewMed(p => ({...p, notes: e.target.value}))} style={{ marginBottom: 14 }} />
                <button className="btn-primary" onClick={addMedicine} style={{ width: "100%" }}>💊 Add Medicine Reminder</button>
              </div>

              {/* Today's Medicines */}
              <div className="card">
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 14, color: "#3D1F2D" }}>📋 Today's Schedule</div>
                {medicines.length === 0 ? (
                  <div style={{ textAlign: "center", padding: 30, fontFamily: "Lato, sans-serif", fontSize: 14, color: "#B07A9B" }}>
                    <div style={{ fontSize: 40, marginBottom: 10 }}>💊</div>
                    <div>No medicines added yet.</div>
                    <div>Add your first medicine reminder above!</div>
                  </div>
                ) : (
                  <table>
                    <thead><tr><th>Medicine</th><th>Time</th><th>Food</th><th>Status</th></tr></thead>
                    <tbody>
                      {medicines.map(m => {
                        const key = `${todayKey}_${m.id}`;
                        const taken = takenMeds[key];
                        return (
                          <tr key={m.id}>
                            <td>
                              <div style={{ fontWeight: 700 }}>{m.name}</div>
                              {m.dosage && <div style={{ fontSize: 12, color: "#B07A9B" }}>{m.dosage}</div>}
                              {m.notes && <div style={{ fontSize: 12, color: "#B07A9B", fontStyle: "italic" }}>{m.notes}</div>}
                            </td>
                            <td>{m.time}</td>
                            <td><span style={{ fontSize: 12 }}>{m.food === "before" ? "🍽️ Before" : m.food === "after" ? "🍽️ After" : "🍽️ With"}</span></td>
                            <td>
                              <button onClick={() => toggleMedTaken(m.id)} className="pill" style={{ background: taken ? "#4ADE8020" : "#FF8FAB20", color: taken ? "#16A34A" : "#C84B75", border: `1px solid ${taken ? "#4ADE8040" : "#FF8FAB40"}` }}>
                                {taken ? "✅ Done" : "○ Take"}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Adherence */}
              {medicines.length > 0 && (
                <div className="card">
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 12, color: "#3D1F2D" }}>📊 Today's Adherence</div>
                  {(() => {
                    const total = medicines.length;
                    const done = medicines.filter(m => takenMeds[`${todayKey}_${m.id}`]).length;
                    const pct = Math.round((done/total)*100);
                    return (
                      <>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                          <span style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#7C4F6B" }}>{done} of {total} taken</span>
                          <span style={{ fontFamily: "Lato, sans-serif", fontSize: 14, fontWeight: 700, color: "#C84B75" }}>{pct}%</span>
                        </div>
                        <div className="progress-bar" style={{ height: 12 }}>
                          <div className="progress-fill" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#4ADE80,#22C55E)" }} />
                        </div>
                        {pct === 100 && <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#16A34A", marginTop: 10, textAlign: "center" }}>🎉 Amazing! All medicines taken today, Vinu!</div>}
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          )}

          {/* ── WATER TRACKER ───────────────────────────────────────── */}
          {page === "water" && (
            <div className="animate-in">
              <div className="section-title">💧 Water Intake Tracker</div>

              {/* Circle */}
              <div className="card" style={{ textAlign: "center" }}>
                <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <svg width="180" height="180" viewBox="0 0 180 180">
                    <circle cx="90" cy="90" r="80" fill="none" stroke="rgba(147,197,253,0.2)" strokeWidth="14" />
                    <circle cx="90" cy="90" r="80" fill="none" stroke="url(#waterGrad)" strokeWidth="14"
                      strokeDasharray={`${2 * Math.PI * 80}`}
                      strokeDashoffset={`${2 * Math.PI * 80 * (1 - waterPct/100)}`}
                      strokeLinecap="round" style={{ transformOrigin: "center", transform: "rotate(-90deg)", transition: "stroke-dashoffset 0.8s ease" }} />
                    <defs><linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#93C5FD"/><stop offset="100%" stopColor="#3B82F6"/></linearGradient></defs>
                  </svg>
                  <div style={{ position: "absolute", textAlign: "center" }}>
                    <div style={{ fontSize: 32 }}>💧</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: "#3B82F6" }}>{waterLog}ml</div>
                    <div style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "#60A5FA" }}>of {waterGoal}ml</div>
                  </div>
                </div>
                <div style={{ fontFamily: "Lato, sans-serif", fontSize: 16, color: "#7C4F6B", marginBottom: 20 }}>
                  {waterPct < 50 ? "Stay hydrated, Vinu! 💕" : waterPct < 100 ? "Great progress! Keep drinking! 🌊" : "🎉 Daily goal reached! Amazing, Vinu!"}
                </div>

                {/* Quick add buttons */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 10 }}>
                  {[150, 250, 300, 500].map(ml => (
                    <button key={ml} onClick={() => addWater(ml)} className="btn-secondary" style={{ minWidth: 80 }}>
                      <span style={{ fontSize: 16 }}>💧</span> +{ml}ml
                    </button>
                  ))}
                </div>
                <button onClick={() => { setWaterLog(0); showToast("Water log reset for today", "info"); }} style={{ background: "none", border: "none", color: "#B07A9B", fontFamily: "Lato, sans-serif", fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>Reset today's log</button>
              </div>

              <div className="card">
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 12, color: "#3D1F2D" }}>💡 Hydration Tips</div>
                {["Drink a glass of water first thing in the morning","Keep a water bottle nearby at all times","Herbal teas and coconut water count too!","Eat water-rich fruits like watermelon and cucumber","Set hourly reminders to sip water"].map(t => (
                  <div key={t} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                    <span style={{ color: "#60A5FA", flexShrink: 0 }}>💧</span>
                    <span style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#3D1F2D" }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── HEALTH TRACKER ──────────────────────────────────────── */}
          {page === "health" && (
            <div className="animate-in">
              <div className="section-title">🩺 Health Tracker</div>

              <div className="card">
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 14, color: "#3D1F2D" }}>📝 Log Today's Health</div>
                <div className="grid-2" style={{ marginBottom: 10 }}>
                  <div><div className="label">Weight (kg)</div><input className="input-field" type="number" placeholder="e.g. 65.5" value={newHealth.weight} onChange={e => setNewHealth(p => ({...p, weight: e.target.value}))} /></div>
                  <div><div className="label">Blood Pressure</div><input className="input-field" placeholder="e.g. 120/80" value={newHealth.bp} onChange={e => setNewHealth(p => ({...p, bp: e.target.value}))} /></div>
                </div>
                <div className="grid-2" style={{ marginBottom: 10 }}>
                  <div><div className="label">Blood Sugar (mg/dL)</div><input className="input-field" type="number" placeholder="e.g. 95" value={newHealth.sugar} onChange={e => setNewHealth(p => ({...p, sugar: e.target.value}))} /></div>
                  <div><div className="label">Sleep (hours)</div><input className="input-field" type="number" placeholder="e.g. 7.5" value={newHealth.sleep} onChange={e => setNewHealth(p => ({...p, sleep: e.target.value}))} /></div>
                </div>
                <div style={{ marginBottom: 14 }}>
                  <div className="label">Today's Mood</div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {Object.entries(moodEmojis).map(([mood, emoji]) => (
                      <button key={mood} onClick={() => setNewHealth(p => ({...p, mood}))} className="pill" style={{ fontSize: 22, background: newHealth.mood === mood ? "rgba(255,143,171,0.2)" : "transparent", border: `2px solid ${newHealth.mood === mood ? "#FF8FAB" : "transparent"}`, padding: "6px 10px" }}>
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
                <button className="btn-primary" onClick={logHealth} style={{ width: "100%" }}>📊 Save Health Log</button>
              </div>

              {/* Health History */}
              {healthLogs.length > 0 && (
                <div className="card">
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 14, color: "#3D1F2D" }}>📊 Recent Health Logs</div>
                  <div style={{ overflowX: "auto" }}>
                    <table>
                      <thead><tr><th>Date</th><th>Weight</th><th>BP</th><th>Sugar</th><th>Sleep</th><th>Mood</th></tr></thead>
                      <tbody>
                        {healthLogs.slice(0,7).map((log, i) => (
                          <tr key={i}>
                            <td>{log.date}</td>
                            <td>{log.weight ? `${log.weight} kg` : "-"}</td>
                            <td>{log.bp || "-"}</td>
                            <td>{log.sugar ? `${log.sugar}` : "-"}</td>
                            <td>{log.sleep ? `${log.sleep}h` : "-"}</td>
                            <td>{moodEmojis[log.mood] || "😊"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Weight chart (simple visual) */}
              {healthLogs.filter(h => h.weight).length >= 2 && (
                <div className="card">
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 14, color: "#3D1F2D" }}>📈 Weight Trend</div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 80 }}>
                    {healthLogs.filter(h=>h.weight).slice(0,10).reverse().map((log, i, arr) => {
                      const vals = arr.map(l => parseFloat(l.weight)).filter(Boolean);
                      const min = Math.min(...vals) - 1;
                      const max = Math.max(...vals) + 1;
                      const h = Math.max(8, Math.round(((parseFloat(log.weight) - min) / (max - min)) * 70));
                      return (
                        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                          <div style={{ height: h, background: "linear-gradient(180deg,#FF8FAB,#C084FC)", borderRadius: "4px 4px 0 0", width: "100%", transition: "height 0.5s" }} />
                          <div style={{ fontFamily: "Lato, sans-serif", fontSize: 9, color: "#B07A9B", textAlign: "center" }}>{log.weight}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Normal ranges reference */}
              <div className="card" style={{ background: "linear-gradient(135deg,#FFF0F5,#F5F0FF)" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 12, color: "#3D1F2D" }}>📋 Normal Ranges During Pregnancy</div>
                {[
                  { name: "Blood Pressure", normal: "Less than 140/90 mmHg", emoji: "❤️" },
                  { name: "Fasting Blood Sugar", normal: "70–95 mg/dL", emoji: "🍬" },
                  { name: "1hr Glucose Test", normal: "Less than 140 mg/dL", emoji: "🍬" },
                  { name: "Hemoglobin", normal: "11 g/dL or higher", emoji: "🩸" },
                  { name: "Sleep", normal: "7-9 hours recommended", emoji: "😴" },
                ].map(r => (
                  <div key={r.name} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 18, flexShrink: 0 }}>{r.emoji}</span>
                    <div>
                      <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, fontWeight: 700, color: "#3D1F2D" }}>{r.name}</div>
                      <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#7C4F6B" }}>{r.normal}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── KICK COUNTER ────────────────────────────────────────── */}
          {page === "kicks" && (
            <div className="animate-in">
              <div className="section-title">👶 Baby Kick Counter</div>
              <div className="card" style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#7C4F6B", marginBottom: 24, lineHeight: 1.6 }}>
                  Count your baby's kicks. Aim for 10 kicks in 2 hours. Start after a meal when baby is most active.
                </div>

                {/* Big counter */}
                <div style={{ marginBottom: 24 }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 80, fontWeight: 700, color: "#FF8FAB", lineHeight: 1 }}>{kicks}</div>
                  <div style={{ fontFamily: "Lato, sans-serif", fontSize: 16, color: "#7C4F6B", marginTop: 4 }}>kicks {kicks >= 10 ? "🎉" : ""}</div>
                </div>

                {/* Kick button */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
                  <button className="kick-btn" onClick={addKick} disabled={!kickSession} style={{ opacity: kickSession ? 1 : 0.5 }}>
                    👶
                  </button>
                </div>

                {kicks >= 10 && kickSession && (
                  <div style={{ background: "rgba(74,222,128,0.1)", border: "2px solid rgba(74,222,128,0.4)", borderRadius: 14, padding: 14, marginBottom: 20, fontFamily: "Lato, sans-serif", fontSize: 14, color: "#16A34A" }}>
                    🎉 10 kicks reached! Baby is active and healthy, Vinu!
                  </div>
                )}

                <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                  {!kickSession ? (
                    <button className="btn-primary" onClick={startKickSession}>▶️ Start Session</button>
                  ) : (
                    <>
                      <button className="btn-secondary" onClick={() => setKicks(0)}>🔄 Reset</button>
                      <button className="btn-primary" onClick={endKickSession}>⏹️ End & Save</button>
                    </>
                  )}
                </div>
              </div>

              {kickHistory.length > 0 && (
                <div className="card">
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 12, color: "#3D1F2D" }}>📅 Kick History</div>
                  <table>
                    <thead><tr><th>Date</th><th>Time</th><th>Kicks</th><th>Duration</th></tr></thead>
                    <tbody>
                      {kickHistory.map((k, i) => (
                        <tr key={i}>
                          <td>{k.date}</td>
                          <td>{k.time}</td>
                          <td><strong style={{ color: k.kicks >= 10 ? "#16A34A" : "#C84B75" }}>{k.kicks} 👶</strong></td>
                          <td>{k.duration} min</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ── DIET ────────────────────────────────────────────────── */}
          {page === "diet" && (
            <div className="animate-in">
              <div className="section-title">🥗 Diet & Nutrition</div>

              {/* Filter */}
              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                {[["all","All Foods"],["veg","🌿 Vegetarian"],["nonveg","🍖 Non-Veg"]].map(([val,label]) => (
                  <button key={val} className="pill" onClick={() => setDietFilter(val)} style={{ background: dietFilter === val ? "linear-gradient(135deg,#FF8FAB,#C084FC)" : "rgba(255,143,171,0.1)", color: dietFilter === val ? "white" : "#C84B75", border: `1.5px solid ${dietFilter === val ? "transparent" : "rgba(255,143,171,0.3)"}` }}>
                    {label}
                  </button>
                ))}
              </div>

              {/* Foods to eat */}
              <div className="card">
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, marginBottom: 14, color: "#3D1F2D" }}>✅ Pregnancy Superfoods</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 10 }}>
                  {FOODS_TO_EAT.filter(f => dietFilter === "all" || f.category === dietFilter).map(f => (
                    <div key={f.name} style={{ background: "rgba(255,255,255,0.7)", border: "1.5px solid rgba(255,182,193,0.3)", borderRadius: 14, padding: "14px 12px", textAlign: "center" }}>
                      <div style={{ fontSize: 32, marginBottom: 6 }}>{f.emoji}</div>
                      <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, fontWeight: 700, color: "#3D1F2D", marginBottom: 4 }}>{f.name}</div>
                      <div style={{ fontFamily: "Lato, sans-serif", fontSize: 11, color: "#7C4F6B" }}>{f.benefit}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Foods to avoid */}
              <div className="card" style={{ borderLeft: "4px solid #FB923C" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, marginBottom: 14, color: "#3D1F2D" }}>⚠️ Foods to Avoid</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 10 }}>
                  {FOODS_TO_AVOID.map(f => (
                    <div key={f.name} style={{ background: "rgba(251,146,60,0.05)", border: "1.5px solid rgba(251,146,60,0.3)", borderRadius: 14, padding: "14px 12px", textAlign: "center" }}>
                      <div style={{ fontSize: 32, marginBottom: 6 }}>{f.emoji}</div>
                      <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, fontWeight: 700, color: "#3D1F2D", marginBottom: 4 }}>{f.name}</div>
                      <div style={{ fontFamily: "Lato, sans-serif", fontSize: 11, color: "#92400E" }}>{f.reason}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Daily nutrition guide */}
              <div className="card" style={{ background: "linear-gradient(135deg,#FFF0F5,#FAF0FF)" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, marginBottom: 14, color: "#3D1F2D" }}>📊 Daily Nutritional Goals</div>
                {[
                  { nutrient: "Folic Acid", amount: "600 mcg", source: "Leafy greens, fortified cereals", color: "#4ADE80" },
                  { nutrient: "Iron", amount: "27 mg", source: "Spinach, lentils, red meat", color: "#FB923C" },
                  { nutrient: "Calcium", amount: "1000 mg", source: "Dairy, tofu, broccoli", color: "#60A5FA" },
                  { nutrient: "Protein", amount: "71g", source: "Eggs, chicken, legumes", color: "#C084FC" },
                  { nutrient: "Omega-3", amount: "200 mg DHA", source: "Salmon, walnuts, flaxseeds", color: "#FF8FAB" },
                ].map(n => (
                  <div key={n.nutrient} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: n.color, flexShrink: 0, marginTop: 4 }} />
                    <div>
                      <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, fontWeight: 700, color: "#3D1F2D" }}>{n.nutrient} — <span style={{ color: n.color }}>{n.amount}</span></div>
                      <div style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "#7C4F6B" }}>Sources: {n.source}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── EXERCISE ────────────────────────────────────────────── */}
          {page === "exercise" && (
            <div className="animate-in">
              <div className="section-title">🧘 Safe Exercises</div>

              <div className="card" style={{ background: "linear-gradient(135deg,#FFF0F5,#F5F0FF)", borderLeft: "4px solid #C084FC" }}>
                <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#3D1F2D", lineHeight: 1.7 }}>
                  You are in <strong>Trimester {trimester}</strong> (Week {currentWeek}). Below are exercises recommended and safe for your current stage. Always consult your doctor before starting any new exercise routine.
                </div>
              </div>

              {EXERCISES.filter(e => e.trimester.includes(trimester)).map(ex => (
                <div key={ex.name} className="card">
                  <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <div style={{ fontSize: 40, flexShrink: 0 }}>{ex.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 6 }}>
                        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: "#3D1F2D" }}>{ex.name}</div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <span className="badge" style={{ background: "rgba(255,143,171,0.1)", color: "#C84B75" }}>⏱️ {ex.duration}</span>
                          <span className="badge" style={{ background: "rgba(192,132,252,0.1)", color: "#7C3AED" }}>💪 {ex.benefit}</span>
                        </div>
                      </div>
                      <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#7C4F6B", marginTop: 6, lineHeight: 1.6 }}>{ex.description}</div>
                      <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                        {ex.trimester.map(t => <span key={t} className="badge" style={{ background: t === trimester ? "linear-gradient(135deg,#FF8FAB,#C084FC)" : "rgba(255,182,193,0.1)", color: t === trimester ? "white" : "#B07A9B", fontSize: 11 }}>T{t}</span>)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── APPOINTMENTS ────────────────────────────────────────── */}
          {page === "appointments" && (
            <div className="animate-in">
              <div className="section-title">🗓️ Appointments</div>

              <div className="card">
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 14, color: "#3D1F2D" }}>➕ Schedule Appointment</div>
                <div style={{ marginBottom: 10 }}><div className="label">Appointment Title</div><input className="input-field" placeholder="e.g. 20-week Anatomy Scan" value={newAppt.title} onChange={e => setNewAppt(p => ({...p, title: e.target.value}))} /></div>
                <div className="grid-2" style={{ marginBottom: 10 }}>
                  <div><div className="label">Date</div><input type="date" className="input-field" value={newAppt.date} onChange={e => setNewAppt(p => ({...p, date: e.target.value}))} /></div>
                  <div><div className="label">Time</div><input type="time" className="input-field" value={newAppt.time} onChange={e => setNewAppt(p => ({...p, time: e.target.value}))} /></div>
                </div>
                <div style={{ marginBottom: 10 }}><div className="label">Doctor Name</div><input className="input-field" placeholder="e.g. Dr. Priya Sharma" value={newAppt.doctor} onChange={e => setNewAppt(p => ({...p, doctor: e.target.value}))} /></div>
                <div style={{ marginBottom: 14 }}><div className="label">Notes</div><input className="input-field" placeholder="Any special notes" value={newAppt.notes} onChange={e => setNewAppt(p => ({...p, notes: e.target.value}))} /></div>
                <button className="btn-primary" onClick={addAppointment} style={{ width: "100%" }}>🗓️ Add Appointment</button>
              </div>

              {appointments.length === 0 ? (
                <div className="card" style={{ textAlign: "center", padding: 40 }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>🗓️</div>
                  <div style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: "#B07A9B" }}>No appointments yet. Add your first one above!</div>
                </div>
              ) : appointments.map(a => {
                const isPast = new Date(a.date) < today;
                return (
                  <div key={a.id} className="card" style={{ borderLeft: `4px solid ${isPast ? "rgba(255,182,193,0.4)" : "#FF8FAB"}`, opacity: isPast ? 0.7 : 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                      <div>
                        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#3D1F2D", marginBottom: 4 }}>{a.title}</div>
                        <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#7C4F6B" }}>📅 {new Date(a.date).toLocaleDateString("en-IN", { weekday:"long", year:"numeric", month:"long", day:"numeric" })} {a.time && `at ${a.time}`}</div>
                        {a.doctor && <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#7C4F6B" }}>👩‍⚕️ Dr. {a.doctor}</div>}
                        {a.notes && <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#B07A9B", fontStyle: "italic", marginTop: 4 }}>{a.notes}</div>}
                      </div>
                      <div>
                        {isPast ? <span className="badge" style={{ background: "rgba(182,182,182,0.1)", color: "#9CA3AF" }}>✓ Past</span> : <span className="badge" style={{ background: "rgba(74,222,128,0.1)", color: "#16A34A" }}>Upcoming</span>}
                      </div>
                    </div>
                    <button onClick={() => { setAppointments(prev => prev.filter(ap => ap.id !== a.id)); showToast("Appointment removed", "info"); }} style={{ background: "none", border: "none", color: "#FDA4AF", fontFamily: "Lato, sans-serif", fontSize: 12, cursor: "pointer", marginTop: 8 }}>🗑️ Remove</button>
                  </div>
                );
              })}
            </div>
          )}

          {/* ── ARTICLES ────────────────────────────────────────────── */}
          {page === "articles" && (
            <div className="animate-in">
              <div className="section-title">📚 Pregnancy Articles</div>
              {ARTICLES.map(a => (
                <div key={a.title} className="card article-card">
                  <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <div style={{ fontSize: 36, flexShrink: 0 }}>{a.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                        <span className="badge" style={{ background: "rgba(255,143,171,0.1)", color: "#C84B75" }}>{a.category}</span>
                        <span className="badge" style={{ background: "rgba(192,132,252,0.1)", color: "#7C3AED" }}>📖 {a.read} read</span>
                      </div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: "#3D1F2D", marginBottom: 8 }}>{a.title}</div>
                      <div style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#7C4F6B", lineHeight: 1.7 }}>{a.content}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── EMERGENCY ───────────────────────────────────────────── */}
          {page === "emergency" && (
            <div className="animate-in">
              <div className="section-title">🚨 Emergency</div>

              {/* Warning signs */}
              <div className="card" style={{ background: "linear-gradient(135deg,#FFF0F0,#FFF5F0)", borderLeft: "4px solid #FB923C" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 12, color: "#3D1F2D" }}>⚠️ When to Seek Immediate Help</div>
                {["Heavy bleeding or spotting","Severe abdominal pain or cramping","Severe headache that won't go away","Sudden blurry vision or seeing spots","Signs of preeclampsia (swelling, protein in urine)","Baby hasn't moved in several hours (after week 24)","High fever above 101°F / 38.3°C","Water breaking before 37 weeks"].map(s => (
                  <div key={s} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                    <span style={{ color: "#FB923C", flexShrink: 0 }}>⚠️</span>
                    <span style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "#3D1F2D" }}>{s}</span>
                  </div>
                ))}
              </div>

              {/* Quick call buttons */}
              <div className="grid-2" style={{ marginBottom: 16 }}>
                <button className="emergency-btn" style={{ background: "linear-gradient(135deg,#EF4444,#DC2626)", color: "white" }} onClick={() => window.location.href = "tel:108"}>
                  <div style={{ fontSize: 32, marginBottom: 6 }}>🚑</div>
                  <div>Ambulance</div>
                  <div style={{ fontSize: 13, opacity: 0.9 }}>108</div>
                </button>
                <button className="emergency-btn" style={{ background: "linear-gradient(135deg,#3B82F6,#2563EB)", color: "white" }} onClick={() => window.location.href = "tel:102"}>
                  <div style={{ fontSize: 32, marginBottom: 6 }}>🏥</div>
                  <div>Emergency</div>
                  <div style={{ fontSize: 13, opacity: 0.9 }}>102</div>
                </button>
              </div>

              {/* Contacts */}
              <div className="card">
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, marginBottom: 14, color: "#3D1F2D" }}>📞 Emergency Contacts</div>
                {contacts.map((c, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 14, paddingBottom: 14, borderBottom: i < contacts.length - 1 ? "1px solid rgba(255,182,193,0.2)" : "none", flexWrap: "wrap", gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <div className="label">{c.relation}</div>
                      <input className="input-field" placeholder="Name" value={c.name} onChange={e => { const nc = [...contacts]; nc[i] = {...nc[i], name: e.target.value}; setContacts(nc); }} style={{ marginBottom: 6 }} />
                      <input className="input-field" placeholder="Phone number" type="tel" value={c.phone} onChange={e => { const nc = [...contacts]; nc[i] = {...nc[i], phone: e.target.value}; setContacts(nc); }} />
                    </div>
                    {c.phone && (
                      <button className="btn-primary" onClick={() => window.location.href = `tel:${c.phone}`} style={{ padding: "12px 16px" }}>
                        📞 Call
                      </button>
                    )}
                  </div>
                ))}
                <button onClick={() => showToast("📞 Contacts saved!", "success")} className="btn-secondary" style={{ width: "100%" }}>💾 Save Contacts</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

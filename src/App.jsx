// import { useState } from "react";

// const C = {
//   plum: "#7D3C5E", gold: "#C9943A", rose: "#C4788A", sage: "#6B8F71",
//   blue: "#5B7FA6", cream: "#FAF7F2", parchment: "#F0E6D3",
//   charcoal: "#2D2424", muted: "#9B7B6B", soft: "#5B4B4B",
//   lilac: "#9B8BB0", blush: "#D4A0B5", tan: "#8B7355"
// };

// const CAT_COLORS = {
//   "Wake Up": C.gold, "Exercise": C.sage, "Self-Care": C.rose,
//   "Nutrition": "#7A9E82", "Commute": C.lilac, "Work": C.blue,
//   "Learning": C.gold, "Personal Dev": C.rose, "Me Time": C.blush,
//   "Family": C.tan, "Rest": "#7D9BB0"
// };

// const S = {
//   title: { fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", fontWeight: 600, color: C.plum, marginBottom: "0.4rem" },
//   sub: { fontSize: "0.78rem", color: C.muted, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1rem" },
//   divider: { height: "2px", background: `linear-gradient(to right, ${C.gold}, transparent)`, margin: "0.75rem 0 1.5rem" },
//   card: { background: "white", borderRadius: "8px", padding: "1.25rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: "1.25rem" },
//   table: { width: "100%", borderCollapse: "collapse", fontSize: "0.82rem" },
//   th: { background: C.plum, color: "white", padding: "0.55rem 0.85rem", textAlign: "left", fontFamily: "'Jost',sans-serif", fontWeight: 500, fontSize: "0.7rem", letterSpacing: "0.09em", textTransform: "uppercase" },
//   td: { padding: "0.55rem 0.85rem", borderBottom: `1px solid ${C.parchment}`, verticalAlign: "top" },
//   pill: (color) => ({ display: "inline-block", padding: "0.18rem 0.55rem", borderRadius: "20px", fontSize: "0.68rem", fontWeight: 600, background: color + "22", color, letterSpacing: "0.04em", whiteSpace: "nowrap" }),
//   heading: { fontFamily: "'Cormorant Garamond',serif", fontSize: "1.05rem", fontWeight: 600, color: C.plum, marginBottom: "0.5rem" },
// };

// const Badge = ({ cat }) => <span style={S.pill(CAT_COLORS[cat] || "#888")}>{cat}</span>;
// const Hdr = ({ title, sub }) => (
//   <div style={{ marginBottom: "1.25rem" }}>
//     <h2 style={S.title}>{title}</h2>
//     <p style={S.sub}>{sub}</p>
//     <div style={S.divider} />
//   </div>
// );
// const Card = ({ children, style = {} }) => <div style={{ ...S.card, ...style }}>{children}</div>;

// // ─── OVERVIEW ──────────────────────────────────────────────
// function Overview() {
//   const pillars = [
//     { icon: "💪", t: "Physical Vitality", d: "7-8 hrs sleep · Daily movement · Nourishing meals · Skincare & grooming" },
//     { icon: "🧠", t: "Mental Mastery", d: "Stress management · Journaling · Breathwork · Positive mindset daily" },
//     { icon: "📚", t: "Career Excellence", d: "10 hrs/week study · Certifications · Networking · Skill application" },
//     { icon: "💰", t: "Financial Intelligence", d: "Budget · Save · Invest · Daily tracking · Build real wealth" },
//     { icon: "👑", t: "Elegant Confidence", d: "Grooming · Posture · Communication · Personal brand mastery" },
//     { icon: "🌸", t: "Feminine Joy", d: "Dance · Creativity · Self-dates · Music · Deep relationships" },
//   ];
//   const blocks = [
//     { b: "5:30 – 8:45 AM", l: "Power Morning Block", d: "Exercise · Study Block 1 · Skincare · Breakfast · Get Ready", col: C.gold },
//     { b: "8:45 – 9:30 AM", l: "Morning Commute", d: "Audio learning · Podcasts · Career content · No mindless scroll", col: C.lilac },
//     { b: "10:00 AM – 7:00 PM", l: "Career Mode", d: "Office work · Lunch break walk · Apply skills · Professional presence", col: C.blue },
//     { b: "7:00 – 7:45 PM", l: "Evening Commute", d: "Decompress · Light music · Positive audio · Mental transition home", col: C.lilac },
//     { b: "7:45 – 10:30 PM", l: "Evening Ritual Block", d: "Dinner · Family · Study Block 2 · Me Time · Skincare · Journal", col: C.rose },
//     { b: "10:30 PM – 5:30 AM", l: "Restorative Sleep", d: "7 hours of deep, uninterrupted sleep — your ultimate superpower", col: "#7D9BB0" },
//   ];
//   return (
//     <div>
//       <Hdr title="Your High-Value Life System" sub="A sustainable framework for your most powerful, elegant, fulfilled self" />
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: "0.85rem", marginBottom: "1.5rem" }}>
//         {pillars.map(p => (
//           <Card key={p.t} style={{ borderLeft: `3px solid ${C.gold}`, marginBottom: 0 }}>
//             <div style={{ fontSize: "1.4rem", marginBottom: "0.35rem" }}>{p.icon}</div>
//             <div style={{ ...S.heading, marginBottom: "0.25rem" }}>{p.t}</div>
//             <p style={{ fontSize: "0.79rem", color: C.soft, lineHeight: 1.65 }}>{p.d}</p>
//           </Card>
//         ))}
//       </div>
//       <Card>
//         <div style={{ ...S.heading, marginBottom: "1rem" }}>Daily Time Architecture</div>
//         {blocks.map(b => (
//           <div key={b.b} style={{ display: "flex", gap: "1rem", alignItems: "flex-start", marginBottom: "0.65rem", padding: "0.65rem", background: C.cream, borderRadius: "6px", borderLeft: `4px solid ${b.col}` }}>
//             <div style={{ minWidth: "150px" }}>
//               <div style={{ fontWeight: 700, fontSize: "0.78rem", color: b.col }}>{b.b}</div>
//               <div style={{ fontSize: "0.78rem", fontWeight: 600, color: C.charcoal }}>{b.l}</div>
//             </div>
//             <div style={{ fontSize: "0.78rem", color: C.soft }}>{b.d}</div>
//           </div>
//         ))}
//       </Card>
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "0.85rem" }}>
//         {[["🌙","7–8 hrs","Nightly Sleep"],["📖","~10 hrs","Weekly Study"],["🏃‍♀️","5–6 days","Weekly Fitness"],["🎧","1.5 hrs","Daily Learning"]].map(([icon,val,lab]) => (
//           <Card key={lab} style={{ textAlign: "center", padding: "1rem", marginBottom: 0 }}>
//             <div style={{ fontSize: "1.4rem" }}>{icon}</div>
//             <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.7rem", color: C.plum, fontWeight: 600 }}>{val}</div>
//             <div style={{ fontSize: "0.7rem", color: C.muted, textTransform: "uppercase", letterSpacing: "0.1em" }}>{lab}</div>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─── WEEKDAY ──────────────────────────────────────────────
// function Weekday() {
//   const rows = [
//     ["5:30 AM","10 min","Wake Up Ritual","Wake Up","500ml warm water with lemon · 3 deep breaths · Set daily intention · Quick gratitude"],
//     ["5:40 AM","40 min","Exercise","Exercise","Mon/Wed/Fri: Strength + HIIT · Tue/Thu: Yoga/Walk · See Fitness tab for full plan"],
//     ["6:20 AM","25 min","Shower + Morning Skincare","Self-Care","Cold rinse finish · Full AM skincare routine (cleanser → toner → Vit C → SPF)"],
//     ["6:45 AM","25 min","Nourishing Breakfast","Nutrition","Protein + complex carbs + healthy fats · Vitamins · Green tea or warm water"],
//     ["7:10 AM","30 min","Study Block 1","Learning","Career study: rotate subjects per monthly plan · Focused reading or practice problems"],
//     ["7:40 AM","40 min","Get Ready — Look Elegant","Self-Care","Hair styled · Professional outfit (planned Sunday) · Light makeup · Put-together look"],
//     ["8:20 AM","15 min","Pack + Morning Mindset","Personal Dev","Bag ready · Review top 3 daily priorities · 5 affirmations · One powerful intention"],
//     ["8:35 AM","10 min","Leave for Office","Commute","Leave on time · Calm, unhurried departure · Professional energy from the first step"],
//     ["8:45 AM","45 min","Morning Commute","Commute","Audio learning: career podcast / audiobook / communication skills · No mindless scrolling"],
//     ["9:30 AM","30 min","Arrive + Day Planning","Work","Settle in · Review schedule · Prioritize tasks · Set professional tone for the day"],
//     ["10:00 AM","3 hrs","Deep Work Block 1","Work","Billing, contractor coordination, BOQ, measurements · Full professional focus"],
//     ["1:00 PM","20 min","Healthy Lunch","Nutrition","Home-packed or nutritious meal · Away from desk · Eat mindfully, not rushed"],
//     ["1:20 PM","15 min","Lunch Walk","Exercise","Walk around site/office compound · Fresh air · Mental reset · 1,000+ steps"],
//     ["1:35 PM","25 min","Lunch: Read / Plan / Track","Learning","10 pages of book OR review study notes · Log today's expenses · 5 min breathing"],
//     ["2:00 PM","5 hrs","Deep Work Block 2","Work","Afternoon meetings, vendor calls, documentation, billing finalization · Stay professional"],
//     ["7:00 PM","45 min","Evening Commute","Commute","Decompress mode · Light music · Positive audio · Avoid heavy news or stress triggers"],
//     ["7:45 PM","20 min","Home Reset","Self-Care","Change clothes · Freshen face · Drink water · 5-min body stretch · Mental work exit"],
//     ["8:05 PM","45 min","Dinner + Family Time","Family","Healthy home meal · Quality connection · No phones at table · Gratitude out loud"],
//     ["8:50 PM","40 min","Study Block 2","Learning","Career development · Alternate: video course / practice / reading · Deep, focused work"],
//     ["9:30 PM","30 min","Me Time","Me Time","Dance · Music · Hobby · Creative work · Fiction reading · Pure joy, no agenda"],
//     ["10:00 PM","15 min","Night Skincare","Self-Care","Full PM skincare routine · Hair care if needed · Feel pampered, not rushed"],
//     ["10:15 PM","15 min","Journal + Next Day Plan","Personal Dev","3 wins today · 1 lesson · Plan tomorrow's top 3 · Gratitude · Release the day"],
//     ["10:30 PM","7 hrs","SLEEP","Rest","No screens after 10:15 · Dark cool room · Quality over quantity · Your greatest asset"],
//   ];
//   return (
//     <div>
//       <Hdr title="Weekday Master Schedule" sub="Monday – Friday · Wake 5:30 AM · Sleep 10:30 PM · 7 Hours Restorative Rest" />
//       <Card style={{ overflowX: "auto" }}>
//         <table style={S.table}>
//           <thead><tr>{["Time","Duration","Activity","Category","Details & Notes"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
//           <tbody>
//             {rows.map(([time,dur,act,cat,note],i) => (
//               <tr key={i} style={{ background: i%2===0?"white":C.cream }}>
//                 <td style={{...S.td,fontWeight:700,color:C.plum,whiteSpace:"nowrap"}}>{time}</td>
//                 <td style={{...S.td,whiteSpace:"nowrap",fontSize:"0.75rem",color:C.muted}}>{dur}</td>
//                 <td style={{...S.td,fontWeight:500}}>{act}</td>
//                 <td style={S.td}><Badge cat={cat}/></td>
//                 <td style={{...S.td,fontSize:"0.76rem",color:C.soft,lineHeight:1.55}}>{note}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </Card>
//       <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:"0.85rem"}}>
//         {[
//           ["⚡ Morning Non-Negotiables",C.gold,["500ml water upon waking","Daily movement — zero exceptions","Breakfast before 7:30 AM","Leave by 8:35 AM sharp","SPF every morning always"]],
//           ["🌙 Evening Non-Negotiables",C.rose,["Complete PM skincare every night","Study minimum 40 min","10+ min of joy or Me Time","Journal before sleep","In bed by 10:30 PM"]],
//           ["🎧 Commute Learning Rotation",C.blue,["Mon: Communication podcast","Tue: Leadership audiobook","Wed: Construction industry news","Thu: Finance / investing content","Fri: Motivation or mindset"]],
//         ].map(([title,col,items])=>(
//           <Card key={title} style={{borderTop:`3px solid ${col}`,marginBottom:0}}>
//             <div style={{...S.heading,color:col,marginBottom:"0.65rem"}}>{title}</div>
//             {items.map(item=><div key={item} style={{fontSize:"0.78rem",padding:"0.3rem 0",borderBottom:`1px solid ${C.parchment}`,color:C.soft}}>✓ {item}</div>)}
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─── WEEKEND ──────────────────────────────────────────────
// function Weekend() {
//   const [day, setDay] = useState("sat");
//   const sat = [
//     ["6:30 AM","15 min","Gentle Wake + Hydration","Wake Up","No alarm rush · Warm lemon water · Full body stretch · Morning gratitude"],
//     ["6:45 AM","60 min","Extended Workout","Exercise","Full body strength OR long walk / jog · Enjoy the extra time and energy"],
//     ["7:45 AM","45 min","Weekly Treatment + Shower","Self-Care","Hair mask + face treatment · Exfoliation · Body scrub · See Skincare tab"],
//     ["8:30 AM","45 min","Leisurely Breakfast","Nutrition","Nutritious special breakfast · Enjoy slowly · Meal prep if time allows"],
//     ["9:15 AM","2 hrs","Deep Study Block 1","Learning","Primary subject of the month · No interruptions · Pomodoro technique"],
//     ["11:15 AM","45 min","Creative / Hobby Time","Me Time","Dance practice · Writing · Art · Any creative pursuit · Pure enjoyment"],
//     ["12:00 PM","60 min","Lunch + Family / Friends","Family","Healthy lunch · Quality connection · Real conversations · Rest mentally"],
//     ["1:00 PM","90 min","Life Admin + Errands","Personal Dev","Grocery · Banking · Wardrobe · Personal admin · Organize your space"],
//     ["2:30 PM","90 min","Study Block 2 / Online Course","Learning","Second subject · Course videos · Excel/Power BI · Practice problems"],
//     ["4:00 PM","60 min","Self-Date / Personal Joy","Me Time","Café · Nature walk · Museum · Window shopping · Solo joy experience"],
//     ["5:00 PM","60 min","Social / Networking","Personal Dev","Call mentor or friend · LinkedIn · Events · Build genuine relationships"],
//     ["6:00 PM","90 min","Dinner + Connection","Family","Special weekend meal · Family or friends · No phones · Full presence"],
//     ["7:30 PM","60 min","Weekly Review + Planning","Personal Dev","Review goals · Habit tracker · Plan next week · Financial check · Intentions"],
//     ["8:30 PM","20 min","Night Skincare + Grooming","Self-Care","Full routine · Nails · Body lotion · Feminine grooming rituals · Self-love"],
//     ["8:50 PM","40 min","Wind Down Entertainment","Rest","Calming show · Music · Light reading · Nothing heavy or work-related"],
//     ["9:30 PM","30 min","Journal + Visualization","Personal Dev","Week reflection · Gratitude · Visualize next week success · Release stress"],
//     ["10:00 PM","—","SLEEP","Rest","8 hours rest · Wake at 6:30 AM · Fully recharge for the week ahead"],
//   ];
//   const sun = [
//     ["7:00 AM","15 min","Slow Morning Ritual","Wake Up","Gentle start · Meditation 5 min · Set weekly intention · Gratitude practice"],
//     ["7:15 AM","60 min","Mindful Movement","Exercise","Yoga · Stretching · Light jog · Dance · Focus on feeling good in your body"],
//     ["8:15 AM","30 min","Shower + Full Skincare","Self-Care","Refreshing shower · Sunday face treatment · Hair oiling or treatment"],
//     ["8:45 AM","45 min","Special Breakfast + Week Review","Nutrition","Nourishing special breakfast · Review goals for the week coming"],
//     ["9:30 AM","90 min","Deep Study / Skill Building","Learning","Business communication · Negotiation · Leadership · Certification work"],
//     ["11:00 AM","60 min","Reading + Personal Development","Personal Dev","Non-fiction: finance / leadership / biography · 40–50 pages minimum"],
//     ["12:00 PM","60 min","Family Lunch + Rest","Family","Sunday family meal · Quality connection · Emotional recharge · Laugh"],
//     ["1:00 PM","90 min","Rest / Nap","Rest","Guilt-free rest · Nap if needed · Body and mind recovery · Honour this"],
//     ["2:30 PM","60 min","Meal Prep for the Week","Nutrition","Prep weekday lunches · Batch cook proteins · Cut veg · Plan week meals"],
//     ["3:30 PM","60 min","Hobby / Dance / Creative","Me Time","Pure joy activity · No productivity agenda · Just enjoy being yourself"],
//     ["4:30 PM","60 min","Personal Branding Work","Personal Dev","LinkedIn post · Portfolio update · Professional profile · Outreach messages"],
//     ["5:30 PM","60 min","Evening Walk + Fresh Air","Exercise","Outdoor walk · Nature · Light movement · Uplifting music or podcast"],
//     ["6:30 PM","90 min","Dinner + Light Entertainment","Family","Healthy dinner · TV · Movie · Relaxed cozy evening at home"],
//     ["8:00 PM","30 min","Week Prep + Outfit Planning","Personal Dev","5 work outfits planned · Bag ready · Morning items set · Meals planned"],
//     ["8:30 PM","30 min","Night Skincare + Beauty","Self-Care","Full routine · Overnight mask if desired · Hair oiling · Feel pampered"],
//     ["9:00 PM","60 min","Reading + Wind Down","Rest","Fiction or light non-fiction · Candle or dim light · Peaceful and calm"],
//     ["10:00 PM","30 min","Journal + Monday Visualization","Personal Dev","Intentions for the week · Affirmations · Visualize Monday success"],
//     ["10:30 PM","—","SLEEP","Rest","Early Sunday sleep = powerful Monday · 7-8 hours rest · Non-negotiable"],
//   ];
//   return (
//     <div>
//       <Hdr title="Weekend Schedule" sub="Saturday & Sunday · More rest, deeper study, joy, recovery & life admin" />
//       <div style={{display:"flex",gap:"0.5rem",marginBottom:"1.25rem"}}>
//         {[["sat","Saturday"],["sun","Sunday"]].map(([val,lab])=>(
//           <button key={val} onClick={()=>setDay(val)} style={{padding:"0.5rem 1.5rem",borderRadius:"4px",border:"none",cursor:"pointer",background:day===val?C.plum:C.parchment,color:day===val?"white":C.plum,fontFamily:"'Jost',sans-serif",fontWeight:600,fontSize:"0.83rem"}}>
//             {lab}
//           </button>
//         ))}
//       </div>
//       <Card style={{overflowX:"auto"}}>
//         <table style={S.table}>
//           <thead><tr>{["Time","Duration","Activity","Category","Notes"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
//           <tbody>
//             {(day==="sat"?sat:sun).map(([time,dur,act,cat,note],i)=>(
//               <tr key={i} style={{background:i%2===0?"white":C.cream}}>
//                 <td style={{...S.td,fontWeight:700,color:C.plum,whiteSpace:"nowrap"}}>{time}</td>
//                 <td style={{...S.td,whiteSpace:"nowrap",fontSize:"0.75rem",color:C.muted}}>{dur}</td>
//                 <td style={{...S.td,fontWeight:500}}>{act}</td>
//                 <td style={S.td}><Badge cat={cat}/></td>
//                 <td style={{...S.td,fontSize:"0.76rem",color:C.soft,lineHeight:1.55}}>{note}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </Card>
//       <Card style={{background:C.cream,borderLeft:`4px solid ${C.gold}`}}>
//         <div style={{...S.heading,marginBottom:"0.65rem"}}>💡 Weekend Balance Principles</div>
//         <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"0.5rem"}}>
//           {["Rest is productive — honour it without guilt","Minimum 3.5 hours of study both days combined","One self-date experience every single weekend","Meaningful family time — not just shared space","Sunday meal prep = weekday stress eliminated","Sunday evening routine = powerful Monday launch"].map(p=>(
//             <div key={p} style={{fontSize:"0.79rem",color:C.soft,padding:"0.4rem 0.6rem",background:"white",borderRadius:"4px"}}>✦ {p}</div>
//           ))}
//         </div>
//       </Card>
//     </div>
//   );
// }

// // ─── WEEKLY PLANNER ──────────────────────────────────────
// function WeeklyPlan() {
//   const rows = [
//     ["Monday","Energy & Focus","Strength training","Communication podcast","Costing & Budgeting","Journal + skincare"],
//     ["Tuesday","Communication","Yoga + stretch","Leadership audiobook","Contracts Management","Reading + skincare"],
//     ["Wednesday","Career Depth","HIIT + core","Industry/construction news","Quantity Surveying","Hobby + journal"],
//     ["Thursday","Creativity","Walk + breathing","Finance/investing content","Procurement / Sourcing","Music + skincare"],
//     ["Friday","Wrap-Up & Reflect","Dance workout","Motivation / mindset","Excel / Power BI","Weekly win review"],
//     ["Saturday","Study & Growth","Long walk or run (60 min)","—","Deep study block (3+ hrs)","Social / self-date"],
//     ["Sunday","Rest & Restore","Gentle yoga","—","Business communication","Week prep + visualization"],
//   ];
//   return (
//     <div>
//       <Hdr title="Weekly Planner Framework" sub="Thematic structure for consistent growth — every day has a purpose" />
//       <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
//         <table style={S.table}>
//           <thead><tr>{["Day","Theme","Morning Fitness","Commute Learning","Study Focus","Evening Focus"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
//           <tbody>
//             {rows.map(([day,theme,fit,comm,study,eve],i)=>(
//               <tr key={day} style={{background:i>=5?"#FFF8F0":i%2===0?"white":C.cream}}>
//                 <td style={{...S.td,fontWeight:700,color:i>=5?C.gold:C.plum}}>{day}</td>
//                 <td style={{...S.td,fontStyle:"italic",color:C.muted,fontSize:"0.79rem"}}>{theme}</td>
//                 <td style={{...S.td,fontSize:"0.79rem"}}>{fit}</td>
//                 <td style={{...S.td,fontSize:"0.79rem"}}>{comm}</td>
//                 <td style={{...S.td,fontSize:"0.79rem",fontWeight:500}}>{study}</td>
//                 <td style={{...S.td,fontSize:"0.79rem"}}>{eve}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </Card>
//       <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"0.85rem"}}>
//         <Card style={{marginBottom:0}}>
//           <div style={{...S.heading,marginBottom:"0.75rem"}}>📊 Weekly Goals Template</div>
//           {["Primary career goal this week:","Study subject + target hours:","Fitness days committed to:","One high-value woman habit:","Financial action item:","One personal joy activity:","Relationship to nurture:"].map((g,i)=>(
//             <div key={i} style={{padding:"0.35rem 0",borderBottom:`1px solid ${C.parchment}`,fontSize:"0.79rem",color:C.soft}}>
//               {i+1}. {g} <span style={{color:"#D4C0C0"}}>_________________________</span>
//             </div>
//           ))}
//         </Card>
//         <Card style={{marginBottom:0}}>
//           <div style={{...S.heading,marginBottom:"0.75rem"}}>✅ Weekly Non-Negotiables</div>
//           {[["Exercise 5+ days","💪"],["Study 10+ hours total","📚"],["7+ hours sleep every night","🌙"],["AM & PM skincare daily","✨"],["Weekly skincare treatment","🌸"],["Weekly financial review","💰"],["Family quality time","🏠"],["One self-date moment","👑"],["Weekly reflection journal","📝"],["Read 30+ min daily","📖"]].map(([item,icon])=>(
//             <div key={item} style={{display:"flex",gap:"0.5rem",padding:"0.28rem 0",borderBottom:`1px solid ${C.parchment}`,fontSize:"0.79rem",alignItems:"center"}}>
//               <span>☐</span><span>{icon}</span><span style={{color:C.soft}}>{item}</span>
//             </div>
//           ))}
//         </Card>
//       </div>
//     </div>
//   );
// }

// // ─── MONTHLY PLANNER ──────────────────────────────────────
// function MonthlyPlan() {
//   const weeks = [
//     ["Week 1","Foundation & Momentum","Set month goals · New study module · Launch all habits · High energy","Facial treatment · Eyebrow threading","Set professional goals · Review task priorities"],
//     ["Week 2","Deep Work & Learning","Peak productivity · Heavy study sessions · Networking outreach","Waxing / hair removal · Hair deep mask","Mid-month check-in · Skill application at work"],
//     ["Week 3","Growth & Connection","Social activities · Mentorship · Community · Consolidate learning","Nail care · Body scrub · Deep conditioning","LinkedIn post · Professional reading · Networking"],
//     ["Week 4","Review & Reset","Monthly review · Celebrate wins · Plan next month · Rest more","Full beauty reset · Haircut if needed · Skin analysis","Update CV · Assess growth · Plan next month goals"],
//   ];
//   const monthly = [
//     { area: "💄 Beauty & Grooming", tasks: ["Haircut / trim","Threading / waxing","Professional facial or steam","Nail manicure + pedicure","Body exfoliation + scrub","Eyelash / brow tint if applicable","Review and restock products"] },
//     { area: "📈 Career Development", tasks: ["Review monthly study progress","Update LinkedIn profile","Connect with 3 new professionals","Assess certification timeline","Apply one new skill at work","Review salary / promotion goals"] },
//     { area: "💰 Financial Review", tasks: ["Reconcile all expenses","Review savings target hit","Check investment performance","Plan next month budget","Read one finance chapter","Assess spending patterns"] },
//     { area: "🏥 Health & Wellness", tasks: ["Check vitamin/supplement stock","Assess fitness progress","Update workout plan if needed","Doctor check (quarterly)","Dental (bi-annually)","Review sleep quality"] },
//     { area: "🌱 Personal Growth", tasks: ["Complete one book this month","Review vision board","Write monthly self-reflection letter","Celebrate every win out loud","Plan one self-date experience","Set next month's 3 big goals"] },
//   ];
//   return (
//     <div>
//       <Hdr title="Monthly Planner System" sub="Four-week rhythm for consistent progress across every life area" />
//       <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
//         <div style={{...S.heading,marginBottom:"0.85rem"}}>📅 The 4-Week Monthly Rhythm</div>
//         <table style={S.table}>
//           <thead><tr>{["Week","Theme","Focus Areas","Beauty Maintenance","Career Action"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
//           <tbody>
//             {weeks.map(([wk,theme,focus,beauty,career],i)=>(
//               <tr key={wk} style={{background:i%2===0?"white":C.cream}}>
//                 <td style={{...S.td,fontWeight:700,color:C.plum}}>{wk}</td>
//                 <td style={{...S.td,fontStyle:"italic",color:C.gold,fontSize:"0.79rem",fontWeight:600}}>{theme}</td>
//                 <td style={{...S.td,fontSize:"0.76rem"}}>{focus}</td>
//                 <td style={{...S.td,fontSize:"0.76rem"}}>{beauty}</td>
//                 <td style={{...S.td,fontSize:"0.76rem"}}>{career}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </Card>
//       <div style={{...S.heading,marginBottom:"0.85rem"}}>Monthly Maintenance Checklists</div>
//       <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"0.85rem"}}>
//         {monthly.map(({area,tasks})=>(
//           <Card key={area} style={{borderTop:`3px solid ${C.gold}`,marginBottom:0}}>
//             <div style={{...S.heading,marginBottom:"0.65rem"}}>{area}</div>
//             {tasks.map(t=><div key={t} style={{fontSize:"0.78rem",padding:"0.28rem 0",borderBottom:`1px solid ${C.parchment}`,color:C.soft}}>☐ {t}</div>)}
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─── STUDY PLAN ──────────────────────────────────────────
// function StudyPlan() {
//   const roadmap = [
//     ["Months 1–2","Advanced Excel + Costing & Budgeting Basics","10 hrs/wk","Excel proficiency + cost sheet fundamentals","MS Excel Specialist Cert"],
//     ["Months 3–4","Quantity Surveying + BOQ Preparation & Analysis","10 hrs/wk","QS competency for career transition","QS online certification"],
//     ["Months 5–6","Contracts Management + FIDIC Contract Basics","10 hrs/wk","Contract reading, drafting, management ability","FIDIC online course"],
//     ["Months 7–8","Procurement Management + Supply Chain in Construction","10 hrs/wk","End-to-end procurement process mastery","CIPS fundamentals"],
//     ["Months 9–10","Power BI Dashboards + Data Analysis for Projects","10 hrs/wk","Data visualization for project controls roles","Power BI certification"],
//     ["Months 11–12","Project Controls + Business Communication & Negotiation","10 hrs/wk","Senior role readiness + leadership communication","PMI / RICS preparation"],
//   ];
//   const weekly = [
//     ["Monday","7:10–7:40 AM + 8:50–9:30 PM","1 hr 10 min","Primary Subject of the month"],
//     ["Tuesday","7:10–7:40 AM + 8:50–9:30 PM","1 hr 10 min","Excel / Power BI skills practice"],
//     ["Wednesday","7:10–7:40 AM + 8:50–9:30 PM","1 hr 10 min","Primary Subject continued"],
//     ["Thursday","7:10–7:40 AM + 8:50–9:30 PM","1 hr 10 min","Business Communication / Negotiation"],
//     ["Friday","7:10–7:40 AM + 8:50–9:30 PM","1 hr 10 min","Weekly review + practice problems"],
//     ["Saturday","9:15–11:15 AM + 2:30–4:00 PM","3 hrs 30 min","Deep study: primary + second subject"],
//     ["Sunday","9:30–11:00 AM","1 hr 30 min","Leadership / Communication / Personal dev"],
//   ];
//   return (
//     <div>
//       <Hdr title="Career Study Plan" sub="12-Month roadmap → Costing · Contracts · Procurement · Project Controls" />
//       <div style={{background:`linear-gradient(135deg,${C.plum},#9B5080)`,borderRadius:"8px",padding:"1.25rem",marginBottom:"1.25rem",color:"white"}}>
//         <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:"1rem",textAlign:"center"}}>
//           {[["~10.5 hrs","Weekly Study"],["12 months","Full Roadmap"],["10 skills","Career Areas"],["Cert-Ready","Month 12"]].map(([val,lab])=>(
//             <div key={lab}>
//               <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.7rem",fontWeight:600}}>{val}</div>
//               <div style={{fontSize:"0.68rem",opacity:0.8,textTransform:"uppercase",letterSpacing:"0.1em"}}>{lab}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//       <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
//         <div style={{...S.heading,marginBottom:"0.85rem"}}>📚 12-Month Learning Roadmap</div>
//         <table style={S.table}>
//           <thead><tr>{["Period","Subjects","Weekly Hours","Outcome Goal","Target Certification"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
//           <tbody>
//             {roadmap.map(([per,subj,hrs,goal,cert],i)=>(
//               <tr key={per} style={{background:i%2===0?"white":C.cream}}>
//                 <td style={{...S.td,fontWeight:700,color:C.plum,whiteSpace:"nowrap"}}>{per}</td>
//                 <td style={{...S.td,fontSize:"0.78rem"}}>{subj}</td>
//                 <td style={{...S.td,fontWeight:700,color:C.gold}}>{hrs}</td>
//                 <td style={{...S.td,fontSize:"0.78rem"}}>{goal}</td>
//                 <td style={{...S.td,fontSize:"0.75rem",color:C.plum,fontWeight:500}}>{cert}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </Card>
//       <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
//         <div style={{...S.heading,marginBottom:"0.85rem"}}>📅 Weekly Study Schedule · Total: ~10.5 hrs/week</div>
//         <table style={S.table}>
//           <thead><tr>{["Day","Study Windows","Duration","Subject Focus"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
//           <tbody>
//             {weekly.map(([day,time,dur,subj],i)=>(
//               <tr key={day} style={{background:i>=5?"#FFF8F0":i%2===0?"white":C.cream}}>
//                 <td style={{...S.td,fontWeight:700,color:i>=5?C.gold:C.plum}}>{day}</td>
//                 <td style={{...S.td,fontSize:"0.77rem"}}>{time}</td>
//                 <td style={{...S.td,fontWeight:700,color:C.sage}}>{dur}</td>
//                 <td style={{...S.td,fontSize:"0.79rem"}}>{subj}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </Card>
//       <Card style={{background:C.cream,borderLeft:`4px solid ${C.gold}`}}>
//         <div style={{...S.heading,marginBottom:"0.65rem"}}>🎯 Study Methodology That Works</div>
//         <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"0.65rem"}}>
//           {[["Pomodoro Technique","25 min focus + 5 min break · 4 rounds then long break"],["Active Recall","Test yourself after reading · Flashcards · Practice questions"],["Spaced Repetition","Review at increasing intervals · Anki app or handwritten cards"],["Apply at Work","Use new knowledge in actual billing and project work daily"],["Resources","Udemy · Coursera · RICS · LinkedIn Learning · YouTube"],["Accountability","Study partner or online community for same career path"]].map(([t,d])=>(
//             <div key={t} style={{background:"white",padding:"0.65rem",borderRadius:"4px"}}>
//               <div style={{fontWeight:600,fontSize:"0.79rem",color:C.plum,marginBottom:"0.2rem"}}>{t}</div>
//               <div style={{fontSize:"0.75rem",color:C.soft}}>{d}</div>
//             </div>
//           ))}
//         </div>
//       </Card>
//     </div>
//   );
// }

// // ─── FITNESS ──────────────────────────────────────────────
// function Fitness() {
//   const plan = [
//     ["Monday","Strength Training","40 min","Squats · Lunges · Glute bridges · Push-ups · Core","Moderate–High","Tone & Strengthen"],
//     ["Tuesday","Yoga + Flexibility","35 min","Sun salutations · Hip openers · Spinal twists · Balance","Low–Moderate","Mobility & Stress Relief"],
//     ["Wednesday","HIIT + Cardio","35 min","Jumping jacks · Mountain climbers · Burpees · Jump squats","High","Fat Burn & Endurance"],
//     ["Thursday","Brisk Walk + Breathwork","30 min","Outdoor or treadmill walk · Box breathing · Light stretching","Low","Active Recovery"],
//     ["Friday","Dance Workout","40 min","Zumba · Bollywood · Hip-hop · Any style that brings joy","Moderate","Joy + Cardio"],
//     ["Saturday","Full Body + Long Walk","60 min","Compound lifts + 20-min brisk outdoor walk after","Moderate–High","Weekend Power Session"],
//     ["Sunday","Gentle Yoga + Rest","30 min","Yin yoga · Foam rolling · Stretching · Body scan meditation","Very Low","Recovery & Restoration"],
//   ];
//   return (
//     <div>
//       <Hdr title="Fitness & Movement Routine" sub="6 days/week — energising, toning, stress-relieving, joyful movement" />
//       <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
//         <table style={S.table}>
//           <thead><tr>{["Day","Workout Type","Duration","Exercises","Intensity","Goal"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
//           <tbody>
//             {plan.map(([day,type,dur,ex,int,goal],i)=>(
//               <tr key={day} style={{background:i===6?"#FFF8F0":i%2===0?"white":C.cream}}>
//                 <td style={{...S.td,fontWeight:700,color:i>=5?C.gold:C.plum}}>{day}</td>
//                 <td style={{...S.td,fontWeight:600,fontSize:"0.8rem"}}>{type}</td>
//                 <td style={{...S.td,color:C.sage,fontWeight:700}}>{dur}</td>
//                 <td style={{...S.td,fontSize:"0.76rem",color:C.soft}}>{ex}</td>
//                 <td style={S.td}><span style={S.pill(int.includes("High")?C.rose:int.includes("Low")?C.sage:C.gold)}>{int}</span></td>
//                 <td style={{...S.td,fontSize:"0.76rem",fontStyle:"italic",color:C.muted}}>{goal}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </Card>
//       <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"0.85rem"}}>
//         <Card style={{marginBottom:0}}>
//           <div style={{...S.heading,marginBottom:"0.65rem"}}>🌿 Fitness Support Habits</div>
//           {[["💧 Hydration","2.5–3 litres water daily · Electrolytes post-workout"],["🥗 Nutrition","Protein every meal · Minimize processed food · Cook at home"],["😴 Recovery","Sleep 7–8 hrs · Rest days are literally growth days"],["🧘 Breathwork","5 min morning breathwork daily — reduces cortisol dramatically"],["🚶‍♀️ NEAT Movement","Lunch walk · Take stairs · Stand up every hour at office"],["📏 Track Progress","Monthly photos + measurements · Not just scale weight"]].map(([t,d])=>(
//             <div key={t} style={{padding:"0.4rem 0",borderBottom:`1px solid ${C.parchment}`}}>
//               <div style={{fontWeight:600,fontSize:"0.79rem",color:C.plum}}>{t}</div>
//               <div style={{fontSize:"0.75rem",color:C.soft}}>{d}</div>
//             </div>
//           ))}
//         </Card>
//         <Card style={{marginBottom:0}}>
//           <div style={{...S.heading,marginBottom:"0.65rem"}}>🍽️ Daily Nutrition Framework</div>
//           {[["5:30 AM Pre-Workout","Banana or dates if exercising · Else skip and drink water"],["6:45 AM Breakfast","Eggs / oats / poha / upma · High protein · Sustaining energy"],["1:00 PM Lunch","Dal + sabzi + roti/rice + salad · Balanced plate formula"],["3:30 PM Snack","Handful nuts · Fruit · Greek yogurt · Avoid biscuits and chips"],["8:00 PM Dinner","Light protein + cooked vegetables · Avoid heavy carbs at night"],["All Day","Herbal tea · Avoid excess chai/coffee · Limit sugar completely"]].map(([t,m])=>(
//             <div key={t} style={{padding:"0.35rem 0",borderBottom:`1px solid ${C.parchment}`}}>
//               <div style={{fontWeight:600,fontSize:"0.75rem",color:C.gold}}>{t}</div>
//               <div style={{fontSize:"0.75rem",color:C.soft}}>{m}</div>
//             </div>
//           ))}
//         </Card>
//       </div>
//     </div>
//   );
// }

// // ─── SKINCARE ──────────────────────────────────────────────
// function Skincare() {
//   const am = [
//     ["1","Gentle Cleanser","Lukewarm water · 60-second massage","Remove overnight oil build-up"],
//     ["2","Toner","Alcohol-free · Press, don't rub","Balance pH, prep skin for actives"],
//     ["3","Vitamin C Serum","3–4 drops · Press into skin gently","Brighten, antioxidant, even tone"],
//     ["4","Eye Cream","Ring finger · Tap gently around orbital","Dark circles, puffiness, fine lines"],
//     ["5","Moisturizer","Lightweight formula morning","Hydrate and strengthen skin barrier"],
//     ["6","SPF 30–50 (NON-NEGOTIABLE)","Generous amount · Last step always","Sun damage prevention — mandatory"],
//     ["7","Lip Balm with SPF","Apply before any lip colour","Protect and keep lips soft and plump"],
//   ];
//   const pm = [
//     ["1","Makeup Remover / Micellar Water","Remove all makeup completely first","Clean canvas is everything"],
//     ["2","Double Cleanse","Oil cleanser → gentle face wash","Deep clean pores without stripping"],
//     ["3","Exfoliant (Mon / Wed / Fri only)","Chemical AHA or BHA","Cell renewal · Brightness · Anti-acne"],
//     ["4","Hydrating Toner","Press into skin after cleanse","Prep and plump for serum absorption"],
//     ["5","Treatment Serum","Retinol OR Niacinamide (alternate nights)","Anti-aging · Brightening · Pore care"],
//     ["6","Eye Cream (richer formula)","Rich hydrating eye cream at night","Overnight repair around eyes"],
//     ["7","Night Moisturizer or Face Oil","Rich cream or 2–3 drops face oil","Deep overnight barrier repair"],
//     ["8","Lip Treatment","Rich lip butter or lip sleeping mask","Wake up with soft, nourished lips"],
//   ];
//   const weekly = [
//     ["Saturday","Face Sheet Mask","20 min","Deep hydration + instant glow"],
//     ["Saturday","Hair Deep Conditioning Mask","30–60 min","Soft, strong, shiny, healthy hair"],
//     ["Saturday","Body Scrub / Exfoliation","10 min","Smooth, radiant, even skin all over"],
//     ["Sunday","Scalp Oil Treatment","1 hr or overnight","Scalp nourishment · Hair growth"],
//     ["Sunday","Clay or Charcoal Mask (if needed)","10–15 min","Deep pore cleansing, oil control"],
//     ["Any PM","Gua Sha / Face Massage","5–10 min","Lymphatic drainage, lifting, glow"],
//   ];
//   return (
//     <div>
//       <Hdr title="Complete Skincare System" sub="Daily AM/PM routines · Weekly treatments · Monthly maintenance" />
//       <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(380px,1fr))",gap:"0.85rem",marginBottom:"1.25rem"}}>
//         {[[am,"☀️ Morning Skincare",C.gold],[pm,"🌙 Evening Skincare",C.blue]].map(([data,label,col])=>(
//           <Card key={label} style={{marginBottom:0}}>
//             <div style={{...S.heading,color:col,marginBottom:"0.85rem"}}>{label}</div>
//             <table style={S.table}>
//               <thead><tr>{["#","Product","Usage","Purpose"].map(h=><th key={h} style={{...S.th,background:col}}>{h}</th>)}</tr></thead>
//               <tbody>
//                 {data.map(([step,prod,use,purp],i)=>(
//                   <tr key={i} style={{background:i%2===0?"white":C.cream}}>
//                     <td style={{...S.td,fontWeight:700,color:col}}>{step}</td>
//                     <td style={{...S.td,fontWeight:600,fontSize:"0.78rem"}}>{prod}</td>
//                     <td style={{...S.td,fontSize:"0.75rem"}}>{use}</td>
//                     <td style={{...S.td,fontSize:"0.73rem",color:C.muted,fontStyle:"italic"}}>{purp}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </Card>
//         ))}
//       </div>
//       <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
//         <div style={{...S.heading,marginBottom:"0.85rem"}}>🌸 Weekly Skincare Treatments</div>
//         <table style={S.table}>
//           <thead><tr>{["Day","Treatment","Duration","Benefit"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
//           <tbody>
//             {weekly.map(([day,treat,dur,ben],i)=>(
//               <tr key={i} style={{background:i%2===0?"white":C.cream}}>
//                 <td style={{...S.td,fontWeight:700,color:C.rose}}>{day}</td>
//                 <td style={{...S.td,fontWeight:500,fontSize:"0.8rem"}}>{treat}</td>
//                 <td style={{...S.td,color:C.sage,fontWeight:600}}>{dur}</td>
//                 <td style={{...S.td,fontSize:"0.76rem",fontStyle:"italic",color:C.muted}}>{ben}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </Card>
//       <Card>
//         <div style={{...S.heading,marginBottom:"0.65rem"}}>💅 Monthly Beauty Maintenance Checklist</div>
//         <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:"0.45rem"}}>
//           {["Professional facial or deep steam treatment","Full body exfoliation + moisturizing treatment","Scalp treatment for hair health","Eyebrow threading / shaping / tinting","Face / upper lip waxing","Nail manicure (hands)","Pedicure + foot care","Eyelash treatment if applicable","Review and restock skincare products","Analyse skin for seasonal changes"].map(item=>(
//             <div key={item} style={{fontSize:"0.79rem",padding:"0.35rem 0.55rem",background:C.cream,borderRadius:"4px",color:C.soft}}>
//               ☐ {item}
//             </div>
//           ))}
//         </div>
//       </Card>
//     </div>
//   );
// }

// // ─── FINANCIAL ──────────────────────────────────────────────
// function Financial() {
//   const budget = [
//     ["Needs — Rent, Food, Transport, Bills","50%",C.blue],
//     ["Emergency Fund — Build to 6 months expenses","10%",C.sage],
//     ["Savings — Short-term goals (travel, electronics)","10%",C.gold],
//     ["Investments — SIP, mutual funds, gold, equity","10%",C.plum],
//     ["Self-Development — Courses, books, certifications","10%",C.rose],
//     ["Beauty & Self-Care","5%",C.blush],
//     ["Fun & Experiences — Self-dates, outings, celebrations","5%",C.lilac],
//   ];
//   return (
//     <div>
//       <Hdr title="Financial Management System" sub="Build wealth intelligently while living beautifully and abundantly" />
//       <Card style={{marginBottom:"1.25rem"}}>
//         <div style={{...S.heading,marginBottom:"0.85rem"}}>💰 Budget Allocation Framework</div>
//         {budget.map(([cat,pct,col])=>(
//           <div key={cat} style={{display:"flex",alignItems:"center",gap:"0.85rem",marginBottom:"0.55rem"}}>
//             <div style={{width:"8px",height:"8px",borderRadius:"50%",background:col,flexShrink:0}}/>
//             <div style={{flex:1,fontSize:"0.8rem",color:C.soft}}>{cat}</div>
//             <div style={{fontWeight:700,color:col,fontSize:"0.88rem",width:"35px",textAlign:"right"}}>{pct}</div>
//             <div style={{height:"8px",width:`${parseInt(pct)*2.5}px`,background:col,borderRadius:"4px",opacity:0.55,flexShrink:0}}/>
//           </div>
//         ))}
//       </Card>
//       <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:"0.85rem",marginBottom:"1.25rem"}}>
//         {[
//           ["🌅 Daily (5 min)",["Track every expense in app or notebook","Check if spending was intentional today","Log bank balance once","Note any unexpected expenses"]],
//           ["📅 Weekly Sunday (30 min)",["Reconcile weekly spending vs budget","Confirm savings contribution made","Plan next week variable expenses","Cancel any unused subscriptions","Celebrate staying within budget"]],
//           ["🗓 Monthly (1 hour)",["Full budget vs actual analysis","Transfer to savings and investment","Review goal progress honestly","Read one financial article or chapter","Plan next month big expenses","Explore income growth opportunities"]],
//         ].map(([title,items])=>(
//           <Card key={title} style={{borderTop:`3px solid ${C.gold}`,marginBottom:0}}>
//             <div style={{...S.heading,marginBottom:"0.65rem"}}>{title}</div>
//             {items.map(item=><div key={item} style={{fontSize:"0.78rem",padding:"0.28rem 0",borderBottom:`1px solid ${C.parchment}`,color:C.soft}}>☐ {item}</div>)}
//           </Card>
//         ))}
//       </div>
//       <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"0.85rem"}}>
//         <Card style={{marginBottom:0}}>
//           <div style={{...S.heading,marginBottom:"0.65rem"}}>📊 Financial Goals Timeline</div>
//           {[["0–3 Months","Build 1-month emergency fund · Track all expenses · Pay off small debts"],["3–12 Months","6-month emergency fund · Start SIP · Fund first certification"],["1–3 Years","Grow investment portfolio · Save for travel · Strategy for salary increase"],["3–5 Years","Meaningful investment corpus · Financial independence foundation · Asset planning"]].map(([t,d])=>(
//             <div key={t} style={{padding:"0.45rem 0",borderBottom:`1px solid ${C.parchment}`}}>
//               <div style={{fontWeight:600,fontSize:"0.79rem",color:C.plum}}>{t}</div>
//               <div style={{fontSize:"0.76rem",color:C.soft}}>{d}</div>
//             </div>
//           ))}
//         </Card>
//         <Card style={{marginBottom:0}}>
//           <div style={{...S.heading,marginBottom:"0.65rem"}}>💡 Smart Financial Habits</div>
//           {[["Expense Tracking App","Walnut / Spendee / Money Manager — use daily"],["Invest Early, Invest Small","₹500/month SIP started today beats ₹5000 started later"],["No Impulse Rule","24-hour pause before any non-essential purchase"],["No-Spend Days","Target 3–5 days per week with zero discretionary spend"],["Salary Day Rule","Transfer savings and investment on same day as salary"],["Commute Finance","Listen to personal finance podcast once per week"]].map(([t,d])=>(
//             <div key={t} style={{padding:"0.35rem 0",borderBottom:`1px solid ${C.parchment}`}}>
//               <div style={{fontWeight:600,fontSize:"0.76rem",color:C.gold}}>{t}</div>
//               <div style={{fontSize:"0.75rem",color:C.soft}}>{d}</div>
//             </div>
//           ))}
//         </Card>
//       </div>
//     </div>
//   );
// }

// // ─── HVW FRAMEWORK ──────────────────────────────────────────
// function HVW() {
//   const pillars = [
//     { n:"01", t:"Physical Elegance", col:C.rose, habits:["Stand tall — posture is your silent power","Dress intentionally every single day","Grooming is respect for yourself and others","Move with purpose, grace, and quiet confidence"], actions:["Plan outfits every Sunday for the week","Monthly wardrobe audit and refresh","Invest in 5 timeless professional pieces","Study colour theory and personal style"] },
//     { n:"02", t:"Communication Mastery", col:C.blue, habits:["Speak clearly, slowly, and with conviction","Listen completely — resist urge to interrupt","Eliminate filler words: um, like, you know","Write professionally in every single message"], actions:["Record your voice for 5 min weekly and review","Practice articulating ideas out loud daily","Read one communication book per quarter","Mirror speakers you deeply admire"] },
//     { n:"03", t:"Professional Reputation", col:C.plum, habits:["Always deliver on every commitment","Be the most prepared in every meeting","Build genuine relationships, not just contacts","Take ownership — never pass blame"], actions:["Update LinkedIn profile every month","Volunteer to present in team meetings","Build deep expertise in one niche at a time","Identify stretch assignments to raise your hand for"] },
//     { n:"04", t:"Emotional Intelligence", col:C.lilac, habits:["Name emotions before reacting to them","Practice empathy in every interaction","Manage stress privately, present calmly","Journal to process, not to suppress"], actions:["Read one EQ book this year","Take 3 breaths before responding in conflict","Weekly emotional check-in with yourself","Identify your triggers and create response plans"] },
//     { n:"05", t:"Financial Intelligence", col:C.gold, habits:["Know your numbers at all times","Save before you spend — always, non-negotiably","Invest consistently, even tiny amounts","Spend on experiences and growth, not status"], actions:["Daily 5-min expense tracking ritual","Monthly financial review with honest analysis","Read one personal finance book per quarter","Start your first investment this month"] },
//     { n:"06", t:"Continuous Learning", col:C.sage, habits:["Dedicate minimum 1 hr daily to growth","Read 30+ minutes every single day","Apply new knowledge at work immediately","Actively seek feedback and implement it"], actions:["12-month study roadmap — follow it weekly","Target one certification every 6 months","Use commute time for professional content","Build a personal knowledge library/notes system"] },
//     { n:"07", t:"Leadership Presence", col:C.tan, habits:["Lead with solutions — never complaints","Be decisive when situations call for it","Support and lift others around you","Hold firm, kind, professional boundaries"], actions:["Lead one project or initiative per quarter","Practice presenting ideas with full confidence","Study one leadership biography per year","Mentor someone junior when opportunity arises"] },
//     { n:"08", t:"Feminine Joy & Energy", col:C.blush, habits:["Protect your joy — it is not a reward","Dance, create, play without any guilt","Build beauty and softness into daily life","Receive compliments graciously and warmly"], actions:["Non-negotiable self-date every weekend","Dance practice at least 3x per week","Maintain 2+ active joyful hobbies","Celebrate yourself — loudly and unapologetically"] },
//     { n:"09", t:"Personal Brand & Network", col:C.plum, habits:["Be consistent in your professional image","Show up on LinkedIn and in your industry","Build real relationships, not shallow contacts","Be known for expertise AND warmth equally"], actions:["One LinkedIn post per week minimum","Connect with 3 new professionals each month","Attend one industry event per quarter","Build a mentoring relationship with 2 people"] },
//     { n:"10", t:"Mental & Spiritual Wellness", col:C.blue, habits:["Start each day with deliberate intention","Protect your peace fiercely and unapologetically","Daily gratitude — non-negotiable always","Rest without guilt; recovery is strength"], actions:["5-min morning meditation or intention-setting","Evening journaling ritual every single night","Weekly digital detox window on weekends","Monthly vision board and goal review session"] },
//   ];
//   const [sel, setSel] = useState(0);
//   const p = pillars[sel];
//   return (
//     <div>
//       <Hdr title="High-Value Woman Framework" sub="10 pillars of becoming your most powerful, elegant, and fulfilled self" />
//       <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",gap:"0.5rem",marginBottom:"1.25rem"}}>
//         {pillars.map((pl,i)=>(
//           <button key={i} onClick={()=>setSel(i)} style={{padding:"0.65rem",borderRadius:"6px",border:`2px solid ${sel===i?pl.col:C.parchment}`,cursor:"pointer",background:sel===i?pl.col:"white",color:sel===i?"white":pl.col,fontFamily:"'Jost',sans-serif",fontSize:"0.72rem",fontWeight:600,textAlign:"left",transition:"all 0.2s",lineHeight:1.35}}>
//             <div style={{fontSize:"0.9rem",marginBottom:"0.2rem"}}>{pl.n}</div>
//             <div>{pl.t}</div>
//           </button>
//         ))}
//       </div>
//       <Card style={{borderLeft:`5px solid ${p.col}`}}>
//         <div style={{display:"flex",alignItems:"flex-start",gap:"1rem",marginBottom:"1rem"}}>
//           <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"2.8rem",fontWeight:300,color:p.col,opacity:0.3,lineHeight:1}}>{p.n}</div>
//           <div style={{flex:1}}>
//             <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.35rem",color:p.col,fontWeight:600,marginBottom:"0.3rem"}}>{p.t}</h3>
//             <div style={{height:"2px",background:`linear-gradient(to right,${p.col},transparent)`,width:"80%"}}/>
//           </div>
//         </div>
//         <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"}}>
//           {[["Daily Habits",p.habits,"✦"],["Action Items",p.actions,"☐"]].map(([label,items,icon])=>(
//             <div key={label}>
//               <div style={{fontSize:"0.68rem",letterSpacing:"0.15em",textTransform:"uppercase",color:C.muted,marginBottom:"0.65rem"}}>{label}</div>
//               {items.map(h=><div key={h} style={{padding:"0.35rem 0",borderBottom:`1px solid ${C.parchment}`,fontSize:"0.79rem",color:C.soft}}>{icon} {h}</div>)}
//             </div>
//           ))}
//         </div>
//       </Card>
//     </div>
//   );
// }

// // ─── HABIT TRACKER ──────────────────────────────────────────
// function HabitTracker() {
//   const groups = [
//     { cat:"🌅 Morning Rituals", col:C.gold, items:["Wake by 5:30 AM","Drank 500ml water","Morning exercise done","AM skincare complete","Healthy breakfast","Left on time"] },
//     { cat:"💪 Fitness & Body", col:C.sage, items:["Exercise session done","Lunch walk","3L water intake","Vitamins / supplements"] },
//     { cat:"✨ Skincare & Beauty", col:C.rose, items:["AM skincare","PM skincare","SPF applied","Lip care"] },
//     { cat:"📚 Learning & Career", col:C.blue, items:["Study Block 1 (30 min)","Study Block 2 (40 min)","Commute learning","Applied skill at work"] },
//     { cat:"💰 Financial Habits", col:C.gold, items:["Tracked all expenses","No impulse purchase","Stayed within budget"] },
//     { cat:"🧠 Mindset & Wellbeing", col:C.lilac, items:["Morning affirmations","Gratitude listed","Evening journal","Read 30+ min"] },
//     { cat:"👑 High-Value Habits", col:C.plum, items:["Elegant outfit / groomed","Good posture practised","Communicated confidently","One HVW action taken"] },
//     { cat:"🌙 Evening Rituals", col:"#7D9BB0", items:["Family / connection time","PM skincare done","Next day planned","Asleep by 10:30 PM"] },
//   ];
//   const days31 = Array.from({length:31},(_,i)=>i+1);
//   return (
//     <div>
//       <Hdr title="Monthly Habit Tracker" sub="31-day tracker — mark daily for visual accountability and momentum" />
//       {groups.map(({cat,col,items})=>(
//         <Card key={cat} style={{marginBottom:"0.85rem",overflowX:"auto"}}>
//           <div style={{fontSize:"0.69rem",letterSpacing:"0.15em",textTransform:"uppercase",color:col,fontWeight:700,marginBottom:"0.65rem"}}>◆ {cat}</div>
//           <table style={{...S.table,tableLayout:"auto"}}>
//             <thead>
//               <tr>
//                 <th style={{...S.th,background:col,minWidth:"155px"}}>Habit</th>
//                 {days31.map(d=><th key={d} style={{...S.th,background:col,textAlign:"center",padding:"0.35rem 0.1rem",minWidth:"20px",fontSize:"0.62rem"}}>{d}</th>)}
//               </tr>
//             </thead>
//             <tbody>
//               {items.map((habit,hi)=>(
//                 <tr key={hi} style={{background:hi%2===0?"white":C.cream}}>
//                   <td style={{...S.td,fontSize:"0.76rem",whiteSpace:"nowrap"}}>{habit}</td>
//                   {days31.map(d=>(
//                     <td key={d} style={{...S.td,textAlign:"center",padding:"0.35rem 0.05rem"}}>
//                       <div style={{width:"14px",height:"14px",border:`1px solid ${col}44`,borderRadius:"2px",margin:"0 auto"}}/>
//                     </td>
//                   ))}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </Card>
//       ))}
//       <Card style={{background:`linear-gradient(135deg,${C.plum},#9B5080)`,color:"white"}}>
//         <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.2rem",marginBottom:"0.75rem",fontWeight:600}}>💌 Your Daily Affirmations</div>
//         <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"0.5rem"}}>
//           {["I am disciplined, elegant, and always becoming more.","My consistency today builds my empire tomorrow.","I show up professionally, confidently, and with grace.","I am worthy of every goal I am working toward.","My body is strong. My mind is sharp. My spirit is calm.","I invest in myself every single day without apology."].map((aff,i)=>(
//             <div key={i} style={{fontSize:"0.79rem",padding:"0.5rem 0.7rem",background:"rgba(255,255,255,0.15)",borderRadius:"4px",fontStyle:"italic",lineHeight:1.5}}>"{aff}"</div>
//           ))}
//         </div>
//       </Card>
//     </div>
//   );
// }

// // ─── MAIN APP ──────────────────────────────────────────────
// export default function App() {
//   const [tab, setTab] = useState(0);
//   const tabs = [
//     ["📋","Overview"],["🌅","Weekday"],["🌞","Weekend"],["📅","Weekly Plan"],
//     ["🗓","Monthly Plan"],["📚","Study Plan"],["💪","Fitness"],
//     ["✨","Skincare"],["💰","Finance"],["👑","HVW Framework"],["✅","Habit Tracker"]
//   ];
//   const views = [Overview, Weekday, Weekend, WeeklyPlan, MonthlyPlan, StudyPlan, Fitness, Skincare, Financial, HVW, HabitTracker];
//   const View = views[tab];
//   return (
//     <div style={{fontFamily:"'Jost',sans-serif",background:C.cream,minHeight:"100vh",color:C.charcoal}}>
//       <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
//       <header style={{background:`linear-gradient(135deg,${C.plum} 0%,#9B5080 100%)`,padding:"2rem 1.5rem",textAlign:"center",color:"white"}}>
//         <div style={{fontSize:"0.68rem",letterSpacing:"0.25em",textTransform:"uppercase",opacity:0.7,marginBottom:"0.5rem"}}>The Complete Lifestyle System</div>
//         <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(1.6rem,4vw,2.4rem)",fontWeight:300,letterSpacing:"0.08em",margin:"0 0 0.5rem"}}>
//           The High-Value Woman's Life Planner
//         </h1>
//         <p style={{fontSize:"0.8rem",letterSpacing:"0.12em",opacity:0.8,fontWeight:300}}>
//           Civil Engineer · Billing Engineer · Future Contracts & Project Controls Leader
//         </p>
//         <div style={{display:"flex",gap:"0.75rem",justifyContent:"center",marginTop:"1rem",flexWrap:"wrap"}}>
//           {["Office: 10 AM – 7 PM","Travel: 8:45–9:30 AM & 7:00–7:45 PM","Personal Time: Pre-8:45 AM & Post-7:45 PM"].map(info=>(
//             <span key={info} style={{fontSize:"0.7rem",background:"rgba(255,255,255,0.15)",padding:"0.25rem 0.7rem",borderRadius:"20px",letterSpacing:"0.04em"}}>{info}</span>
//           ))}
//         </div>
//       </header>
//       <nav style={{background:C.parchment,borderBottom:`2px solid ${C.gold}`,overflowX:"auto",display:"flex",whiteSpace:"nowrap"}}>
//         {tabs.map(([icon,label],i)=>(
//           <button key={i} onClick={()=>setTab(i)} style={{padding:"0.65rem 0.85rem",border:"none",cursor:"pointer",fontSize:"0.72rem",fontFamily:"'Jost',sans-serif",fontWeight:tab===i?700:400,background:tab===i?C.plum:"transparent",color:tab===i?"white":C.plum,letterSpacing:"0.04em",transition:"all 0.18s",whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:"0.3rem"}}>
//             <span>{icon}</span><span>{label}</span>
//           </button>
//         ))}
//       </nav>
//       <main style={{padding:"1.5rem",maxWidth:"1280px",margin:"0 auto"}}>
//         <View/>
//       </main>
//       <footer style={{background:C.plum,color:"white",textAlign:"center",padding:"1rem",fontSize:"0.72rem",opacity:0.9,letterSpacing:"0.08em"}}>
//         Your journey to becoming your highest self starts with the next 24 hours. Begin today. ✦
//       </footer>
//     </div>
//   );
// }
import { useState } from "react";

const C = {
  plum: "#7D3C5E", gold: "#C9943A", rose: "#C4788A", sage: "#6B8F71",
  blue: "#5B7FA6", cream: "#FAF7F2", parchment: "#F0E6D3",
  charcoal: "#2D2424", muted: "#9B7B6B", soft: "#5B4B4B",
  lilac: "#9B8BB0", blush: "#D4A0B5", tan: "#8B7355"
};

const CAT_COLORS = {
  "Wake Up": C.gold, "Exercise": C.sage, "Self-Care": C.rose,
  "Nutrition": "#7A9E82", "Commute": C.lilac, "Work": C.blue,
  "Learning": C.gold, "Personal Dev": C.rose, "Me Time": C.blush,
  "Family": C.tan, "Rest": "#7D9BB0"
};

const S = {
  title: { fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", fontWeight: 600, color: C.plum, marginBottom: "0.4rem" },
  sub: { fontSize: "0.78rem", color: C.muted, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1rem" },
  divider: { height: "2px", background: `linear-gradient(to right, ${C.gold}, transparent)`, margin: "0.75rem 0 1.5rem" },
  card: { background: "white", borderRadius: "8px", padding: "1.25rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: "1.25rem" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.82rem" },
  th: { background: C.plum, color: "white", padding: "0.55rem 0.85rem", textAlign: "left", fontFamily: "'Jost',sans-serif", fontWeight: 500, fontSize: "0.7rem", letterSpacing: "0.09em", textTransform: "uppercase" },
  td: { padding: "0.55rem 0.85rem", borderBottom: `1px solid ${C.parchment}`, verticalAlign: "top" },
  pill: (color) => ({ display: "inline-block", padding: "0.18rem 0.55rem", borderRadius: "20px", fontSize: "0.68rem", fontWeight: 600, background: color + "22", color, letterSpacing: "0.04em", whiteSpace: "nowrap" }),
  heading: { fontFamily: "'Cormorant Garamond',serif", fontSize: "1.05rem", fontWeight: 600, color: C.plum, marginBottom: "0.5rem" },
};

const Badge = ({ cat }) => <span style={S.pill(CAT_COLORS[cat] || "#888")}>{cat}</span>;
const Hdr = ({ title, sub }) => (
  <div style={{ marginBottom: "1.25rem" }}>
    <h2 style={S.title}>{title}</h2>
    <p style={S.sub}>{sub}</p>
    <div style={S.divider} />
  </div>
);
const Card = ({ children, style = {} }) => <div style={{ ...S.card, ...style }}>{children}</div>;

// ─── OVERVIEW ──────────────────────────────────────────────
function Overview() {
  const pillars = [
    { icon: "💪", t: "Physical Vitality", d: "7-8 hrs sleep · Daily movement · Nourishing meals · Skincare & grooming" },
    { icon: "🧠", t: "Mental Mastery", d: "Stress management · Journaling · Breathwork · Positive mindset daily" },
    { icon: "📚", t: "Career Excellence", d: "10 hrs/week study · Certifications · Networking · Skill application" },
    { icon: "💰", t: "Financial Intelligence", d: "Budget · Save · Invest · Daily tracking · Build real wealth" },
    { icon: "👑", t: "Elegant Confidence", d: "Grooming · Posture · Communication · Personal brand mastery" },
    { icon: "🌸", t: "Feminine Joy", d: "Dance · Creativity · Self-dates · Music · Deep relationships" },
  ];
  const blocks = [
    { b: "5:30 – 8:45 AM", l: "Power Morning Block", d: "Exercise · Study Block 1 · Skincare · Breakfast · Get Ready", col: C.gold },
    { b: "8:45 – 9:30 AM", l: "Morning Commute", d: "Audio learning · Podcasts · Career content · No mindless scroll", col: C.lilac },
    { b: "10:00 AM – 7:00 PM", l: "Career Mode", d: "Office work · Lunch break walk · Apply skills · Professional presence", col: C.blue },
    { b: "7:00 – 7:45 PM", l: "Evening Commute", d: "Decompress · Light music · Positive audio · Mental transition home", col: C.lilac },
    { b: "7:45 – 10:30 PM", l: "Evening Ritual Block", d: "Dinner · Family · Study Block 2 · Me Time · Skincare · Journal", col: C.rose },
    { b: "10:30 PM – 5:30 AM", l: "Restorative Sleep", d: "7 hours of deep, uninterrupted sleep — your ultimate superpower", col: "#7D9BB0" },
  ];
  return (
    <div>
      <Hdr title="Your High-Value Life System" sub="A sustainable framework for your most powerful, elegant, fulfilled self" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: "0.85rem", marginBottom: "1.5rem" }}>
        {pillars.map(p => (
          <Card key={p.t} style={{ borderLeft: `3px solid ${C.gold}`, marginBottom: 0 }}>
            <div style={{ fontSize: "1.4rem", marginBottom: "0.35rem" }}>{p.icon}</div>
            <div style={{ ...S.heading, marginBottom: "0.25rem" }}>{p.t}</div>
            <p style={{ fontSize: "0.79rem", color: C.soft, lineHeight: 1.65 }}>{p.d}</p>
          </Card>
        ))}
      </div>
      <Card>
        <div style={{ ...S.heading, marginBottom: "1rem" }}>Daily Time Architecture</div>
        {blocks.map(b => (
          <div key={b.b} style={{ display: "flex", gap: "1rem", alignItems: "flex-start", marginBottom: "0.65rem", padding: "0.65rem", background: C.cream, borderRadius: "6px", borderLeft: `4px solid ${b.col}` }}>
            <div style={{ minWidth: "150px" }}>
              <div style={{ fontWeight: 700, fontSize: "0.78rem", color: b.col }}>{b.b}</div>
              <div style={{ fontSize: "0.78rem", fontWeight: 600, color: C.charcoal }}>{b.l}</div>
            </div>
            <div style={{ fontSize: "0.78rem", color: C.soft }}>{b.d}</div>
          </div>
        ))}
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "0.85rem" }}>
        {[["🌙","7–8 hrs","Nightly Sleep"],["📖","~10 hrs","Weekly Study"],["🏃‍♀️","5–6 days","Weekly Fitness"],["🎧","1.5 hrs","Daily Learning"]].map(([icon,val,lab]) => (
          <Card key={lab} style={{ textAlign: "center", padding: "1rem", marginBottom: 0 }}>
            <div style={{ fontSize: "1.4rem" }}>{icon}</div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.7rem", color: C.plum, fontWeight: 600 }}>{val}</div>
            <div style={{ fontSize: "0.7rem", color: C.muted, textTransform: "uppercase", letterSpacing: "0.1em" }}>{lab}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── WEEKDAY ──────────────────────────────────────────────
function Weekday() {
  const rows = [
    ["5:30 AM","10 min","Wake Up Ritual","Wake Up","500ml warm water with lemon · 3 deep breaths · Set daily intention · Quick gratitude"],
    ["5:40 AM","40 min","Exercise","Exercise","Mon/Wed/Fri: Strength + HIIT · Tue/Thu: Yoga/Walk · See Fitness tab for full plan"],
    ["6:20 AM","25 min","Shower + Morning Skincare","Self-Care","Cold rinse finish · Full AM skincare routine (cleanser → toner → Vit C → SPF)"],
    ["6:45 AM","25 min","Nourishing Breakfast","Nutrition","Protein + complex carbs + healthy fats · Vitamins · Green tea or warm water"],
    ["7:10 AM","30 min","Study Block 1","Learning","Career study: rotate subjects per monthly plan · Focused reading or practice problems"],
    ["7:40 AM","40 min","Get Ready — Look Elegant","Self-Care","Hair styled · Professional outfit (planned Sunday) · Light makeup · Put-together look"],
    ["8:20 AM","15 min","Pack + Morning Mindset","Personal Dev","Bag ready · Review top 3 daily priorities · 5 affirmations · One powerful intention"],
    ["8:35 AM","10 min","Leave for Office","Commute","Leave on time · Calm, unhurried departure · Professional energy from the first step"],
    ["8:45 AM","45 min","Morning Commute","Commute","Audio learning: career podcast / audiobook / communication skills · No mindless scrolling"],
    ["9:30 AM","30 min","Arrive + Day Planning","Work","Settle in · Review schedule · Prioritize tasks · Set professional tone for the day"],
    ["10:00 AM","3 hrs","Deep Work Block 1","Work","Billing, contractor coordination, BOQ, measurements · Full professional focus"],
    ["1:00 PM","20 min","Healthy Lunch","Nutrition","Home-packed or nutritious meal · Away from desk · Eat mindfully, not rushed"],
    ["1:20 PM","15 min","Lunch Walk","Exercise","Walk around site/office compound · Fresh air · Mental reset · 1,000+ steps"],
    ["1:35 PM","25 min","Lunch: Read / Plan / Track","Learning","10 pages of book OR review study notes · Log today's expenses · 5 min breathing"],
    ["2:00 PM","5 hrs","Deep Work Block 2","Work","Afternoon meetings, vendor calls, documentation, billing finalization · Stay professional"],
    ["7:00 PM","45 min","Evening Commute","Commute","Decompress mode · Light music · Positive audio · Avoid heavy news or stress triggers"],
    ["7:45 PM","20 min","Home Reset","Self-Care","Change clothes · Freshen face · Drink water · 5-min body stretch · Mental work exit"],
    ["8:05 PM","45 min","Dinner + Family Time","Family","Healthy home meal · Quality connection · No phones at table · Gratitude out loud"],
    ["8:50 PM","40 min","Study Block 2","Learning","Career development · Alternate: video course / practice / reading · Deep, focused work"],
    ["9:30 PM","30 min","Me Time","Me Time","Dance · Music · Hobby · Creative work · Fiction reading · Pure joy, no agenda"],
    ["10:00 PM","15 min","Night Skincare","Self-Care","Full PM skincare routine · Hair care if needed · Feel pampered, not rushed"],
    ["10:15 PM","15 min","Journal + Next Day Plan","Personal Dev","3 wins today · 1 lesson · Plan tomorrow's top 3 · Gratitude · Release the day"],
    ["10:30 PM","7 hrs","SLEEP","Rest","No screens after 10:15 · Dark cool room · Quality over quantity · Your greatest asset"],
  ];
  return (
    <div>
      <Hdr title="Weekday Master Schedule" sub="Monday – Friday · Wake 5:30 AM · Sleep 10:30 PM · 7 Hours Restorative Rest" />
      <Card style={{ overflowX: "auto" }}>
        <table style={S.table}>
          <thead><tr>{["Time","Duration","Activity","Category","Details & Notes"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map(([time,dur,act,cat,note],i) => (
              <tr key={i} style={{ background: i%2===0?"white":C.cream }}>
                <td style={{...S.td,fontWeight:700,color:C.plum,whiteSpace:"nowrap"}}>{time}</td>
                <td style={{...S.td,whiteSpace:"nowrap",fontSize:"0.75rem",color:C.muted}}>{dur}</td>
                <td style={{...S.td,fontWeight:500}}>{act}</td>
                <td style={S.td}><Badge cat={cat}/></td>
                <td style={{...S.td,fontSize:"0.76rem",color:C.soft,lineHeight:1.55}}>{note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:"0.85rem"}}>
        {[
          ["⚡ Morning Non-Negotiables",C.gold,["500ml water upon waking","Daily movement — zero exceptions","Breakfast before 7:30 AM","Leave by 8:35 AM sharp","SPF every morning always"]],
          ["🌙 Evening Non-Negotiables",C.rose,["Complete PM skincare every night","Study minimum 40 min","10+ min of joy or Me Time","Journal before sleep","In bed by 10:30 PM"]],
          ["🎧 Commute Learning Rotation",C.blue,["Mon: Communication podcast","Tue: Leadership audiobook","Wed: Construction industry news","Thu: Finance / investing content","Fri: Motivation or mindset"]],
        ].map(([title,col,items])=>(
          <Card key={title} style={{borderTop:`3px solid ${col}`,marginBottom:0}}>
            <div style={{...S.heading,color:col,marginBottom:"0.65rem"}}>{title}</div>
            {items.map(item=><div key={item} style={{fontSize:"0.78rem",padding:"0.3rem 0",borderBottom:`1px solid ${C.parchment}`,color:C.soft}}>✓ {item}</div>)}
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── WEEKEND ──────────────────────────────────────────────
function Weekend() {
  const [day, setDay] = useState("sat");
  const sat = [
    ["6:30 AM","15 min","Gentle Wake + Hydration","Wake Up","No alarm rush · Warm lemon water · Full body stretch · Morning gratitude"],
    ["6:45 AM","60 min","Extended Workout","Exercise","Full body strength OR long walk / jog · Enjoy the extra time and energy"],
    ["7:45 AM","45 min","Weekly Treatment + Shower","Self-Care","Hair mask + face treatment · Exfoliation · Body scrub · See Skincare tab"],
    ["8:30 AM","45 min","Leisurely Breakfast","Nutrition","Nutritious special breakfast · Enjoy slowly · Meal prep if time allows"],
    ["9:15 AM","2 hrs","Deep Study Block 1","Learning","Primary subject of the month · No interruptions · Pomodoro technique"],
    ["11:15 AM","45 min","Creative / Hobby Time","Me Time","Dance practice · Writing · Art · Any creative pursuit · Pure enjoyment"],
    ["12:00 PM","60 min","Lunch + Family / Friends","Family","Healthy lunch · Quality connection · Real conversations · Rest mentally"],
    ["1:00 PM","90 min","Life Admin + Errands","Personal Dev","Grocery · Banking · Wardrobe · Personal admin · Organize your space"],
    ["2:30 PM","90 min","Study Block 2 / Online Course","Learning","Second subject · Course videos · Excel/Power BI · Practice problems"],
    ["4:00 PM","60 min","Self-Date / Personal Joy","Me Time","Café · Nature walk · Museum · Window shopping · Solo joy experience"],
    ["5:00 PM","60 min","Social / Networking","Personal Dev","Call mentor or friend · LinkedIn · Events · Build genuine relationships"],
    ["6:00 PM","90 min","Dinner + Connection","Family","Special weekend meal · Family or friends · No phones · Full presence"],
    ["7:30 PM","60 min","Weekly Review + Planning","Personal Dev","Review goals · Habit tracker · Plan next week · Financial check · Intentions"],
    ["8:30 PM","20 min","Night Skincare + Grooming","Self-Care","Full routine · Nails · Body lotion · Feminine grooming rituals · Self-love"],
    ["8:50 PM","40 min","Wind Down Entertainment","Rest","Calming show · Music · Light reading · Nothing heavy or work-related"],
    ["9:30 PM","30 min","Journal + Visualization","Personal Dev","Week reflection · Gratitude · Visualize next week success · Release stress"],
    ["10:00 PM","—","SLEEP","Rest","8 hours rest · Wake at 6:30 AM · Fully recharge for the week ahead"],
  ];
  const sun = [
    ["7:00 AM","15 min","Slow Morning Ritual","Wake Up","Gentle start · Meditation 5 min · Set weekly intention · Gratitude practice"],
    ["7:15 AM","60 min","Mindful Movement","Exercise","Yoga · Stretching · Light jog · Dance · Focus on feeling good in your body"],
    ["8:15 AM","30 min","Shower + Full Skincare","Self-Care","Refreshing shower · Sunday face treatment · Hair oiling or treatment"],
    ["8:45 AM","45 min","Special Breakfast + Week Review","Nutrition","Nourishing special breakfast · Review goals for the week coming"],
    ["9:30 AM","90 min","Deep Study / Skill Building","Learning","Business communication · Negotiation · Leadership · Certification work"],
    ["11:00 AM","60 min","Reading + Personal Development","Personal Dev","Non-fiction: finance / leadership / biography · 40–50 pages minimum"],
    ["12:00 PM","60 min","Family Lunch + Rest","Family","Sunday family meal · Quality connection · Emotional recharge · Laugh"],
    ["1:00 PM","90 min","Rest / Nap","Rest","Guilt-free rest · Nap if needed · Body and mind recovery · Honour this"],
    ["2:30 PM","60 min","Meal Prep for the Week","Nutrition","Prep weekday lunches · Batch cook proteins · Cut veg · Plan week meals"],
    ["3:30 PM","60 min","Hobby / Dance / Creative","Me Time","Pure joy activity · No productivity agenda · Just enjoy being yourself"],
    ["4:30 PM","60 min","Personal Branding Work","Personal Dev","LinkedIn post · Portfolio update · Professional profile · Outreach messages"],
    ["5:30 PM","60 min","Evening Walk + Fresh Air","Exercise","Outdoor walk · Nature · Light movement · Uplifting music or podcast"],
    ["6:30 PM","90 min","Dinner + Light Entertainment","Family","Healthy dinner · TV · Movie · Relaxed cozy evening at home"],
    ["8:00 PM","30 min","Week Prep + Outfit Planning","Personal Dev","5 work outfits planned · Bag ready · Morning items set · Meals planned"],
    ["8:30 PM","30 min","Night Skincare + Beauty","Self-Care","Full routine · Overnight mask if desired · Hair oiling · Feel pampered"],
    ["9:00 PM","60 min","Reading + Wind Down","Rest","Fiction or light non-fiction · Candle or dim light · Peaceful and calm"],
    ["10:00 PM","30 min","Journal + Monday Visualization","Personal Dev","Intentions for the week · Affirmations · Visualize Monday success"],
    ["10:30 PM","—","SLEEP","Rest","Early Sunday sleep = powerful Monday · 7-8 hours rest · Non-negotiable"],
  ];
  return (
    <div>
      <Hdr title="Weekend Schedule" sub="Saturday & Sunday · More rest, deeper study, joy, recovery & life admin" />
      <div style={{display:"flex",gap:"0.5rem",marginBottom:"1.25rem"}}>
        {[["sat","Saturday"],["sun","Sunday"]].map(([val,lab])=>(
          <button key={val} onClick={()=>setDay(val)} style={{padding:"0.5rem 1.5rem",borderRadius:"4px",border:"none",cursor:"pointer",background:day===val?C.plum:C.parchment,color:day===val?"white":C.plum,fontFamily:"'Jost',sans-serif",fontWeight:600,fontSize:"0.83rem"}}>
            {lab}
          </button>
        ))}
      </div>
      <Card style={{overflowX:"auto"}}>
        <table style={S.table}>
          <thead><tr>{["Time","Duration","Activity","Category","Notes"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {(day==="sat"?sat:sun).map(([time,dur,act,cat,note],i)=>(
              <tr key={i} style={{background:i%2===0?"white":C.cream}}>
                <td style={{...S.td,fontWeight:700,color:C.plum,whiteSpace:"nowrap"}}>{time}</td>
                <td style={{...S.td,whiteSpace:"nowrap",fontSize:"0.75rem",color:C.muted}}>{dur}</td>
                <td style={{...S.td,fontWeight:500}}>{act}</td>
                <td style={S.td}><Badge cat={cat}/></td>
                <td style={{...S.td,fontSize:"0.76rem",color:C.soft,lineHeight:1.55}}>{note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card style={{background:C.cream,borderLeft:`4px solid ${C.gold}`}}>
        <div style={{...S.heading,marginBottom:"0.65rem"}}>💡 Weekend Balance Principles</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"0.5rem"}}>
          {["Rest is productive — honour it without guilt","Minimum 3.5 hours of study both days combined","One self-date experience every single weekend","Meaningful family time — not just shared space","Sunday meal prep = weekday stress eliminated","Sunday evening routine = powerful Monday launch"].map(p=>(
            <div key={p} style={{fontSize:"0.79rem",color:C.soft,padding:"0.4rem 0.6rem",background:"white",borderRadius:"4px"}}>✦ {p}</div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── WEEKLY PLANNER ──────────────────────────────────────
function WeeklyPlan() {
  const rows = [
    ["Monday","Energy & Focus","Strength training","Communication podcast","Costing & Budgeting","Journal + skincare"],
    ["Tuesday","Communication","Yoga + stretch","Leadership audiobook","Contracts Management","Reading + skincare"],
    ["Wednesday","Career Depth","HIIT + core","Industry/construction news","Quantity Surveying","Hobby + journal"],
    ["Thursday","Creativity","Walk + breathing","Finance/investing content","Procurement / Sourcing","Music + skincare"],
    ["Friday","Wrap-Up & Reflect","Dance workout","Motivation / mindset","Excel / Power BI","Weekly win review"],
    ["Saturday","Study & Growth","Long walk or run (60 min)","—","Deep study block (3+ hrs)","Social / self-date"],
    ["Sunday","Rest & Restore","Gentle yoga","—","Business communication","Week prep + visualization"],
  ];
  return (
    <div>
      <Hdr title="Weekly Planner Framework" sub="Thematic structure for consistent growth — every day has a purpose" />
      <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
        <table style={S.table}>
          <thead><tr>{["Day","Theme","Morning Fitness","Commute Learning","Study Focus","Evening Focus"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map(([day,theme,fit,comm,study,eve],i)=>(
              <tr key={day} style={{background:i>=5?"#FFF8F0":i%2===0?"white":C.cream}}>
                <td style={{...S.td,fontWeight:700,color:i>=5?C.gold:C.plum}}>{day}</td>
                <td style={{...S.td,fontStyle:"italic",color:C.muted,fontSize:"0.79rem"}}>{theme}</td>
                <td style={{...S.td,fontSize:"0.79rem"}}>{fit}</td>
                <td style={{...S.td,fontSize:"0.79rem"}}>{comm}</td>
                <td style={{...S.td,fontSize:"0.79rem",fontWeight:500}}>{study}</td>
                <td style={{...S.td,fontSize:"0.79rem"}}>{eve}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"0.85rem"}}>
        <Card style={{marginBottom:0}}>
          <div style={{...S.heading,marginBottom:"0.75rem"}}>📊 Weekly Goals Template</div>
          {["Primary career goal this week:","Study subject + target hours:","Fitness days committed to:","One high-value woman habit:","Financial action item:","One personal joy activity:","Relationship to nurture:"].map((g,i)=>(
            <div key={i} style={{padding:"0.35rem 0",borderBottom:`1px solid ${C.parchment}`,fontSize:"0.79rem",color:C.soft}}>
              {i+1}. {g} <span style={{color:"#D4C0C0"}}>_________________________</span>
            </div>
          ))}
        </Card>
        <Card style={{marginBottom:0}}>
          <div style={{...S.heading,marginBottom:"0.75rem"}}>✅ Weekly Non-Negotiables</div>
          {[["Exercise 5+ days","💪"],["Study 10+ hours total","📚"],["7+ hours sleep every night","🌙"],["AM & PM skincare daily","✨"],["Weekly skincare treatment","🌸"],["Weekly financial review","💰"],["Family quality time","🏠"],["One self-date moment","👑"],["Weekly reflection journal","📝"],["Read 30+ min daily","📖"]].map(([item,icon])=>(
            <div key={item} style={{display:"flex",gap:"0.5rem",padding:"0.28rem 0",borderBottom:`1px solid ${C.parchment}`,fontSize:"0.79rem",alignItems:"center"}}>
              <span>☐</span><span>{icon}</span><span style={{color:C.soft}}>{item}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ─── MONTHLY PLANNER ──────────────────────────────────────
function MonthlyPlan() {
  const weeks = [
    ["Week 1","Foundation & Momentum","Set month goals · New study module · Launch all habits · High energy","Facial treatment · Eyebrow threading","Set professional goals · Review task priorities"],
    ["Week 2","Deep Work & Learning","Peak productivity · Heavy study sessions · Networking outreach","Waxing / hair removal · Hair deep mask","Mid-month check-in · Skill application at work"],
    ["Week 3","Growth & Connection","Social activities · Mentorship · Community · Consolidate learning","Nail care · Body scrub · Deep conditioning","LinkedIn post · Professional reading · Networking"],
    ["Week 4","Review & Reset","Monthly review · Celebrate wins · Plan next month · Rest more","Full beauty reset · Haircut if needed · Skin analysis","Update CV · Assess growth · Plan next month goals"],
  ];
  const monthly = [
    { area: "💄 Beauty & Grooming", tasks: ["Haircut / trim","Threading / waxing","Professional facial or steam","Nail manicure + pedicure","Body exfoliation + scrub","Eyelash / brow tint if applicable","Review and restock products"] },
    { area: "📈 Career Development", tasks: ["Review monthly study progress","Update LinkedIn profile","Connect with 3 new professionals","Assess certification timeline","Apply one new skill at work","Review salary / promotion goals"] },
    { area: "💰 Financial Review", tasks: ["Reconcile all expenses","Review savings target hit","Check investment performance","Plan next month budget","Read one finance chapter","Assess spending patterns"] },
    { area: "🏥 Health & Wellness", tasks: ["Check vitamin/supplement stock","Assess fitness progress","Update workout plan if needed","Doctor check (quarterly)","Dental (bi-annually)","Review sleep quality"] },
    { area: "🌱 Personal Growth", tasks: ["Complete one book this month","Review vision board","Write monthly self-reflection letter","Celebrate every win out loud","Plan one self-date experience","Set next month's 3 big goals"] },
  ];
  return (
    <div>
      <Hdr title="Monthly Planner System" sub="Four-week rhythm for consistent progress across every life area" />
      <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
        <div style={{...S.heading,marginBottom:"0.85rem"}}>📅 The 4-Week Monthly Rhythm</div>
        <table style={S.table}>
          <thead><tr>{["Week","Theme","Focus Areas","Beauty Maintenance","Career Action"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {weeks.map(([wk,theme,focus,beauty,career],i)=>(
              <tr key={wk} style={{background:i%2===0?"white":C.cream}}>
                <td style={{...S.td,fontWeight:700,color:C.plum}}>{wk}</td>
                <td style={{...S.td,fontStyle:"italic",color:C.gold,fontSize:"0.79rem",fontWeight:600}}>{theme}</td>
                <td style={{...S.td,fontSize:"0.76rem"}}>{focus}</td>
                <td style={{...S.td,fontSize:"0.76rem"}}>{beauty}</td>
                <td style={{...S.td,fontSize:"0.76rem"}}>{career}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <div style={{...S.heading,marginBottom:"0.85rem"}}>Monthly Maintenance Checklists</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"0.85rem"}}>
        {monthly.map(({area,tasks})=>(
          <Card key={area} style={{borderTop:`3px solid ${C.gold}`,marginBottom:0}}>
            <div style={{...S.heading,marginBottom:"0.65rem"}}>{area}</div>
            {tasks.map(t=><div key={t} style={{fontSize:"0.78rem",padding:"0.28rem 0",borderBottom:`1px solid ${C.parchment}`,color:C.soft}}>☐ {t}</div>)}
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── STUDY PLAN ──────────────────────────────────────────
function StudyPlan() {
  const roadmap = [
    ["Months 1–2","Advanced Excel + Costing & Budgeting Basics","10 hrs/wk","Excel proficiency + cost sheet fundamentals","MS Excel Specialist Cert"],
    ["Months 3–4","Quantity Surveying + BOQ Preparation & Analysis","10 hrs/wk","QS competency for career transition","QS online certification"],
    ["Months 5–6","Contracts Management + FIDIC Contract Basics","10 hrs/wk","Contract reading, drafting, management ability","FIDIC online course"],
    ["Months 7–8","Procurement Management + Supply Chain in Construction","10 hrs/wk","End-to-end procurement process mastery","CIPS fundamentals"],
    ["Months 9–10","Power BI Dashboards + Data Analysis for Projects","10 hrs/wk","Data visualization for project controls roles","Power BI certification"],
    ["Months 11–12","Project Controls + Business Communication & Negotiation","10 hrs/wk","Senior role readiness + leadership communication","PMI / RICS preparation"],
  ];
  const weekly = [
    ["Monday","7:10–7:40 AM + 8:50–9:30 PM","1 hr 10 min","Primary Subject of the month"],
    ["Tuesday","7:10–7:40 AM + 8:50–9:30 PM","1 hr 10 min","Excel / Power BI skills practice"],
    ["Wednesday","7:10–7:40 AM + 8:50–9:30 PM","1 hr 10 min","Primary Subject continued"],
    ["Thursday","7:10–7:40 AM + 8:50–9:30 PM","1 hr 10 min","Business Communication / Negotiation"],
    ["Friday","7:10–7:40 AM + 8:50–9:30 PM","1 hr 10 min","Weekly review + practice problems"],
    ["Saturday","9:15–11:15 AM + 2:30–4:00 PM","3 hrs 30 min","Deep study: primary + second subject"],
    ["Sunday","9:30–11:00 AM","1 hr 30 min","Leadership / Communication / Personal dev"],
  ];
  return (
    <div>
      <Hdr title="Career Study Plan" sub="12-Month roadmap → Costing · Contracts · Procurement · Project Controls" />
      <div style={{background:`linear-gradient(135deg,${C.plum},#9B5080)`,borderRadius:"8px",padding:"1.25rem",marginBottom:"1.25rem",color:"white"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:"1rem",textAlign:"center"}}>
          {[["~10.5 hrs","Weekly Study"],["12 months","Full Roadmap"],["10 skills","Career Areas"],["Cert-Ready","Month 12"]].map(([val,lab])=>(
            <div key={lab}>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.7rem",fontWeight:600}}>{val}</div>
              <div style={{fontSize:"0.68rem",opacity:0.8,textTransform:"uppercase",letterSpacing:"0.1em"}}>{lab}</div>
            </div>
          ))}
        </div>
      </div>
      <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
        <div style={{...S.heading,marginBottom:"0.85rem"}}>📚 12-Month Learning Roadmap</div>
        <table style={S.table}>
          <thead><tr>{["Period","Subjects","Weekly Hours","Outcome Goal","Target Certification"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {roadmap.map(([per,subj,hrs,goal,cert],i)=>(
              <tr key={per} style={{background:i%2===0?"white":C.cream}}>
                <td style={{...S.td,fontWeight:700,color:C.plum,whiteSpace:"nowrap"}}>{per}</td>
                <td style={{...S.td,fontSize:"0.78rem"}}>{subj}</td>
                <td style={{...S.td,fontWeight:700,color:C.gold}}>{hrs}</td>
                <td style={{...S.td,fontSize:"0.78rem"}}>{goal}</td>
                <td style={{...S.td,fontSize:"0.75rem",color:C.plum,fontWeight:500}}>{cert}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
        <div style={{...S.heading,marginBottom:"0.85rem"}}>📅 Weekly Study Schedule · Total: ~10.5 hrs/week</div>
        <table style={S.table}>
          <thead><tr>{["Day","Study Windows","Duration","Subject Focus"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {weekly.map(([day,time,dur,subj],i)=>(
              <tr key={day} style={{background:i>=5?"#FFF8F0":i%2===0?"white":C.cream}}>
                <td style={{...S.td,fontWeight:700,color:i>=5?C.gold:C.plum}}>{day}</td>
                <td style={{...S.td,fontSize:"0.77rem"}}>{time}</td>
                <td style={{...S.td,fontWeight:700,color:C.sage}}>{dur}</td>
                <td style={{...S.td,fontSize:"0.79rem"}}>{subj}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card style={{background:C.cream,borderLeft:`4px solid ${C.gold}`}}>
        <div style={{...S.heading,marginBottom:"0.65rem"}}>🎯 Study Methodology That Works</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"0.65rem"}}>
          {[["Pomodoro Technique","25 min focus + 5 min break · 4 rounds then long break"],["Active Recall","Test yourself after reading · Flashcards · Practice questions"],["Spaced Repetition","Review at increasing intervals · Anki app or handwritten cards"],["Apply at Work","Use new knowledge in actual billing and project work daily"],["Resources","Udemy · Coursera · RICS · LinkedIn Learning · YouTube"],["Accountability","Study partner or online community for same career path"]].map(([t,d])=>(
            <div key={t} style={{background:"white",padding:"0.65rem",borderRadius:"4px"}}>
              <div style={{fontWeight:600,fontSize:"0.79rem",color:C.plum,marginBottom:"0.2rem"}}>{t}</div>
              <div style={{fontSize:"0.75rem",color:C.soft}}>{d}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── FITNESS ──────────────────────────────────────────────
function Fitness() {
  const plan = [
    ["Monday","Strength Training","40 min","Squats · Lunges · Glute bridges · Push-ups · Core","Moderate–High","Tone & Strengthen"],
    ["Tuesday","Yoga + Flexibility","35 min","Sun salutations · Hip openers · Spinal twists · Balance","Low–Moderate","Mobility & Stress Relief"],
    ["Wednesday","HIIT + Cardio","35 min","Jumping jacks · Mountain climbers · Burpees · Jump squats","High","Fat Burn & Endurance"],
    ["Thursday","Brisk Walk + Breathwork","30 min","Outdoor or treadmill walk · Box breathing · Light stretching","Low","Active Recovery"],
    ["Friday","Dance Workout","40 min","Zumba · Bollywood · Hip-hop · Any style that brings joy","Moderate","Joy + Cardio"],
    ["Saturday","Full Body + Long Walk","60 min","Compound lifts + 20-min brisk outdoor walk after","Moderate–High","Weekend Power Session"],
    ["Sunday","Gentle Yoga + Rest","30 min","Yin yoga · Foam rolling · Stretching · Body scan meditation","Very Low","Recovery & Restoration"],
  ];
  return (
    <div>
      <Hdr title="Fitness & Movement Routine" sub="6 days/week — energising, toning, stress-relieving, joyful movement" />
      <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
        <table style={S.table}>
          <thead><tr>{["Day","Workout Type","Duration","Exercises","Intensity","Goal"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {plan.map(([day,type,dur,ex,int,goal],i)=>(
              <tr key={day} style={{background:i===6?"#FFF8F0":i%2===0?"white":C.cream}}>
                <td style={{...S.td,fontWeight:700,color:i>=5?C.gold:C.plum}}>{day}</td>
                <td style={{...S.td,fontWeight:600,fontSize:"0.8rem"}}>{type}</td>
                <td style={{...S.td,color:C.sage,fontWeight:700}}>{dur}</td>
                <td style={{...S.td,fontSize:"0.76rem",color:C.soft}}>{ex}</td>
                <td style={S.td}><span style={S.pill(int.includes("High")?C.rose:int.includes("Low")?C.sage:C.gold)}>{int}</span></td>
                <td style={{...S.td,fontSize:"0.76rem",fontStyle:"italic",color:C.muted}}>{goal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"0.85rem"}}>
        <Card style={{marginBottom:0}}>
          <div style={{...S.heading,marginBottom:"0.65rem"}}>🌿 Fitness Support Habits</div>
          {[["💧 Hydration","2.5–3 litres water daily · Electrolytes post-workout"],["🥗 Nutrition","Protein every meal · Minimize processed food · Cook at home"],["😴 Recovery","Sleep 7–8 hrs · Rest days are literally growth days"],["🧘 Breathwork","5 min morning breathwork daily — reduces cortisol dramatically"],["🚶‍♀️ NEAT Movement","Lunch walk · Take stairs · Stand up every hour at office"],["📏 Track Progress","Monthly photos + measurements · Not just scale weight"]].map(([t,d])=>(
            <div key={t} style={{padding:"0.4rem 0",borderBottom:`1px solid ${C.parchment}`}}>
              <div style={{fontWeight:600,fontSize:"0.79rem",color:C.plum}}>{t}</div>
              <div style={{fontSize:"0.75rem",color:C.soft}}>{d}</div>
            </div>
          ))}
        </Card>
        <Card style={{marginBottom:0}}>
          <div style={{...S.heading,marginBottom:"0.65rem"}}>🍽️ Daily Nutrition Framework</div>
          {[["5:30 AM Pre-Workout","Banana or dates if exercising · Else skip and drink water"],["6:45 AM Breakfast","Eggs / oats / poha / upma · High protein · Sustaining energy"],["1:00 PM Lunch","Dal + sabzi + roti/rice + salad · Balanced plate formula"],["3:30 PM Snack","Handful nuts · Fruit · Greek yogurt · Avoid biscuits and chips"],["8:00 PM Dinner","Light protein + cooked vegetables · Avoid heavy carbs at night"],["All Day","Herbal tea · Avoid excess chai/coffee · Limit sugar completely"]].map(([t,m])=>(
            <div key={t} style={{padding:"0.35rem 0",borderBottom:`1px solid ${C.parchment}`}}>
              <div style={{fontWeight:600,fontSize:"0.75rem",color:C.gold}}>{t}</div>
              <div style={{fontSize:"0.75rem",color:C.soft}}>{m}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ─── SKINCARE ──────────────────────────────────────────────
function Skincare() {
  const am = [
    ["1","Gentle Cleanser","Lukewarm water · 60-second massage","Remove overnight oil build-up"],
    ["2","Toner","Alcohol-free · Press, don't rub","Balance pH, prep skin for actives"],
    ["3","Vitamin C Serum","3–4 drops · Press into skin gently","Brighten, antioxidant, even tone"],
    ["4","Eye Cream","Ring finger · Tap gently around orbital","Dark circles, puffiness, fine lines"],
    ["5","Moisturizer","Lightweight formula morning","Hydrate and strengthen skin barrier"],
    ["6","SPF 30–50 (NON-NEGOTIABLE)","Generous amount · Last step always","Sun damage prevention — mandatory"],
    ["7","Lip Balm with SPF","Apply before any lip colour","Protect and keep lips soft and plump"],
  ];
  const pm = [
    ["1","Makeup Remover / Micellar Water","Remove all makeup completely first","Clean canvas is everything"],
    ["2","Double Cleanse","Oil cleanser → gentle face wash","Deep clean pores without stripping"],
    ["3","Exfoliant (Mon / Wed / Fri only)","Chemical AHA or BHA","Cell renewal · Brightness · Anti-acne"],
    ["4","Hydrating Toner","Press into skin after cleanse","Prep and plump for serum absorption"],
    ["5","Treatment Serum","Retinol OR Niacinamide (alternate nights)","Anti-aging · Brightening · Pore care"],
    ["6","Eye Cream (richer formula)","Rich hydrating eye cream at night","Overnight repair around eyes"],
    ["7","Night Moisturizer or Face Oil","Rich cream or 2–3 drops face oil","Deep overnight barrier repair"],
    ["8","Lip Treatment","Rich lip butter or lip sleeping mask","Wake up with soft, nourished lips"],
  ];
  const weekly = [
    ["Saturday","Face Sheet Mask","20 min","Deep hydration + instant glow"],
    ["Saturday","Hair Deep Conditioning Mask","30–60 min","Soft, strong, shiny, healthy hair"],
    ["Saturday","Body Scrub / Exfoliation","10 min","Smooth, radiant, even skin all over"],
    ["Sunday","Scalp Oil Treatment","1 hr or overnight","Scalp nourishment · Hair growth"],
    ["Sunday","Clay or Charcoal Mask (if needed)","10–15 min","Deep pore cleansing, oil control"],
    ["Any PM","Gua Sha / Face Massage","5–10 min","Lymphatic drainage, lifting, glow"],
  ];
  return (
    <div>
      <Hdr title="Complete Skincare System" sub="Daily AM/PM routines · Weekly treatments · Monthly maintenance" />
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(380px,1fr))",gap:"0.85rem",marginBottom:"1.25rem"}}>
        {[[am,"☀️ Morning Skincare",C.gold],[pm,"🌙 Evening Skincare",C.blue]].map(([data,label,col])=>(
          <Card key={label} style={{marginBottom:0}}>
            <div style={{...S.heading,color:col,marginBottom:"0.85rem"}}>{label}</div>
            <table style={S.table}>
              <thead><tr>{["#","Product","Usage","Purpose"].map(h=><th key={h} style={{...S.th,background:col}}>{h}</th>)}</tr></thead>
              <tbody>
                {data.map(([step,prod,use,purp],i)=>(
                  <tr key={i} style={{background:i%2===0?"white":C.cream}}>
                    <td style={{...S.td,fontWeight:700,color:col}}>{step}</td>
                    <td style={{...S.td,fontWeight:600,fontSize:"0.78rem"}}>{prod}</td>
                    <td style={{...S.td,fontSize:"0.75rem"}}>{use}</td>
                    <td style={{...S.td,fontSize:"0.73rem",color:C.muted,fontStyle:"italic"}}>{purp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        ))}
      </div>
      <Card style={{overflowX:"auto",marginBottom:"1.25rem"}}>
        <div style={{...S.heading,marginBottom:"0.85rem"}}>🌸 Weekly Skincare Treatments</div>
        <table style={S.table}>
          <thead><tr>{["Day","Treatment","Duration","Benefit"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {weekly.map(([day,treat,dur,ben],i)=>(
              <tr key={i} style={{background:i%2===0?"white":C.cream}}>
                <td style={{...S.td,fontWeight:700,color:C.rose}}>{day}</td>
                <td style={{...S.td,fontWeight:500,fontSize:"0.8rem"}}>{treat}</td>
                <td style={{...S.td,color:C.sage,fontWeight:600}}>{dur}</td>
                <td style={{...S.td,fontSize:"0.76rem",fontStyle:"italic",color:C.muted}}>{ben}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card>
        <div style={{...S.heading,marginBottom:"0.65rem"}}>💅 Monthly Beauty Maintenance Checklist</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:"0.45rem"}}>
          {["Professional facial or deep steam treatment","Full body exfoliation + moisturizing treatment","Scalp treatment for hair health","Eyebrow threading / shaping / tinting","Face / upper lip waxing","Nail manicure (hands)","Pedicure + foot care","Eyelash treatment if applicable","Review and restock skincare products","Analyse skin for seasonal changes"].map(item=>(
            <div key={item} style={{fontSize:"0.79rem",padding:"0.35rem 0.55rem",background:C.cream,borderRadius:"4px",color:C.soft}}>
              ☐ {item}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── FINANCIAL ──────────────────────────────────────────────
function Financial() {
  const budget = [
    ["Needs — Rent, Food, Transport, Bills","50%",C.blue],
    ["Emergency Fund — Build to 6 months expenses","10%",C.sage],
    ["Savings — Short-term goals (travel, electronics)","10%",C.gold],
    ["Investments — SIP, mutual funds, gold, equity","10%",C.plum],
    ["Self-Development — Courses, books, certifications","10%",C.rose],
    ["Beauty & Self-Care","5%",C.blush],
    ["Fun & Experiences — Self-dates, outings, celebrations","5%",C.lilac],
  ];
  return (
    <div>
      <Hdr title="Financial Management System" sub="Build wealth intelligently while living beautifully and abundantly" />
      <Card style={{marginBottom:"1.25rem"}}>
        <div style={{...S.heading,marginBottom:"0.85rem"}}>💰 Budget Allocation Framework</div>
        {budget.map(([cat,pct,col])=>(
          <div key={cat} style={{display:"flex",alignItems:"center",gap:"0.85rem",marginBottom:"0.55rem"}}>
            <div style={{width:"8px",height:"8px",borderRadius:"50%",background:col,flexShrink:0}}/>
            <div style={{flex:1,fontSize:"0.8rem",color:C.soft}}>{cat}</div>
            <div style={{fontWeight:700,color:col,fontSize:"0.88rem",width:"35px",textAlign:"right"}}>{pct}</div>
            <div style={{height:"8px",width:`${parseInt(pct)*2.5}px`,background:col,borderRadius:"4px",opacity:0.55,flexShrink:0}}/>
          </div>
        ))}
      </Card>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:"0.85rem",marginBottom:"1.25rem"}}>
        {[
          ["🌅 Daily (5 min)",["Track every expense in app or notebook","Check if spending was intentional today","Log bank balance once","Note any unexpected expenses"]],
          ["📅 Weekly Sunday (30 min)",["Reconcile weekly spending vs budget","Confirm savings contribution made","Plan next week variable expenses","Cancel any unused subscriptions","Celebrate staying within budget"]],
          ["🗓 Monthly (1 hour)",["Full budget vs actual analysis","Transfer to savings and investment","Review goal progress honestly","Read one financial article or chapter","Plan next month big expenses","Explore income growth opportunities"]],
        ].map(([title,items])=>(
          <Card key={title} style={{borderTop:`3px solid ${C.gold}`,marginBottom:0}}>
            <div style={{...S.heading,marginBottom:"0.65rem"}}>{title}</div>
            {items.map(item=><div key={item} style={{fontSize:"0.78rem",padding:"0.28rem 0",borderBottom:`1px solid ${C.parchment}`,color:C.soft}}>☐ {item}</div>)}
          </Card>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"0.85rem"}}>
        <Card style={{marginBottom:0}}>
          <div style={{...S.heading,marginBottom:"0.65rem"}}>📊 Financial Goals Timeline</div>
          {[["0–3 Months","Build 1-month emergency fund · Track all expenses · Pay off small debts"],["3–12 Months","6-month emergency fund · Start SIP · Fund first certification"],["1–3 Years","Grow investment portfolio · Save for travel · Strategy for salary increase"],["3–5 Years","Meaningful investment corpus · Financial independence foundation · Asset planning"]].map(([t,d])=>(
            <div key={t} style={{padding:"0.45rem 0",borderBottom:`1px solid ${C.parchment}`}}>
              <div style={{fontWeight:600,fontSize:"0.79rem",color:C.plum}}>{t}</div>
              <div style={{fontSize:"0.76rem",color:C.soft}}>{d}</div>
            </div>
          ))}
        </Card>
        <Card style={{marginBottom:0}}>
          <div style={{...S.heading,marginBottom:"0.65rem"}}>💡 Smart Financial Habits</div>
          {[["Expense Tracking App","Walnut / Spendee / Money Manager — use daily"],["Invest Early, Invest Small","₹500/month SIP started today beats ₹5000 started later"],["No Impulse Rule","24-hour pause before any non-essential purchase"],["No-Spend Days","Target 3–5 days per week with zero discretionary spend"],["Salary Day Rule","Transfer savings and investment on same day as salary"],["Commute Finance","Listen to personal finance podcast once per week"]].map(([t,d])=>(
            <div key={t} style={{padding:"0.35rem 0",borderBottom:`1px solid ${C.parchment}`}}>
              <div style={{fontWeight:600,fontSize:"0.76rem",color:C.gold}}>{t}</div>
              <div style={{fontSize:"0.75rem",color:C.soft}}>{d}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ─── HVW FRAMEWORK ──────────────────────────────────────────
function HVW() {
  const pillars = [
    { n:"01", t:"Physical Elegance", col:C.rose, habits:["Stand tall — posture is your silent power","Dress intentionally every single day","Grooming is respect for yourself and others","Move with purpose, grace, and quiet confidence"], actions:["Plan outfits every Sunday for the week","Monthly wardrobe audit and refresh","Invest in 5 timeless professional pieces","Study colour theory and personal style"] },
    { n:"02", t:"Communication Mastery", col:C.blue, habits:["Speak clearly, slowly, and with conviction","Listen completely — resist urge to interrupt","Eliminate filler words: um, like, you know","Write professionally in every single message"], actions:["Record your voice for 5 min weekly and review","Practice articulating ideas out loud daily","Read one communication book per quarter","Mirror speakers you deeply admire"] },
    { n:"03", t:"Professional Reputation", col:C.plum, habits:["Always deliver on every commitment","Be the most prepared in every meeting","Build genuine relationships, not just contacts","Take ownership — never pass blame"], actions:["Update LinkedIn profile every month","Volunteer to present in team meetings","Build deep expertise in one niche at a time","Identify stretch assignments to raise your hand for"] },
    { n:"04", t:"Emotional Intelligence", col:C.lilac, habits:["Name emotions before reacting to them","Practice empathy in every interaction","Manage stress privately, present calmly","Journal to process, not to suppress"], actions:["Read one EQ book this year","Take 3 breaths before responding in conflict","Weekly emotional check-in with yourself","Identify your triggers and create response plans"] },
    { n:"05", t:"Financial Intelligence", col:C.gold, habits:["Know your numbers at all times","Save before you spend — always, non-negotiably","Invest consistently, even tiny amounts","Spend on experiences and growth, not status"], actions:["Daily 5-min expense tracking ritual","Monthly financial review with honest analysis","Read one personal finance book per quarter","Start your first investment this month"] },
    { n:"06", t:"Continuous Learning", col:C.sage, habits:["Dedicate minimum 1 hr daily to growth","Read 30+ minutes every single day","Apply new knowledge at work immediately","Actively seek feedback and implement it"], actions:["12-month study roadmap — follow it weekly","Target one certification every 6 months","Use commute time for professional content","Build a personal knowledge library/notes system"] },
    { n:"07", t:"Leadership Presence", col:C.tan, habits:["Lead with solutions — never complaints","Be decisive when situations call for it","Support and lift others around you","Hold firm, kind, professional boundaries"], actions:["Lead one project or initiative per quarter","Practice presenting ideas with full confidence","Study one leadership biography per year","Mentor someone junior when opportunity arises"] },
    { n:"08", t:"Feminine Joy & Energy", col:C.blush, habits:["Protect your joy — it is not a reward","Dance, create, play without any guilt","Build beauty and softness into daily life","Receive compliments graciously and warmly"], actions:["Non-negotiable self-date every weekend","Dance practice at least 3x per week","Maintain 2+ active joyful hobbies","Celebrate yourself — loudly and unapologetically"] },
    { n:"09", t:"Personal Brand & Network", col:C.plum, habits:["Be consistent in your professional image","Show up on LinkedIn and in your industry","Build real relationships, not shallow contacts","Be known for expertise AND warmth equally"], actions:["One LinkedIn post per week minimum","Connect with 3 new professionals each month","Attend one industry event per quarter","Build a mentoring relationship with 2 people"] },
    { n:"10", t:"Mental & Spiritual Wellness", col:C.blue, habits:["Start each day with deliberate intention","Protect your peace fiercely and unapologetically","Daily gratitude — non-negotiable always","Rest without guilt; recovery is strength"], actions:["5-min morning meditation or intention-setting","Evening journaling ritual every single night","Weekly digital detox window on weekends","Monthly vision board and goal review session"] },
  ];
  const [sel, setSel] = useState(0);
  const p = pillars[sel];
  return (
    <div>
      <Hdr title="High-Value Woman Framework" sub="10 pillars of becoming your most powerful, elegant, and fulfilled self" />
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",gap:"0.5rem",marginBottom:"1.25rem"}}>
        {pillars.map((pl,i)=>(
          <button key={i} onClick={()=>setSel(i)} style={{padding:"0.65rem",borderRadius:"6px",border:`2px solid ${sel===i?pl.col:C.parchment}`,cursor:"pointer",background:sel===i?pl.col:"white",color:sel===i?"white":pl.col,fontFamily:"'Jost',sans-serif",fontSize:"0.72rem",fontWeight:600,textAlign:"left",transition:"all 0.2s",lineHeight:1.35}}>
            <div style={{fontSize:"0.9rem",marginBottom:"0.2rem"}}>{pl.n}</div>
            <div>{pl.t}</div>
          </button>
        ))}
      </div>
      <Card style={{borderLeft:`5px solid ${p.col}`}}>
        <div style={{display:"flex",alignItems:"flex-start",gap:"1rem",marginBottom:"1rem"}}>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"2.8rem",fontWeight:300,color:p.col,opacity:0.3,lineHeight:1}}>{p.n}</div>
          <div style={{flex:1}}>
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.35rem",color:p.col,fontWeight:600,marginBottom:"0.3rem"}}>{p.t}</h3>
            <div style={{height:"2px",background:`linear-gradient(to right,${p.col},transparent)`,width:"80%"}}/>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"}}>
          {[["Daily Habits",p.habits,"✦"],["Action Items",p.actions,"☐"]].map(([label,items,icon])=>(
            <div key={label}>
              <div style={{fontSize:"0.68rem",letterSpacing:"0.15em",textTransform:"uppercase",color:C.muted,marginBottom:"0.65rem"}}>{label}</div>
              {items.map(h=><div key={h} style={{padding:"0.35rem 0",borderBottom:`1px solid ${C.parchment}`,fontSize:"0.79rem",color:C.soft}}>{icon} {h}</div>)}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── HABIT TRACKER ──────────────────────────────────────────
function HabitTracker() {
  const groups = [
    { cat:"🌅 Morning Rituals", col:C.gold, items:["Wake by 5:30 AM","Drank 500ml water","Morning exercise done","AM skincare complete","Healthy breakfast","Left on time"] },
    { cat:"💪 Fitness & Body", col:C.sage, items:["Exercise session done","Lunch walk","3L water intake","Vitamins / supplements"] },
    { cat:"✨ Skincare & Beauty", col:C.rose, items:["AM skincare","PM skincare","SPF applied","Lip care"] },
    { cat:"📚 Learning & Career", col:C.blue, items:["Study Block 1 (30 min)","Study Block 2 (40 min)","Commute learning","Applied skill at work"] },
    { cat:"💰 Financial Habits", col:C.gold, items:["Tracked all expenses","No impulse purchase","Stayed within budget"] },
    { cat:"🧠 Mindset & Wellbeing", col:C.lilac, items:["Morning affirmations","Gratitude listed","Evening journal","Read 30+ min"] },
    { cat:"👑 High-Value Habits", col:C.plum, items:["Elegant outfit / groomed","Good posture practised","Communicated confidently","One HVW action taken"] },
    { cat:"🌙 Evening Rituals", col:"#7D9BB0", items:["Family / connection time","PM skincare done","Next day planned","Asleep by 10:30 PM"] },
  ];
  const days31 = Array.from({length:31},(_,i)=>i+1);
  return (
    <div>
      <Hdr title="Monthly Habit Tracker" sub="31-day tracker — mark daily for visual accountability and momentum" />
      {groups.map(({cat,col,items})=>(
        <Card key={cat} style={{marginBottom:"0.85rem",overflowX:"auto"}}>
          <div style={{fontSize:"0.69rem",letterSpacing:"0.15em",textTransform:"uppercase",color:col,fontWeight:700,marginBottom:"0.65rem"}}>◆ {cat}</div>
          <table style={{...S.table,tableLayout:"auto"}}>
            <thead>
              <tr>
                <th style={{...S.th,background:col,minWidth:"155px"}}>Habit</th>
                {days31.map(d=><th key={d} style={{...S.th,background:col,textAlign:"center",padding:"0.35rem 0.1rem",minWidth:"20px",fontSize:"0.62rem"}}>{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {items.map((habit,hi)=>(
                <tr key={hi} style={{background:hi%2===0?"white":C.cream}}>
                  <td style={{...S.td,fontSize:"0.76rem",whiteSpace:"nowrap"}}>{habit}</td>
                  {days31.map(d=>(
                    <td key={d} style={{...S.td,textAlign:"center",padding:"0.35rem 0.05rem"}}>
                      <div style={{width:"14px",height:"14px",border:`1px solid ${col}44`,borderRadius:"2px",margin:"0 auto"}}/>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ))}
      <Card style={{background:`linear-gradient(135deg,${C.plum},#9B5080)`,color:"white"}}>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.2rem",marginBottom:"0.75rem",fontWeight:600}}>💌 Your Daily Affirmations</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"0.5rem"}}>
          {["I am disciplined, elegant, and always becoming more.","My consistency today builds my empire tomorrow.","I show up professionally, confidently, and with grace.","I am worthy of every goal I am working toward.","My body is strong. My mind is sharp. My spirit is calm.","I invest in myself every single day without apology."].map((aff,i)=>(
            <div key={i} style={{fontSize:"0.79rem",padding:"0.5rem 0.7rem",background:"rgba(255,255,255,0.15)",borderRadius:"4px",fontStyle:"italic",lineHeight:1.5}}>"{aff}"</div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState(0);
  const tabs = [
    ["📋","Overview"],["🌅","Weekday"],["🌞","Weekend"],["📅","Weekly Plan"],
    ["🗓","Monthly Plan"],["📚","Study Plan"],["💪","Fitness"],
    ["✨","Skincare"],["💰","Finance"],["👑","HVW Framework"],["✅","Habit Tracker"]
  ];
  const views = [Overview, Weekday, Weekend, WeeklyPlan, MonthlyPlan, StudyPlan, Fitness, Skincare, Financial, HVW, HabitTracker];
  const View = views[tab];
  return (
    <div style={{fontFamily:"'Jost',sans-serif",background:C.cream,minHeight:"100vh",color:C.charcoal}}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
      <header style={{background:`linear-gradient(135deg,${C.plum} 0%,#9B5080 100%)`,padding:"2rem 1.5rem",textAlign:"center",color:"white"}}>
        <div style={{fontSize:"0.68rem",letterSpacing:"0.25em",textTransform:"uppercase",opacity:0.7,marginBottom:"0.5rem"}}>The Complete Lifestyle System</div>
        <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(1.6rem,4vw,2.4rem)",fontWeight:300,letterSpacing:"0.08em",margin:"0 0 0.5rem"}}>
          The High-Value Woman's Life Planner
        </h1>
        <p style={{fontSize:"0.8rem",letterSpacing:"0.12em",opacity:0.8,fontWeight:300}}>
          Civil Engineer · Billing Engineer · Future Contracts & Project Controls Leader
        </p>
        <div style={{display:"flex",gap:"0.75rem",justifyContent:"center",marginTop:"1rem",flexWrap:"wrap"}}>
          {["Office: 10 AM – 7 PM","Travel: 8:45–9:30 AM & 7:00–7:45 PM","Personal Time: Pre-8:45 AM & Post-7:45 PM"].map(info=>(
            <span key={info} style={{fontSize:"0.7rem",background:"rgba(255,255,255,0.15)",padding:"0.25rem 0.7rem",borderRadius:"20px",letterSpacing:"0.04em"}}>{info}</span>
          ))}
        </div>
      </header>
      <nav style={{background:C.parchment,borderBottom:`2px solid ${C.gold}`,overflowX:"auto",display:"flex",whiteSpace:"nowrap"}}>
        {tabs.map(([icon,label],i)=>(
          <button key={i} onClick={()=>setTab(i)} style={{padding:"0.65rem 0.85rem",border:"none",cursor:"pointer",fontSize:"0.72rem",fontFamily:"'Jost',sans-serif",fontWeight:tab===i?700:400,background:tab===i?C.plum:"transparent",color:tab===i?"white":C.plum,letterSpacing:"0.04em",transition:"all 0.18s",whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:"0.3rem"}}>
            <span>{icon}</span><span>{label}</span>
          </button>
        ))}
      </nav>
      <main style={{padding:"1.5rem",maxWidth:"1280px",margin:"0 auto"}}>
        <View/>
      </main>
      <footer style={{background:C.plum,color:"white",textAlign:"center",padding:"1rem",fontSize:"0.72rem",opacity:0.9,letterSpacing:"0.08em"}}>
        Your journey to becoming your highest self starts with the next 24 hours. Begin today. ✦
      </footer>
    </div>
  );
}
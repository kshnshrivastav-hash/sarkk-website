
class DCLogic { constructor(p) { this.props = p || {}; } setState(o) { Object.assign(this.state, o); } }

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { view: (p && p.startView) || 'home', stay: 0, work: 0 }; }
  go(v) { this.setState({ view: v, stay: 0, work: 0 }); try { window.scrollTo(0, 0); history.replaceState(null, '', v === 'home' ? location.pathname : '#' + (v === 'stay' ? 'staypilot' : 'workgrid')); } catch (e) {} }
  renderVals() {
    const v = this.state.view;
    const dt = this.state.dtab || 'wo';
    const C = { verified: 'background: #00B050; color: #04240F', done: 'background: #92D050; color: #14300A', partial: 'background: #FFFF00; color: #3D3500', problem: 'background: #FFC000; color: #3D2400', rejected: 'background: #FF0000; color: #fff', none: 'background: #E7E6E6; color: #374151' };
    const segs = (list) => list.map(([k, n]) => ({ n, style: 'flex: ' + n + ' 0 0; display: grid; place-items: center; font-size: 12px; font-weight: 700; min-width: 18px; ' + C[k] }));
    const pill = (on, c) => 'font: inherit; font-weight: 700; font-size: 15px; border: 0; cursor: pointer; padding: 10px 18px; min-height: 44px; border-radius: 999px; ' + (on ? 'background: ' + c + '; color: #fff' : 'background: transparent; color: #334155');
    const tab = (on, c) => 'font: inherit; font-weight: 600; font-size: 15px; cursor: pointer; padding: 11px 16px; min-height: 44px; border-radius: 12px; border: 1px solid ' + (on ? c : '#CBD5E1') + '; ' + (on ? 'background: ' + c + '; color: #fff' : 'background: #fff; color: #0F172A');
    const sl = ['1 · Call comes in', '2 · AI answers', '3 · Photos on WhatsApp', '4 · Saved in your CRM'];
    const stT = [['Nobody at the desk?', 'StayPilot picks up the call itself: when the line is busy, a call is missed, or after working hours.'],
      ['It talks like your best receptionist.', 'Rooms, rates, food, directions: it answers from your resort’s details, in the caller’s language.'],
      ['The guest sees the place right away.', 'Photos and a booking message go to the caller on WhatsApp. Angry callers and refunds go straight to you.'],
      ['Nothing is forgotten.', 'Every enquiry lands in your CRM with dates, guests and the next follow-up. You call back the hot leads first.']];
    const wl = ['1 · Upload the work order', '2 · Send each person their tasks', '3 · Team colours and replies', '4 · One click for your CA'];
    const wT = [['Drop the PDF.', 'WorkGrid fills in the work order details and payment parts. Anything it couldn’t read is yellow, for you to check.'],
      ['One task file in, one Excel per person out.', 'You check, untick anyone, and send. Mails go from your own Outlook.'],
      ['Your team just colours the cells.', 'Green done, yellow partial, orange problem. They reply to the mail and WorkGrid reads it.'],
      ['Your CA gets the report in one click.', 'Extract all makes one Excel with every status, invoiced and pending amounts, ready to mail.']];
    const navL = ['Home', 'Work orders', 'Assign tasks', 'Updates', 'Team', 'Settings'];
    const navOn = [1, 2, 3, 0][this.state.work];
    return {
      isHome: v === 'home', isStay: v === 'stay', isWork: v === 'work', notHome: v !== 'home',
      goHome: () => this.go('home'), goStay: () => this.go('stay'), goWork: () => this.go('work'),
      stayPill: pill(v === 'stay', '#0F766E'), workPill: pill(v === 'work', '#2952CC'),
      otherProduct: () => this.go(v === 'stay' ? 'work' : 'stay'),
      otherLabel: v === 'stay' ? 'Also see WorkGrid →' : 'Also see StayPilot HQ →',
      staySteps: sl.map((label, i) => ({ label, style: tab(this.state.stay === i, '#0F766E'), pick: () => this.setState({ stay: i }) })),
      workSteps: wl.map((label, i) => ({ label, style: tab(this.state.work === i, '#2952CC'), pick: () => this.setState({ work: i }) })),
      st1: this.state.stay === 0, st2: this.state.stay === 1, st3: this.state.stay === 2, st4: this.state.stay === 3,
      wk1: this.state.work === 0, wk2: this.state.work === 1, wk3: this.state.work === 2, wk4: this.state.work === 3,
      stayTitle: stT[this.state.stay][0], stayText: stT[this.state.stay][1],
      workTitle: wT[this.state.work][0], workText: wT[this.state.work][1],
      navItems: navL.map((label, i) => ({ label, style: 'padding: 10px 12px; border-radius: 10px; font-size: 15px; ' + (i === navOn ? 'background: #2563EB; font-weight: 700' : 'color: #C9D4F0') })),
      dtabs: [['wo','Work Order Status'],['email','Email Status'],['tender','Tender Status'],['pay','Payment Status'],['emp','Employee wise status']].map(([k, label]) => ({ label, pick: () => this.setState({ dtab: k }), style: 'font: inherit; font-weight: 700; font-size: 14px; cursor: pointer; padding: 12px 16px; min-height: 44px; border-radius: 12px; border: 2px solid ' + (dt === k ? '#2563EB; background: #2563EB; color: #fff' : '#0F172A; background: #fff; color: #0F172A') })),
      dWo: dt === 'wo', dEmail: dt === 'email', dTender: dt === 'tender', dPay: dt === 'pay', dEmp: dt === 'emp',
      dLabel: { wo: 'Work Order Status', email: 'Email Status', tender: 'Tender Status', pay: 'Payment Status', emp: 'Employee wise status' }[dt],
      woRows: [['City Hospital','Energy audit',[['verified',18],['done',12],['partial',6],['problem',2],['none',10]]],['Textile Mill','Safety audit',[['verified',30],['done',8],['partial',4],['none',4]]],['Water Board','Pump study',[['done',6],['partial',8],['problem',3],['none',21]]],['Cement Plant','Thermal audit',[['verified',9],['done',14],['partial',5],['none',12]]],['Municipal Corp.','Street light audit',[['done',4],['none',26]]]].map((r, i) => ({ n: i + 1, name: r[0], cat: r[1], segs: segs(r[2]) })),
      tenderRows: [['Port Trust – audit tender','For Offers',[['done',5],['partial',2],['none',3]]],['Steel Plant – EA tender','For Offers',[['verified',6],['done',2]]],['Airport – HVAC study','For Offers',[['partial',3],['problem',1],['none',6]]]].map((r, i) => ({ n: i + 1, name: r[0], cat: r[1], segs: segs(r[2]) })),
      empRows: [['Ankit',[['verified',22],['done',9],['partial',4],['none',6]]],['Priya',[['verified',18],['done',11],['none',5]]],['Rohan',[['done',8],['partial',5],['problem',2],['none',9]]],['Sneha',[['verified',14],['done',6],['partial',3],['none',8]]],['Vikram',[['done',3],['partial',2],['problem',1],['none',17]]],['Neha',[['verified',10],['done',8],['none',4]]]].map((r, i) => ({ n: i + 1, name: r[0], total: r[1].reduce((a, x) => a + x[1], 0), segs: segs(r[1]) })),
      mailRows: [['Ankit','done','Replied','Today 9:10','Today 11:42'],['Priya','done','Replied','Today 9:10','Today 10:05'],['Rohan','problem','Issues','Today 9:10','Today 12:30'],['Sneha','partial','Pending','Yesterday','Yesterday'],['Vikram','partial','Pending','4 days ago','—'],['Neha','none','Not sent','—','—']].map((r, i) => ({ n: i + 1, name: r[0], text: r[2], sent: r[3], reply: r[4], style: 'padding: 8px; font-weight: 600; ' + C[r[1]] })),
      payRows: [['City Hospital',[1,0,0],'₹2,48,000','₹9,92,000','5% · ₹62,000','Submitted · valid till Mar 2027','done'],['Textile Mill',[1,1,0],'₹5,44,000','₹1,36,000','3% · ₹20,400','Submitted','done'],['Water Board',[0,0,0],'₹0','₹4,20,000','5% · ₹21,000','Pending','partial'],['Cement Plant',[1,0],'₹3,10,000','₹4,65,000','Not in the PDF','Not applicable',''],['Municipal Corp.',[0,0,0],'₹0','₹8,00,000','5% · ₹40,000','Pending','partial']].map((r, i) => ({ n: i + 1, name: r[0], billed: r[2], pending: r[3], sd: r[4], pbg: r[5], pbgStyle: 'padding: 8px; font-size: 13px; ' + (r[6] ? C[r[6]] : 'border-top: 1px solid #EEF0F3'), parts: r[1].map((d, j) => ({ label: 'Part-' + (j + 1), style: 'border-radius: 6px; padding: 5px 8px; font-size: 12px; font-weight: 700; ' + (d ? C.done : C.none) })) })),
      legend: (dt === 'pay' ? [['Invoiced','done'],['Not invoiced','none']] : dt === 'email' ? [['Replied','done'],['Issues','problem'],['Pending','partial'],['Not sent','none'],['Not delivered','rejected']] : [['Completed','done'],['Issues','problem'],['Pending','partial'],['Not started','none'],['Verified','verified']]).map(([label, k]) => ({ label, style: 'width: 34px; height: 20px; border-radius: 4px; ' + C[k] })),
      people: [{ name: 'Person A', tasks: 6 }, { name: 'Person B', tasks: 8 }, { name: 'Person C', tasks: 5 }, { name: 'Person D', tasks: 4 }, { name: 'Person E', tasks: 7 }, { name: 'Person F', tasks: 4 }]
    };
  }
}

const fromHash = () => ({ '#staypilot': 'stay', '#workgrid': 'work' })[location.hash] || 'home';
const comp = new Component({ startView: fromHash() });
comp.state = PetiteVue.reactive(comp.state);
window.addEventListener('hashchange', () => { const h = fromHash(); if (h !== 'home' || location.hash === '') comp.setState({ view: h }); });
PetiteVue.createApp({ get v() { return comp.renderVals(); } }).mount('#app');
function sarkkDemo(e) {
  e.preventDefault(); const f = e.target; if (!f.reportValidity()) return false;
  const d = Object.fromEntries(new FormData(f));
  const msg = 'Hi SARKK, I would like a demo.\nName: ' + d.name + '\nMobile: ' + d.mobile + '\nBusiness: ' + d.biz + (d.city ? '\nCity: ' + d.city : '') + '\nInterested in: ' + d.product + '\nLanguage: ' + d.lang;
  window.open('https://wa.me/919140031106?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  return false;
}

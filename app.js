const icons = {
  dashboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  inventory:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7l8-4 8 4-8 4-8-4z"/><path d="M4 7v10l8 4 8-4V7M12 11v10"/></svg>',
  purchasing:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="20" r="1"/><circle cx="19" cy="20" r="1"/><path d="M3 4h2l2.4 11.2a2 2 0 002 1.6H19l2-8H6"/></svg>',
  sales:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>',
  accounting:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6M16 13h1M7 16h4"/></svg>',
  crm:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3 19c0-3.3 2.7-6 6-6s6 2.7 6 6M16 11c2.2 0 4 1.8 4 4"/></svg>',
  warehouse:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21V8l9-5 9 5v13M7 21v-8h10v8M7 17h10"/></svg>',
  hr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="7" r="3"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/></svg>',
  pos:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h10v4H7zM7 15h3M14 15h3"/></svg>',
  reports:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 3h16v18H4zM8 17v-5M12 17V7M16 17v-3"/></svg>',
  logistics:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="1" y="6" width="15" height="11" rx="1"/><path d="M16 10h4l3 3v4h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a2 2 0 00.4 2.2l.1.1-1.8 1.8-.1-.1a2 2 0 00-2.2-.4 2 2 0 00-1.2 1.8V21H11v-.6A2 2 0 009.8 18.6a2 2 0 00-2.2.4l-.1.1-1.8-1.8.1-.1A2 2 0 006.2 15 2 2 0 004.4 14H4v-3h.4A2 2 0 006 9.8a2 2 0 00-.4-2.2l-.1-.1 1.8-1.8.1.1a2 2 0 002.2.4A2 2 0 0011 4.4V4h3v.4A2 2 0 0015.2 6a2 2 0 002.2-.4l.1-.1 1.8 1.8-.1.1a2 2 0 00-.4 2.2A2 2 0 0020.6 11h.4v3h-.4A2 2 0 0019.4 15z"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>', bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
  help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 114.8 1c-.8 1.1-2.3 1.3-2.3 3M12 17h.01"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>', chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>', menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
};
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icons[el.dataset.icon] || '');

const products = [
  {code:'STL-RB-12', name:'Rebar 12mm', category:'Rebar', stock:100, unit:'pieces', cost:260, status:'In Stock'},
  {code:'STL-PL-2', name:'Steel Plate 2mm', category:'Plate', stock:25, unit:'sheets', cost:1450, status:'Low Stock'},
  {code:'STL-CH-40', name:'C Channel 40mm', category:'C Channel', stock:60, unit:'pieces', cost:980, status:'In Stock'},
  {code:'STL-SQ-20', name:'Square Bar 20mm', category:'Square Bar', stock:12, unit:'pieces', cost:430, status:'Low Stock'},
  {code:'STL-GI-0.5', name:'GI Sheet 0.5mm', category:'Sheet', stock:15, unit:'sheets', cost:680, status:'Low Stock'}
];
let cart = [];

function head(title, subtitle, action='') {
  return `<div class="page-head"><div><h1>${title}</h1><p>${subtitle}</p></div>${action}</div>`;
}
function metric(label, value, change, iconName, down=false) {
  return `<div class="metric"><div class="metric-top"><span>${label}</span><span class="metric-icon">${icons[iconName]}</span></div><div class="metric-value">${value}</div><div class="metric-change ${down?'down':''}">${change}</div></div>`;
}
function tableRows(rows) {
  return rows.map(p => `<tr><td><div class="product"><span class="product-box">${icons.inventory}</span><span><strong>${p.name}</strong><small>${p.code}</small></span></div></td><td>${p.category}</td><td>${p.stock} ${p.unit}</td><td>${p.stock <= 15 ? '<span class="badge danger">Low stock</span>' : '<span class="badge success">Available</span>'}</td><td><button class="action-menu" aria-label="Actions">•••</button></td></tr>`).join('');
}

function dashboard() {
  document.getElementById('content').innerHTML = `
    ${head('Business Dashboard','Welcome back, Yosef. Here is today’s performance.', '<button class="secondary-btn" id="exportBtn">Export report</button>')}
    <div class="metrics">
      ${metric('Total Revenue','284,650 Birr','↑ 12.8% this month','sales')}
      ${metric('Stock Value','1.42M Birr','Across 5 warehouses','inventory')}
      ${metric('Open Orders','148','24 awaiting dispatch','purchasing')}
      ${metric('Net Profit','68,240 Birr','↑ 8.4% this month','accounting')}
    </div>
    <div class="grid-2">
      <div class="card"><div class="card-head"><h2>Revenue Overview</h2><a href="#" class="text-link">This year⌄</a></div><div class="chart"><div class="bars">${[72,58,82,68,92,74,96,88,108,99,116,128].map(v=>`<div class="bar" style="height:${v/1.45}%"></div>`).join('')}</div><div class="chart-labels"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div></div></div>
      <div class="card"><div class="card-head"><h2>Recent Activity</h2><button class="text-link">View all</button></div><div class="activity">
        ${activityRow('sales','Invoice INV-2026-1842 created','Al Salam Construction','4,850 Birr','8m')}
        ${activityRow('inventory','Stock received','250 pieces of Rebar 12mm','', '32m')}
        ${activityRow('purchasing','Purchase order approved','PO-2026-0091 by Omar','', '1h')}
        ${activityRow('crm','New customer added','Gulf Metal Works','', '2h')}
      </div></div>
    </div>`;
  bindPageActions();
}
function activityRow(icon,title,desc,extra,time){
  return `<div class="activity-row"><span class="activity-dot">${icons[icon]}</span><span><strong>${title}</strong><p>${desc}</p></span>${extra?`<strong>${extra}</strong>`:''}<time>${time}</time></div>`;
}

function inventory(){
  document.getElementById('content').innerHTML=`${head('Inventory','Manage products, stock levels and warehouse movements','<button class="primary-btn" id="addProductBtn">+ Add product</button>')}
  <div class="stats-row">${stats('On-hand value','1.42M Birr','+4.2%')}${stats('Low stock items','3','Requires attention')}${stats('Warehouse locations','5','All operational')}</div>
  <div class="card table-card"><div class="table-tools"><input id="productSearch" placeholder="Search products..."><select><option>All categories</option><option>Rebar</option><option>Plate</option><option>Sheet</option></select><button class="secondary-btn">Filters</button></div><table><thead><tr><th>Product</th><th>Category</th><th>Quantity</th><th>Status</th><th></th></tr></thead><tbody id="productRows">${tableRows(products)}</tbody></table></div>`;
  document.getElementById('addProductBtn').onclick=()=>openProductModal();
  document.getElementById('productSearch').oninput=e=>document.getElementById('productRows').innerHTML=tableRows(products.filter(p=>(p.name+p.code).toLowerCase().includes(e.target.value.toLowerCase())));
}
function stats(label,value,note){return `<div class="stat-card"><span>${label}</span><strong>${value}</strong><span>${note}</span></div>`}

function genericModule(view){
  const configs={
    purchasing:['Purchasing','Supplier orders, quotations and purchase invoices','purchase','Total payables','86,420 Birr','Open POs','12','Suppliers','38'],
    sales:['Sales','Invoices, quotations and customer transactions','sales','Monthly sales','284,650 Birr','Open invoices','31','Customers','246'],
    accounting:['Accounting & Finance','Cash, bank accounts, journals and financial reports','accounting','Cash balance','342,800 Birr','Receivable','128,400 Birr','Payable','86,420 Birr'],
    crm:['Customer & Supplier CRM','Profiles, transactions and relationship history','crm','Active customers','246','Quotes converted','72%','Open leads','18'],
    warehouse:['Warehouse','Locations, stock transfers and warehouse counts','warehouse','Stock locations','5','Pending transfers','9','Stock checks','14'],
    hr:['Employees','Employee records, attendance and payroll','hr','Employees','48','On leave','4','Payroll month','92,600 Birr'],
    reports:['Reports & Analytics','Operational and financial reporting','reports','Reports generated','128','Scheduled','8','Exported this month','42'],
    logistics:['Logistics & Delivery','Dispatches, vehicles and delivery confirmation','logistics','In transit','16','Delivered today','24','Delayed','2'],
    configuration:['Configuration','Company, tax, currency, permissions and system settings','settings','System status','Healthy','Active users','15','Database','PostgreSQL']
  };
  const c=configs[view]; 
  document.getElementById('content').innerHTML=`${head(c[0],c[1],`<button class="primary-btn" id="newItemBtn">+ Create new</button>`)}
  <div class="stats-row">${stats(c[4],c[5],'+8.2%')}${stats(c[6],c[7],'Live total')}${stats(c[8],c[9],'Current month')}</div>
  ${checklistCard(view)}`;
  document.getElementById('newItemBtn').onclick=()=>openGenericModal(c[0]);
}
function checklistCard(view){
  const lists={
    purchasing:['Supplier registration','Purchase quotations','Purchase invoices','Payment recording','Outstanding balances'],
    sales:['Customer registration','Sales orders','Quotation approval','VAT calculation','Sales returns','Customer payment'],
    accounting:['Cash and bank accounts','Accounts receivable','Accounts payable','General ledger','Journal entries','Financial statements','VAT reports'],
    crm:['Customer and supplier profiles','Contact information','Transaction history','Payment history','Credit limits','Notes and communication'],
    warehouse:['Stock transfers','Receiving and dispatch','Stock counts','Location management','Loading records','Safety and handling'],
    hr:['Employee policies','Departments','Attendance','Leave records','Payroll','User permissions'],
    reports:['Daily revenue','Monthly revenue','Stock valuation','Profit and loss','Customer totals','Supplier totals','Inventory movement'],
    logistics:['Delivery scheduling','Dispatch records','Vehicle records','Proof of delivery','Customer confirmation','Warehouse reports'],
    configuration:['Company profile','Currency and tax settings','Invoice numbering','Financial periods','Warehouse settings','Document templates']
  };
  return `<div class="card"><div class="card-head"><h2>${view==='configuration'?'System Checklist':'Operational Checklist'}</h2><span class="badge info">${lists[view]?.length||0} items</span></div><div class="checklist">${(lists[view]||[]).map((x,i)=>`<label><input type="checkbox" ${i<2?'checked':''}> ${x}</label>`).join('')}</div></div>`;
}

function pos(){
  document.getElementById('content').innerHTML=`${head('Point of Sale','Fast checkout for counter sales')}
  <div class="pos-layout"><div><div class="table-tools"><input id="posSearch" placeholder="Search products..."></div><div class="pos-grid" id="posGrid">${posCards()}</div></div><div class="card cart"><div class="card-head"><h2>Current sale</h2><button class="text-link" id="clearCart">Clear</button></div><div id="cartRows">${cartRows()}</div></div></div>`;
  document.querySelectorAll('.pos-item button').forEach((b,i)=>b.onclick=()=>{cart.push(products[i]);renderCart();toast(`${products[i].name} added`)});
  document.getElementById('clearCart').onclick=()=>{cart=[];renderCart()};
  document.getElementById('posSearch').oninput=e=>{const q=e.target.value.toLowerCase();document.getElementById('posGrid').innerHTML=posCards(products.filter(p=>p.name.toLowerCase().includes(q)));document.querySelectorAll('.pos-item button').forEach(b=>b.onclick=()=>{const p=products.find(x=>x.code===b.dataset.code);cart.push(p);renderCart()})};
}
function posCards(list=products){return list.map(p=>`<div class="pos-item"><span class="product-box">${icons.pos}</span><strong>${p.name}</strong><small>${p.code} · ${p.stock} in stock</small><button data-code="${p.code}">${(p.cost).toLocaleString()} Birr · Add</button></div>`).join('')}
function cartRows(){const total=cart.reduce((s,p)=>s+p.cost,0);return `<div>${cart.map(p=>`<div class="cart-row"><span>${p.name}</span><strong>${p.cost.toLocaleString()} Birr</strong></div>`).join('')||'<div class="cart-row"><span>No items selected</span></div>'}</div><div class="cart-total"><span>Total</span><span>${total.toLocaleString()} Birr</span></div><button class="primary-btn" id="checkoutBtn">Complete sale</button>`}
function renderCart(){document.getElementById('cartRows').innerHTML=cartRows();document.getElementById('checkoutBtn').onclick=()=>{if(!cart.length)return toast('Add a product first');cart=[];renderCart();toast('Sale completed successfully')}}

function openProductModal(){
  openModal('Add inventory product',`<div class="field"><label>Product name</label><input id="newName" value="Steel Angle 50mm"></div><div class="field"><label>SKU / code</label><input id="newCode" value="STL-AN-50"></div><div class="field"><label>Category</label><select><option>Angle</option><option>Rebar</option><option>Plate</option></select></div><div class="field"><label>Opening stock</label><input id="newStock" type="number" value="50"></div><div class="modal-actions"><button class="secondary-btn" id="cancelModal">Cancel</button><button class="primary-btn" id="saveProduct">Save product</button></div>`);
  document.getElementById('cancelModal').onclick=closeModal;
  document.getElementById('saveProduct').onclick=()=>{const name=document.getElementById('newName').value,code=document.getElementById('newCode').value,stock=+document.getElementById('newStock').value;products.push({code,name,category:'Angle',stock,unit:'pieces',cost:520,status:'In Stock'});closeModal();inventory();toast('Product added successfully')};
}
function openGenericModal(title){openModal(`Create ${title}`,`<div class="field"><label>Reference</label><input value="${title.toUpperCase().slice(0,3)}-2026-001"></div><div class="field"><label>Name</label><input placeholder="Enter name"></div><div class="field"><label>Notes</label><input placeholder="Optional notes"></div><div class="modal-actions"><button class="secondary-btn" id="cancelModal">Cancel</button><button class="primary-btn" id="saveGeneric">Create</button></div>`);document.getElementById('cancelModal').onclick=closeModal;document.getElementById('saveGeneric').onclick=()=>{closeModal();toast(`${title} created successfully`)}}
function openModal(title,body){document.getElementById('modalTitle').textContent=title;document.getElementById('modalBody').innerHTML=body;document.getElementById('modalBackdrop').classList.add('open')}
function closeModal(){document.getElementById('modalBackdrop').classList.remove('open')}
document.getElementById('closeModal').onclick=closeModal;document.getElementById('modalBackdrop').onclick=e=>{if(e.target.id==='modalBackdrop')closeModal()};

function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
function bindPageActions(){document.getElementById('exportBtn')?.addEventListener('click',()=>toast('Dashboard report exported'))}

function navigate(view){
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
  document.getElementById('sidebar').classList.remove('open');
  if(view==='dashboard')dashboard(); else if(view==='inventory')inventory(); else if(view==='pos')pos(); else genericModule(view);
}
document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',()=>navigate(el.dataset.view)));
document.getElementById('menuBtn').onclick=()=>document.getElementById('sidebar').classList.toggle('open');
document.getElementById('quickAdd').onclick=()=>openModal('Quick Add','<div class="modules-grid"><button class="module-card" onclick="openProductModal()"><span class="module-icon">'+icons.inventory+'</span><h3>Inventory product</h3><p>Create a new steel product</p></button><button class="module-card" onclick="openGenericModal(\'Sales invoice\')"><span class="module-icon">'+icons.sales+'</span><h3>Sales invoice</h3><p>Create a customer invoice</p></button><button class="module-card" onclick="openGenericModal(\'Purchase order\')"><span class="module-icon">'+icons.purchasing+'</span><h3>Purchase order</h3><p>Create a supplier order</p></button></div>');
document.getElementById('globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){const q=e.target.value.toLowerCase();if(q.includes('pos')||q.includes('sale'))navigate('pos');else if(q.includes('inventory')||q.includes('stock'))navigate('inventory');else toast(`Searching for "${e.target.value}"`)}})
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.getElementById('globalSearch').focus()} if(e.key==='Escape')closeModal});
navigate('dashboard');

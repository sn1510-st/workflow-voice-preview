/* Local In-Memory Mock Adapter for GitHub Pages Static Demo Preview.
 * Zero network requests, zero backend dependencies, zero real credentials.
 * Uses fictional Indian sample data only.
 */
window.WFV = window.WFV || {};

(function () {
  const isoDay = (offsetDays = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  };
  const isoNow = () => new Date().toISOString();
  const clone = (v) => JSON.parse(JSON.stringify(v));

  const CURRENCIES = [
    { code: 'INR', symbol: '₹', label: 'Indian Rupee (₹)' },
    { code: 'USD', symbol: '$', label: 'US Dollar ($)' },
    { code: 'EUR', symbol: '€', label: 'Euro (€)' },
    { code: 'GBP', symbol: '£', label: 'British Pound (£)' },
  ];

  const MODULES = {
    retail: {
      label: 'Retail & Kirana',
      subtitle: 'Inventory, sales, purchases, customer credit & smart reordering',
      accent: 'coral',
      nav: [
        { id: 'overview', label: 'Dashboard', icon: 'grid' },
        { id: 'sales', label: 'Sales & Ledger', icon: 'receipt' },
        { id: 'inventory', label: 'Inventory', icon: 'box' },
        { id: 'customers', label: 'Customers & Credit', icon: 'users' },
        { id: 'reorder', label: 'Reorder List', icon: 'refresh' },
        { id: 'reports', label: 'Reports', icon: 'chart' },
        { id: 'activity', label: 'Audit Trail', icon: 'history' },
      ],
      features: { inventory: true, credit_balances: true, reordering: true, dairy_supply: false, batch_expiry: false, service_bookings: false, bulk_orders: false },
      starter_products: [
        { name: 'Basmati Rice', unit: 'kg', unit_price: 120, cost_price: 98, stock_qty: 45, reorder_level: 15, category: 'Grains' },
        { name: 'Wheat Atta', unit: 'kg', unit_price: 52, cost_price: 43, stock_qty: 60, reorder_level: 20, category: 'Grains' },
      ],
      voice_prompts: [
        "Show me today's revenue",
        'Ramesh paid 2,000 rupees',
        'Which products are running low?',
        'आज की कुल बिक्री कितनी हुई?',
        'Prepare my reorder list',
      ],
    },
    dairy: {
      label: 'Dairy & Milk Supply',
      subtitle: 'Daily milk delivery, customer accounts, monthly bills & payments',
      accent: 'lime',
      nav: [
        { id: 'overview', label: 'Dashboard', icon: 'grid' },
        { id: 'dairy', label: 'Daily Supply', icon: 'droplet' },
        { id: 'inventory', label: 'Dairy Products', icon: 'box' },
        { id: 'customers', label: 'Monthly Accounts', icon: 'users' },
        { id: 'sales', label: 'Bills & Payments', icon: 'receipt' },
        { id: 'reports', label: 'Reports', icon: 'chart' },
        { id: 'activity', label: 'Audit Trail', icon: 'history' },
      ],
      features: { inventory: true, credit_balances: true, reordering: true, dairy_supply: true, batch_expiry: false, service_bookings: false, bulk_orders: false },
      starter_products: [
        { name: 'Full Cream Milk', unit: 'L', unit_price: 68, cost_price: 56, stock_qty: 95, reorder_level: 30, category: 'Milk' },
        { name: 'Fresh Curd', unit: 'kg', unit_price: 90, cost_price: 68, stock_qty: 14, reorder_level: 10, category: 'Cultured' },
      ],
      voice_prompts: [
        "Show me today's revenue",
        'Which products are running low?',
        "Show this month's performance",
        'Undo my last transaction',
      ],
    },
    pharmacy: {
      label: 'Pharmacy & Medical',
      subtitle: 'Medicine stock, batch numbers, expiry alerts & sales tracking',
      accent: 'coral',
      nav: [
        { id: 'overview', label: 'Dashboard', icon: 'grid' },
        { id: 'sales', label: 'Sales & Bills', icon: 'receipt' },
        { id: 'inventory', label: 'Medicine & Batches', icon: 'box' },
        { id: 'reorder', label: 'Reorder List', icon: 'refresh' },
        { id: 'reports', label: 'Reports', icon: 'chart' },
        { id: 'activity', label: 'Audit Trail', icon: 'history' },
      ],
      features: { inventory: true, credit_balances: false, reordering: true, dairy_supply: false, batch_expiry: true, service_bookings: false, bulk_orders: false },
      starter_products: [{ name: 'Paracetamol 500mg', unit: 'strip', unit_price: 22, cost_price: 15, stock_qty: 40, reorder_level: 15, category: 'Fever', batch_number: 'PCM-26A', expiry_date: '2027-08-31' }],
      voice_prompts: ["Show me today's revenue", 'Which products are running low?'],
    },
    hardware: { label: 'Hardware & Tools', subtitle: 'Units, sales, supplier purchases & customer dues', accent: 'coral', nav: [], features: { inventory: true, credit_balances: true, reordering: true }, starter_products: [], voice_prompts: ["Show me today's revenue"] },
    wholesale: { label: 'Wholesale Distribution', subtitle: 'Bulk inventory, orders & ledger accounts', accent: 'lime', nav: [], features: { inventory: true, credit_balances: true, reordering: true, bulk_orders: true }, starter_products: [], voice_prompts: ["Show me today's revenue"] },
    services: { label: 'Service Studio', subtitle: 'Clients, bookings, tasks & invoices', accent: 'coral', nav: [], features: { inventory: false, credit_balances: true, reordering: false, service_bookings: true }, starter_products: [], voice_prompts: ["Show me today's revenue"] },
    other: { label: 'Other SMB', subtitle: 'Flexible sales, inventory & accounts', accent: 'lime', nav: [], features: { inventory: true, credit_balances: true, reordering: true }, starter_products: [], voice_prompts: ["Show me today's revenue"] },
  };
  ['hardware', 'wholesale', 'services', 'other'].forEach((k) => {
    MODULES[k].nav = clone(MODULES.retail.nav);
  });

  function initialStore() {
    return {
      loggedIn: false,
      nextId: 500,
      user: {
        id: 1,
        full_name: 'Ananya Kulkarni',
        email: 'demo@example.invalid',
        phone: '9000000000',
        active_business_id: 1,
      },
      businesses: [
        { id: 1, owner_id: 1, name: 'Shree Lakshmi Kirana', business_type: 'retail', currency: 'INR', currency_symbol: '₹', preferred_language: 'en-IN', address: 'FC Road, Pune (Demo)', setup_completed: 1 },
        { id: 2, owner_id: 1, name: 'Gokul Fresh Dairy', business_type: 'dairy', currency: 'INR', currency_symbol: '₹', preferred_language: 'en-IN', address: 'Kothrud, Pune (Demo)', setup_completed: 1 },
      ],
      products: [
        { id: 101, business_id: 1, name: 'Basmati Rice', sku: 'GRN-01', category: 'Grains', unit: 'kg', unit_price: 120, cost_price: 98, stock_qty: 45, reorder_level: 15, is_service: 0, is_active: 1 },
        { id: 102, business_id: 1, name: 'Wheat Atta', sku: 'GRN-02', category: 'Grains', unit: 'kg', unit_price: 52, cost_price: 43, stock_qty: 60, reorder_level: 20, is_service: 0, is_active: 1 },
        { id: 103, business_id: 1, name: 'Sunflower Oil', sku: 'OIL-01', category: 'Oil', unit: 'L', unit_price: 165, cost_price: 142, stock_qty: 8, reorder_level: 12, is_service: 0, is_active: 1 },
        { id: 104, business_id: 1, name: 'Sugar', sku: 'ESS-01', category: 'Essentials', unit: 'kg', unit_price: 46, cost_price: 39, stock_qty: 6, reorder_level: 15, is_service: 0, is_active: 1 },
        { id: 105, business_id: 1, name: 'Toor Dal', sku: 'PUL-01', category: 'Pulses', unit: 'kg', unit_price: 155, cost_price: 130, stock_qty: 7, reorder_level: 12, is_service: 0, is_active: 1 },
        { id: 106, business_id: 1, name: 'Assam Tea', sku: 'BEV-01', category: 'Beverages', unit: 'pack', unit_price: 140, cost_price: 115, stock_qty: 18, reorder_level: 10, is_service: 0, is_active: 1 },
        { id: 107, business_id: 1, name: 'Masala Chai Spice', sku: 'SPC-01', category: 'Spices', unit: 'pack', unit_price: 85, cost_price: 62, stock_qty: 3, reorder_level: 8, is_service: 0, is_active: 1 },
        { id: 201, business_id: 2, name: 'Full Cream Milk', sku: 'DRY-01', category: 'Milk', unit: 'L', unit_price: 68, cost_price: 56, stock_qty: 110, reorder_level: 30, is_service: 0, is_active: 1 },
        { id: 202, business_id: 2, name: 'Toned Milk', sku: 'DRY-02', category: 'Milk', unit: 'L', unit_price: 56, cost_price: 46, stock_qty: 85, reorder_level: 35, is_service: 0, is_active: 1 },
        { id: 203, business_id: 2, name: 'Fresh Curd', sku: 'DRY-03', category: 'Cultured', unit: 'kg', unit_price: 90, cost_price: 68, stock_qty: 14, reorder_level: 10, is_service: 0, is_active: 1 },
        { id: 204, business_id: 2, name: 'Malai Paneer', sku: 'DRY-04', category: 'Paneer', unit: 'kg', unit_price: 380, cost_price: 300, stock_qty: 5, reorder_level: 8, is_service: 0, is_active: 1 },
      ],
      customers: [
        { id: 11, business_id: 1, name: 'Ramesh Verma', phone: 'Demo only', address: 'Shivajinagar (Sample)', balance_due: 3450, notes: 'Regular credit account', is_active: 1 },
        { id: 12, business_id: 1, name: 'Sunita Deshmukh', phone: 'Demo only', address: 'Deccan (Sample)', balance_due: 1870, notes: '', is_active: 1 },
        { id: 13, business_id: 1, name: 'Vikram Joshi', phone: 'Demo only', address: 'Model Colony (Sample)', balance_due: 2400, notes: '', is_active: 1 },
        { id: 14, business_id: 1, name: 'Meena Patil', phone: 'Demo only', address: 'Aundh (Sample)', balance_due: 0, notes: '', is_active: 1 },
        { id: 21, business_id: 2, name: 'Sharma Family', phone: 'Demo only', address: 'Kothrud (Sample)', balance_due: 1480, daily_supply_item: 'Full Cream Milk', daily_supply_qty: 2, is_active: 1 },
        { id: 22, business_id: 2, name: 'Kavita Nair', phone: 'Demo only', address: 'Karve Nagar (Sample)', balance_due: 890, daily_supply_item: 'Toned Milk', daily_supply_qty: 1.5, is_active: 1 },
      ],
      transactions: [
        { id: 301, business_id: 1, tx_type: 'sale', amount: 1440, paid_amount: 1440, customer_id: 14, customer_name: 'Meena Patil', product_id: 101, product_name: 'Basmati Rice', quantity: 12, unit: 'kg', payment_method: 'upi', status: 'completed', category: 'Sale', description: 'Sale: 12 kg Basmati Rice — Meena Patil', tx_date: isoDay(0), created_at: isoNow(), source: 'voice' },
        { id: 302, business_id: 1, tx_type: 'sale', amount: 840, paid_amount: 0, customer_id: 11, customer_name: 'Ramesh Verma', product_id: 106, product_name: 'Assam Tea', quantity: 6, unit: 'pack', payment_method: 'credit', status: 'pending', category: 'Sale', description: 'Sale: 6 pack Assam Tea — Ramesh Verma', tx_date: isoDay(0), created_at: isoNow(), source: 'voice' },
        { id: 303, business_id: 1, tx_type: 'payment', amount: 1500, paid_amount: 1500, customer_id: 12, customer_name: 'Sunita Deshmukh', product_name: '', quantity: 0, unit: '', payment_method: 'cash', status: 'completed', category: 'Payment', description: 'Payment received from Sunita Deshmukh (cash)', tx_date: isoDay(-1), created_at: isoNow(), source: 'voice' },
        { id: 304, business_id: 1, tx_type: 'expense', amount: 650, paid_amount: 650, customer_name: '', product_name: '', quantity: 0, unit: '', payment_method: 'cash', status: 'completed', category: 'Transport', description: 'Transport & unloading charges', tx_date: isoDay(-1), created_at: isoNow(), source: 'ui' },
        { id: 305, business_id: 1, tx_type: 'sale', amount: 2680, paid_amount: 2680, customer_name: 'Walk-in', product_name: 'Wheat Atta', quantity: 20, unit: 'kg', payment_method: 'cash', status: 'completed', category: 'Sale', description: 'Counter grocery bundle', tx_date: isoDay(-2), created_at: isoNow(), source: 'ui' },
        { id: 306, business_id: 1, tx_type: 'purchase', amount: 4200, paid_amount: 4200, customer_name: '', product_name: 'Basmati Rice', quantity: 40, unit: 'kg', payment_method: 'bank', status: 'completed', category: 'Inventory', description: 'Wholesale grain restock', tx_date: isoDay(-4), created_at: isoNow(), source: 'ui' },
        { id: 307, business_id: 1, tx_type: 'sale', amount: 3120, paid_amount: 3120, customer_name: 'Walk-in', product_name: 'Assam Tea', quantity: 10, unit: 'pack', payment_method: 'upi', status: 'completed', category: 'Sale', description: 'Bulk tea & oil sale', tx_date: isoDay(-6), created_at: isoNow(), source: 'ui' },
        { id: 308, business_id: 1, tx_type: 'sale', amount: 4850, paid_amount: 4850, customer_name: 'Walk-in', product_name: 'Basmati Rice', quantity: 25, unit: 'kg', payment_method: 'upi', status: 'completed', category: 'Sale', description: 'Weekend family orders', tx_date: isoDay(-9), created_at: isoNow(), source: 'ui' },
        { id: 309, business_id: 1, tx_type: 'sale', amount: 3890, paid_amount: 3890, customer_name: 'Vikram Joshi', product_name: 'Sunflower Oil', quantity: 12, unit: 'L', payment_method: 'cash', status: 'completed', category: 'Sale', description: 'Monthly pantry order', tx_date: isoDay(-12), created_at: isoNow(), source: 'ui' },
        { id: 401, business_id: 2, tx_type: 'dairy_supply', amount: 136, paid_amount: 0, customer_id: 21, customer_name: 'Sharma Family', product_id: 201, product_name: 'Full Cream Milk', quantity: 2, unit: 'L', payment_method: 'credit', status: 'pending', category: 'Dairy Supply', description: 'Daily Supply: 2 L Full Cream Milk — Sharma Family', tx_date: isoDay(0), created_at: isoNow(), source: 'voice' },
        { id: 402, business_id: 2, tx_type: 'dairy_supply', amount: 84, paid_amount: 0, customer_id: 22, customer_name: 'Kavita Nair', product_id: 202, product_name: 'Toned Milk', quantity: 1.5, unit: 'L', payment_method: 'credit', status: 'pending', category: 'Dairy Supply', description: 'Daily Supply: 1.5 L Toned Milk — Kavita Nair', tx_date: isoDay(0), created_at: isoNow(), source: 'voice' },
      ],
      dairySupplies: [
        { id: 1, business_id: 2, customer_id: 21, customer_name: 'Sharma Family', product_name: 'Full Cream Milk', quantity: 2, unit: 'L', total_amount: 136, supply_date: isoDay(0), billing_month: isoDay(0).slice(0, 7) },
        { id: 2, business_id: 2, customer_id: 22, customer_name: 'Kavita Nair', product_name: 'Toned Milk', quantity: 1.5, unit: 'L', total_amount: 84, supply_date: isoDay(0), billing_month: isoDay(0).slice(0, 7) },
      ],
      bookings: [],
      reorder: [
        { id: 1, business_id: 1, product_id: 103, product_name: 'Sunflower Oil', current_qty: 8, suggested_qty: 16, unit: 'L', estimated_cost: 2272, supplier_name: 'Sahyadri Agro (Sample)', status: 'open' },
        { id: 2, business_id: 1, product_id: 104, product_name: 'Sugar', current_qty: 6, suggested_qty: 24, unit: 'kg', estimated_cost: 936, supplier_name: 'Deccan Traders (Sample)', status: 'open' },
        { id: 3, business_id: 1, product_id: 105, product_name: 'Toor Dal', current_qty: 7, suggested_qty: 17, unit: 'kg', estimated_cost: 2210, supplier_name: 'Sahyadri Agro (Sample)', status: 'open' },
        { id: 4, business_id: 1, product_id: 107, product_name: 'Masala Chai Spice', current_qty: 3, suggested_qty: 13, unit: 'pack', estimated_cost: 806, supplier_name: 'Pune Spice House (Sample)', status: 'open' },
      ],
      activity: [
        { id: 1, business_id: 1, action: 'create_sale', summary: 'Sample voice sale: 12 kg Basmati Rice — Meena Patil', source: 'voice', created_at: isoNow() },
        { id: 2, business_id: 1, action: 'create_sale', summary: 'Sample credit sale: 6 pack Assam Tea — Ramesh Verma', source: 'voice', created_at: isoNow() },
        { id: 3, business_id: 1, action: 'create_payment', summary: 'Sample payment: ₹1,500 from Sunita Deshmukh', source: 'voice', created_at: isoNow() },
        { id: 4, business_id: 2, action: 'create_dairy_supply', summary: 'Sample daily supply: 2 L Full Cream Milk — Sharma Family', source: 'voice', created_at: isoNow() },
      ],
      voiceMessages: {},
    };
  }

  let db = initialStore();
  const nextId = () => ++db.nextId;

  function enrichBiz(b) {
    return { ...clone(b), module_config: clone(MODULES[b.business_type] || MODULES.retail) };
  }

  function authPayload() {
    return {
      user: clone(db.user),
      businesses: db.businesses.map(enrichBiz),
    };
  }

  function computeDashboard(bizId) {
    const prods = db.products.filter((p) => p.business_id === bizId && p.is_active);
    const custs = db.customers.filter((c) => c.business_id === bizId && c.is_active);
    const txs = db.transactions.filter((t) => t.business_id === bizId && t.status !== 'voided');
    const today = isoDay(0);
    const salesTxs = txs.filter((t) => ['sale', 'dairy_supply', 'service_invoice'].includes(t.tx_type));
    const todaySales = salesTxs.filter((t) => t.tx_date === today);
    const monthSales = salesTxs.reduce((s, t) => s + Number(t.amount || 0), 0);
    const monthExp = txs.filter((t) => ['expense', 'purchase'].includes(t.tx_type)).reduce((s, t) => s + Number(t.amount || 0), 0);
    const lowStock = prods.filter((p) => !p.is_service && Number(p.stock_qty) <= Number(p.reorder_level));
    const duesCust = custs.filter((c) => Number(c.balance_due) > 0).sort((a, b) => b.balance_due - a.balance_due);
    const outstanding = duesCust.reduce((s, c) => s + Number(c.balance_due || 0), 0);

    const daily = [];
    for (let i = 13; i >= 0; i--) {
      const key = isoDay(-i);
      const dayDate = new Date(key + 'T00:00:00');
      const lbl = dayDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      const saleSum = salesTxs.filter((t) => t.tx_date === key).reduce((s, t) => s + Number(t.amount || 0), 0);
      const outSum = txs.filter((t) => t.tx_date === key && ['expense', 'purchase'].includes(t.tx_type)).reduce((s, t) => s + Number(t.amount || 0), 0);
      daily.push({ date: key, label: lbl, sales: saleSum, outflow: outSum, payments: 0 });
    }
    const weekly = [3, 2, 1, 0].map((w) => {
      const slice = daily.slice(Math.max(0, 14 - (w + 1) * 4), 14 - w * 4);
      const rev = slice.reduce((s, x) => s + x.sales, 0);
      return { label: `Wk ${4 - w}`, range: slice.length ? `${slice[0].label}` : '', revenue: rev };
    });
    const invMap = {};
    prods.forEach((p) => { invMap[p.category] = (invMap[p.category] || 0) + Number(p.stock_qty) * Number(p.unit_price); });
    const expMap = {};
    txs.filter((t) => ['expense', 'purchase'].includes(t.tx_type)).forEach((t) => { expMap[t.category] = (expMap[t.category] || 0) + Number(t.amount); });

    return {
      kpis: {
        total_revenue: monthSales,
        today_sales: todaySales.reduce((s, t) => s + Number(t.amount || 0), 0),
        today_orders: todaySales.length,
        week_revenue: daily.slice(-7).reduce((s, x) => s + x.sales, 0),
        month_revenue: monthSales,
        prev_month_revenue: Math.round(monthSales * 0.86),
        month_growth_pct: 14.2,
        month_expenses: monthExp,
        month_profit_est: monthSales - monthExp,
        payments_received_month: txs.filter((t) => t.tx_type === 'payment').reduce((s, t) => s + Number(t.amount || 0), 0),
        outstanding_balances: outstanding,
        pending_customers: duesCust.length,
        pending_payments_amount: outstanding,
        pending_payments_count: duesCust.length,
        total_products: prods.length,
        inventory_value: Math.round(prods.reduce((s, p) => s + Number(p.stock_qty) * Number(p.unit_price), 0)),
        low_stock_count: lowStock.length,
      },
      charts: {
        daily_sales: daily,
        weekly_revenue: weekly,
        inventory_distribution: Object.entries(invMap).map(([category, value]) => ({ category, value: Math.round(value) })),
        expense_breakdown: Object.entries(expMap).map(([category, amount]) => ({ category, amount: Math.round(amount) })),
        top_dues: clone(duesCust.slice(0, 6)),
      },
      low_stock_items: clone(lowStock),
      expiring_soon: [],
      recent_transactions: clone(db.transactions.filter((t) => t.business_id === bizId).slice(0, 10)),
      activity_timeline: clone(db.activity.filter((a) => a.business_id === bizId).slice(0, 12)),
    };
  }

  function handleScriptedVoice(bizId, text) {
    const raw = String(text || '').trim();
    const low = raw.toLowerCase();
    const isHi = /[\u0900-\u097F]/.test(raw);
    const biz = db.businesses.find((b) => b.id === bizId) || db.businesses[0];
    const dash = computeDashboard(bizId);
    const sym = biz.currency_symbol || '₹';

    const pushLog = (role, msg, extra = {}) => {
      db.voiceMessages[bizId] = db.voiceMessages[bizId] || [];
      db.voiceMessages[bizId].push({ id: nextId(), role, text: msg, payload: extra, created_at: isoNow() });
    };
    pushLog('user', raw);

    let reply = '';
    let intent = 'demo_reply';
    let navigate = null;
    let refresh_dashboard = false;
    let detected_language = isHi ? 'hi' : 'en';

    if (low.includes('revenue') || low.includes('sales') || raw.includes('बिक्री')) {
      intent = 'today_revenue';
      reply = isHi
        ? `डेमो डेटा के अनुसार आज की बिक्री ${sym}${dash.kpis.today_sales.toLocaleString('en-IN')} (${dash.kpis.today_orders} ऑर्डर) है।`
        : `Sample preview: today's sales are ${sym}${dash.kpis.today_sales.toLocaleString('en-IN')} across ${dash.kpis.today_orders} orders.`;
    } else if (low.includes('low') || raw.includes('खत्म') || raw.includes('कम स्टॉक')) {
      intent = 'low_stock';
      navigate = 'inventory';
      const names = dash.low_stock_items.map((p) => p.name).slice(0, 4).join(', ');
      reply = isHi
        ? `${dash.low_stock_items.length} डेमो सामान कम स्टॉक में हैं: ${names}।`
        : `${dash.low_stock_items.length} sample items are running low: ${names || 'none'}.`;
    } else if (low.includes('reorder')) {
      intent = 'reorder_list';
      navigate = 'reorder';
      reply = `Opened the sample reorder list with ${dash.low_stock_items.length} suggested restock items.`;
    } else if (low.includes('ramesh') && (low.includes('paid') || low.includes('pay'))) {
      const cust = db.customers.find((c) => c.business_id === bizId && c.name.toLowerCase().includes('ramesh'));
      if (cust) {
        const amt = 2000;
        cust.balance_due = Math.max(0, Number(cust.balance_due) - amt);
        db.transactions.unshift({
          id: nextId(), business_id: bizId, tx_type: 'payment', amount: amt, paid_amount: amt,
          customer_id: cust.id, customer_name: cust.name, payment_method: 'cash', status: 'completed',
          category: 'Payment', description: `Demo voice payment from ${cust.name}`, tx_date: isoDay(0), created_at: isoNow(), source: 'voice',
        });
        db.activity.unshift({ id: nextId(), business_id: bizId, action: 'create_payment', summary: `Preview payment: ${sym}${amt} from ${cust.name}`, source: 'voice', created_at: isoNow() });
        refresh_dashboard = true;
        reply = `Demo preview: recorded ${sym}${amt.toLocaleString('en-IN')} payment from ${cust.name}. Sample balance is now ${sym}${cust.balance_due.toLocaleString('en-IN')}.`;
      }
    } else if (low.includes('month') || low.includes('performance')) {
      intent = 'month_performance';
      navigate = 'reports';
      reply = `Sample monthly revenue is ${sym}${dash.kpis.month_revenue.toLocaleString('en-IN')} with estimated profit ${sym}${dash.kpis.month_profit_est.toLocaleString('en-IN')}.`;
    } else if (low.includes('customer')) {
      navigate = 'customers';
      reply = 'Opening the sample customers screen.';
    } else if (low.includes('inventory')) {
      navigate = 'inventory';
      reply = 'Opening the sample inventory screen.';
    } else {
      reply = isHi
        ? 'यह एक इंटरैक्टिव UI प्रीव्यू है। आज़माएँ: "आज की कुल बिक्री कितनी हुई?", "कौन से प्रोडक्ट का स्टॉक कम है?"'
        : 'This is a scripted UI preview (no live AI backend connected). Try: "Show me today\'s revenue", "Which products are running low?", "Ramesh paid 2,000 rupees", or "Prepare my reorder list".';
    }

    const res = {
      session_id: 1,
      reply,
      intent,
      status: 'ok',
      detected_language,
      reply_lang: isHi ? 'hi-IN' : 'en-IN',
      refresh_dashboard,
      navigate,
      control_action: null,
      requires_confirmation: false,
      confirmation_action: null,
      data: {},
    };
    pushLog('assistant', reply, res);
    return res;
  }

  WFV.api = {
    async request(path, options = {}) {
      const method = (options.method || 'GET').toUpperCase();
      const body = options.body || {};
      const cleanPath = String(path || '').split('?')[0];

      // Small delay so transitions feel natural without hitting any network
      await new Promise((r) => setTimeout(r, 40));

      if (cleanPath === '/api/businesses/catalog') {
        return { currencies: clone(CURRENCIES), modules: clone(MODULES) };
      }
      if (cleanPath === '/api/auth/me') {
        if (!db.loggedIn) {
          const err = new Error('Preview mode: click Sign In or Use Demo.');
          err.status = 401;
          throw err;
        }
        return authPayload();
      }
      if (cleanPath === '/api/auth/login') {
        db.loggedIn = true;
        return authPayload();
      }
      if (cleanPath === '/api/auth/signup') {
        db.loggedIn = true;
        db.user.full_name = body.full_name || 'Demo Owner';
        db.user.email = body.email || 'demo@example.invalid';
        return { ...authPayload(), needs_setup: false };
      }
      if (cleanPath === '/api/auth/logout') {
        db.loggedIn = false;
        return { ok: true };
      }
      if (cleanPath === '/api/auth/forgot-password') {
        return { ok: true, message: 'Preview mode only: password reset emails are disabled in the static demo.', prototype_reset_token: null };
      }
      if (cleanPath === '/api/auth/reset-password') {
        return { ok: true, message: 'Preview mode: password reset is simulated.' };
      }
      if (cleanPath === '/api/voice/config') {
        return { provider_mode: 'static_preview', webrtc_connect_ready: false, embed_enabled: false, publishable_key: null, api_configured: false, docs_note: 'Interactive UI Preview — Sample Data Only (no live voice backend).' };
      }
      if (cleanPath === '/api/voice/catalog') {
        return { source: 'static_preview', voices: [{ id: 'preview-demo', display: 'Scripted Preview Voice', locales: ['en-IN', 'hi-IN'] }] };
      }
      if (cleanPath === '/api/businesses' && method === 'POST') {
        const b = {
          id: nextId(), owner_id: 1, name: body.name || 'New Demo Business',
          business_type: body.business_type || 'retail', currency: body.currency || 'INR',
          currency_symbol: (CURRENCIES.find((c) => c.code === body.currency) || CURRENCIES[0]).symbol,
          preferred_language: body.preferred_language || 'en-IN', address: body.address || '', setup_completed: 1,
        };
        db.businesses.push(b);
        db.user.active_business_id = b.id;
        return enrichBiz(b);
      }

      const mAct = cleanPath.match(/^\/api\/businesses\/(\d+)\/activate$/);
      if (mAct) {
        const id = Number(mAct[1]);
        db.user.active_business_id = id;
        const found = db.businesses.find((x) => x.id === id) || db.businesses[0];
        return { ok: true, active_business: enrichBiz(found) };
      }

      const mBiz = cleanPath.match(/^\/api\/businesses\/(\d+)\/(.*)$/);
      if (mBiz) {
        const bizId = Number(mBiz[1]);
        const sub = mBiz[2];
        if (sub === 'dashboard') return computeDashboard(bizId);
        if (sub === 'setup' && method === 'POST') {
          const b = db.businesses.find((x) => x.id === bizId) || db.businesses[0];
          Object.assign(b, { name: body.name || b.name, business_type: body.business_type || b.business_type, setup_completed: 1 });
          return { ok: true, business: enrichBiz(b) };
        }
        if (sub === 'products' && method === 'GET') {
          return { items: clone(db.products.filter((p) => p.business_id === bizId && p.is_active)) };
        }
        if (sub === 'products' && method === 'POST') {
          const p = { id: nextId(), business_id: bizId, sku: body.sku || '', category: body.category || 'General', unit: body.unit || 'unit', unit_price: Number(body.unit_price || 0), cost_price: Number(body.cost_price || 0), stock_qty: Number(body.stock_qty || 0), reorder_level: Number(body.reorder_level || 5), is_service: body.is_service ? 1 : 0, is_active: 1, name: body.name || 'New Item' };
          db.products.push(p);
          return clone(p);
        }
        const mDelProd = sub.match(/^products\/(\d+)$/);
        if (mDelProd && method === 'DELETE') {
          const pid = Number(mDelProd[1]);
          const p = db.products.find((x) => x.business_id === bizId && x.id === pid);
          if (p) p.is_active = 0;
          db.reorder.filter((r) => r.business_id === bizId && r.product_id === pid && r.status === 'open').forEach((r) => { r.status = 'dismissed'; });
          return { ok: true };
        }
        if (sub === 'customers' && method === 'GET') {
          return { items: clone(db.customers.filter((c) => c.business_id === bizId && c.is_active)) };
        }
        if (sub === 'customers' && method === 'POST') {
          const c = { id: nextId(), business_id: bizId, name: body.name || 'Sample Customer', phone: body.phone ? 'Demo only' : '', address: body.address || '', balance_due: Number(body.balance_due || 0), notes: body.notes || '', is_active: 1 };
          db.customers.push(c);
          return clone(c);
        }
        const mDelCust = sub.match(/^customers\/(\d+)\/delete$/);
        if (mDelCust && method === 'POST') {
          const c = db.customers.find((x) => x.business_id === bizId && x.id === Number(mDelCust[1]));
          if (c) c.is_active = 0;
          return { ok: true };
        }
        if (sub === 'transactions' && method === 'GET') {
          return { items: clone(db.transactions.filter((t) => t.business_id === bizId)) };
        }
        if (sub === 'transactions' && method === 'POST') {
          const prod = db.products.find((p) => p.id === Number(body.product_id));
          const cust = db.customers.find((c) => c.id === Number(body.customer_id));
          const qty = Number(body.quantity || 1);
          const amt = Number(body.amount || (prod ? prod.unit_price * qty : 0));
          const tx = {
            id: nextId(), business_id: bizId, tx_type: body.tx_type || 'sale', amount: amt,
            paid_amount: body.payment_method === 'credit' ? 0 : amt,
            customer_id: cust ? cust.id : null, customer_name: cust ? cust.name : '',
            product_id: prod ? prod.id : null, product_name: prod ? prod.name : '',
            quantity: qty, unit: prod ? prod.unit : (body.unit || 'unit'),
            payment_method: body.payment_method || 'cash', status: body.payment_method === 'credit' ? 'pending' : 'completed',
            category: body.category || body.tx_type || 'Sale',
            description: body.description || `${body.tx_type || 'sale'}: ${prod ? prod.name : amt}`,
            tx_date: isoDay(0), created_at: isoNow(), source: 'ui',
          };
          if (prod && body.tx_type === 'sale') prod.stock_qty = Math.max(0, Number(prod.stock_qty) - qty);
          if (prod && body.tx_type === 'inventory_adjust') prod.stock_qty = Number(prod.stock_qty) + qty;
          if (cust && body.tx_type === 'payment') cust.balance_due = Math.max(0, Number(cust.balance_due) - amt);
          if (cust && body.tx_type === 'sale' && body.payment_method === 'credit') cust.balance_due = Number(cust.balance_due) + amt;
          db.transactions.unshift(tx);
          db.activity.unshift({ id: nextId(), business_id: bizId, action: `create_${tx.tx_type}`, summary: tx.description, source: 'ui', created_at: isoNow() });
          return clone(tx);
        }
        if (sub === 'transactions/undo' && method === 'POST') {
          const last = db.transactions.find((t) => t.business_id === bizId && t.status !== 'voided');
          if (last) last.status = 'voided';
          return { ok: true, reverted: last ? clone(last) : null };
        }
        if (sub === 'dairy/supplies' && method === 'GET') {
          const sup = db.dairySupplies.filter((s) => s.business_id === bizId);
          const accts = db.customers.filter((c) => c.business_id === bizId && c.is_active).map((c) => ({
            customer_id: c.id, customer_name: c.name, balance_due: c.balance_due,
            deliveries: sup.filter((s) => s.customer_id === c.id).length,
            total_qty: sup.filter((s) => s.customer_id === c.id).reduce((sum, s) => sum + Number(s.quantity), 0),
            monthly_bill: sup.filter((s) => s.customer_id === c.id).reduce((sum, s) => sum + Number(s.total_amount), 0),
          }));
          return { month: isoDay(0).slice(0, 7), supplies: clone(sup), monthly_accounts: accts };
        }
        if (sub === 'dairy/supplies' && method === 'POST') {
          const cust = db.customers.find((c) => c.id === Number(body.customer_id));
          const prod = db.products.find((p) => p.id === Number(body.product_id)) || db.products.find((p) => p.business_id === bizId);
          const qty = Number(body.quantity || 1);
          const amt = prod ? qty * Number(prod.unit_price) : qty * 60;
          db.dairySupplies.unshift({ id: nextId(), business_id: bizId, customer_id: cust ? cust.id : 0, customer_name: cust ? cust.name : 'Sample', product_name: prod ? prod.name : 'Milk', quantity: qty, unit: 'L', total_amount: amt, supply_date: isoDay(0), billing_month: isoDay(0).slice(0, 7) });
          return { ok: true };
        }
        if (sub === 'bookings') {
          if (method === 'POST') db.bookings.unshift({ id: nextId(), business_id: bizId, status: 'scheduled', ...body });
          return { items: clone(db.bookings.filter((b) => b.business_id === bizId)) };
        }
        if (sub === 'reorder') {
          return { items: clone(db.reorder.filter((r) => r.business_id === bizId)) };
        }
        if (sub === 'reorder/generate' && method === 'POST') {
          return { ok: true, items: clone(db.reorder.filter((r) => r.business_id === bizId)) };
        }
        const mRe = sub.match(/^reorder\/(\d+)$/);
        if (mRe && method === 'PATCH') {
          const r = db.reorder.find((x) => x.id === Number(mRe[1]));
          if (r) r.status = body.status || r.status;
          return { ok: true };
        }
        if (sub === 'activity') {
          return { items: clone(db.activity.filter((a) => a.business_id === bizId)) };
        }
        if (sub === 'backups') {
          if (method === 'POST') return { ok: true, filename: 'demo-preview-no-disk-backup.db' };
          return { items: [] };
        }
        if (sub === 'voice/history') {
          return { session_id: 1, messages: clone(db.voiceMessages[bizId] || []) };
        }
        if (sub === 'voice/command' && method === 'POST') {
          return handleScriptedVoice(bizId, body.text);
        }
      }
      return { ok: true };
    },
    get(path) { return this.request(path, { method: 'GET' }); },
    post(path, body) { return this.request(path, { method: 'POST', body }); },
    patch(path, body) { return this.request(path, { method: 'PATCH', body }); },
    delete(path) { return this.request(path, { method: 'DELETE' }); },
  };
})();

WFV.uid = (prefix = 'demo') => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

WFV.esc = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

WFV.money = (amount, sym = '₹') => {
  const n = Number(amount || 0);
  const abs = Math.abs(n);
  const formatted = Number.isInteger(abs)
    ? abs.toLocaleString('en-IN')
    : abs.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${n < 0 ? '-' : ''}${sym}${formatted}`;
};

WFV.shortDate = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
};

WFV.toast = (message, kind = 'ok') => {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${kind === 'error' ? 'error' : ''}`;
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(20px)';
    el.style.transition = 'all 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 3200);
};

/* Local Persistent Mock Adapter for GitHub Pages Static Demo Preview.
 * Zero network requests, zero backend dependencies, zero real credentials.
 * Uses fictional Indian sample data only and stores preview state in localStorage.
 */
window.WFV = window.WFV || {};

(function () {
  const STORAGE_KEY = 'wfv_preview_state_v1';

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
    { code: 'AED', symbol: 'AED ', label: 'UAE Dirham' },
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
        'Open daily supply',
      ],
    },
    pharmacy: {
      label: 'Pharmacy & Medical',
      subtitle: 'Medicine stock, batch numbers, expiry alerts & prescription bills',
      accent: 'coral',
      nav: [
        { id: 'overview', label: 'Dashboard', icon: 'grid' },
        { id: 'sales', label: 'Sales & Bills', icon: 'receipt' },
        { id: 'inventory', label: 'Medicine & Batches', icon: 'box' },
        { id: 'customers', label: 'Patient Accounts', icon: 'users' },
        { id: 'reorder', label: 'Reorder List', icon: 'refresh' },
        { id: 'reports', label: 'Reports', icon: 'chart' },
        { id: 'activity', label: 'Audit Trail', icon: 'history' },
      ],
      features: { inventory: true, credit_balances: true, reordering: true, dairy_supply: false, batch_expiry: true, service_bookings: false, bulk_orders: false },
      starter_products: [
        { name: 'Paracetamol 500mg', unit: 'strip', unit_price: 22, cost_price: 15, stock_qty: 40, reorder_level: 15, category: 'Fever', batch_number: 'PCM-26A', expiry_date: '2027-08-31' },
        { name: 'ORS Electrolyte Pack', unit: 'pack', unit_price: 25, cost_price: 16, stock_qty: 18, reorder_level: 20, category: 'Hydration', batch_number: 'ORS-11C', expiry_date: '2027-03-31' },
      ],
      voice_prompts: [
        "Show me today's revenue",
        'Which products are running low?',
        'Prepare my reorder list',
        "Show this month's performance",
      ],
    },
    hardware: {
      label: 'Hardware & Tools',
      subtitle: 'Tools, building materials, supplier purchases & contractor dues',
      accent: 'coral',
      nav: [
        { id: 'overview', label: 'Dashboard', icon: 'grid' },
        { id: 'sales', label: 'Sales & Ledger', icon: 'receipt' },
        { id: 'inventory', label: 'Tools & Stock', icon: 'box' },
        { id: 'customers', label: 'Contractors & Dues', icon: 'users' },
        { id: 'reorder', label: 'Reorder List', icon: 'refresh' },
        { id: 'reports', label: 'Reports', icon: 'chart' },
        { id: 'activity', label: 'Audit Trail', icon: 'history' },
      ],
      features: { inventory: true, credit_balances: true, reordering: true, dairy_supply: false, batch_expiry: false, service_bookings: false, bulk_orders: false },
      starter_products: [
        { name: 'Portland Cement', unit: 'bag', unit_price: 390, cost_price: 335, stock_qty: 52, reorder_level: 20, category: 'Construction' },
        { name: 'PVC Pipe 1 inch', unit: 'piece', unit_price: 145, cost_price: 110, stock_qty: 14, reorder_level: 20, category: 'Plumbing' },
      ],
      voice_prompts: [
        "Show me today's revenue",
        'Which products are running low?',
        'Prepare my reorder list',
        'Open customers',
      ],
    },
    wholesale: {
      label: 'Wholesale Distribution',
      subtitle: 'Bulk inventory, cartons, dealer orders & ledger accounts',
      accent: 'lime',
      nav: [
        { id: 'overview', label: 'Dashboard', icon: 'grid' },
        { id: 'sales', label: 'Bulk Orders & Ledger', icon: 'receipt' },
        { id: 'inventory', label: 'Bulk Inventory', icon: 'box' },
        { id: 'customers', label: 'Dealers & Credit', icon: 'users' },
        { id: 'reorder', label: 'Restock Queue', icon: 'refresh' },
        { id: 'reports', label: 'Reports', icon: 'chart' },
        { id: 'activity', label: 'Audit Trail', icon: 'history' },
      ],
      features: { inventory: true, credit_balances: true, reordering: true, dairy_supply: false, batch_expiry: false, service_bookings: false, bulk_orders: true },
      starter_products: [
        { name: 'Basmati Rice 25kg Sack', unit: 'sack', unit_price: 2650, cost_price: 2350, stock_qty: 34, reorder_level: 12, category: 'Bulk Grains' },
        { name: 'Refined Oil Carton', unit: 'carton', unit_price: 1920, cost_price: 1710, stock_qty: 8, reorder_level: 10, category: 'Bulk Oil' },
      ],
      voice_prompts: [
        "Show me today's revenue",
        'Which products are running low?',
        'Prepare my reorder list',
        "Show this month's performance",
      ],
    },
    services: {
      label: 'Service Studio',
      subtitle: 'Clients, bookings, tasks, service menu & invoices',
      accent: 'coral',
      nav: [
        { id: 'overview', label: 'Dashboard', icon: 'grid' },
        { id: 'bookings', label: 'Bookings & Tasks', icon: 'calendar' },
        { id: 'sales', label: 'Invoices & Payments', icon: 'receipt' },
        { id: 'inventory', label: 'Services Menu', icon: 'box' },
        { id: 'customers', label: 'Clients & Balances', icon: 'users' },
        { id: 'reports', label: 'Reports', icon: 'chart' },
        { id: 'activity', label: 'Audit Trail', icon: 'history' },
      ],
      features: { inventory: false, credit_balances: true, reordering: false, dairy_supply: false, batch_expiry: false, service_bookings: true, bulk_orders: false },
      starter_products: [
        { name: 'AC Standard Servicing', unit: 'visit', unit_price: 699, cost_price: 220, stock_qty: 0, reorder_level: 0, category: 'Maintenance', is_service: 1 },
        { name: 'Deep Home Cleaning', unit: 'session', unit_price: 2499, cost_price: 900, stock_qty: 0, reorder_level: 0, category: 'Cleaning', is_service: 1 },
      ],
      voice_prompts: [
        "Show me today's revenue",
        'Open bookings',
        "Show this month's performance",
        'Open customers',
      ],
    },
    other: {
      label: 'Other SMB',
      subtitle: 'Flexible sales, inventory, customer accounts & reports',
      accent: 'lime',
      nav: [
        { id: 'overview', label: 'Dashboard', icon: 'grid' },
        { id: 'sales', label: 'Sales & Ledger', icon: 'receipt' },
        { id: 'inventory', label: 'Catalog & Stock', icon: 'box' },
        { id: 'customers', label: 'Customers & Credit', icon: 'users' },
        { id: 'reorder', label: 'Reorder List', icon: 'refresh' },
        { id: 'reports', label: 'Reports', icon: 'chart' },
        { id: 'activity', label: 'Audit Trail', icon: 'history' },
      ],
      features: { inventory: true, credit_balances: true, reordering: true, dairy_supply: false, batch_expiry: false, service_bookings: false, bulk_orders: false },
      starter_products: [
        { name: 'Standard Product A', unit: 'unit', unit_price: 250, cost_price: 180, stock_qty: 28, reorder_level: 10, category: 'General' },
        { name: 'Popular Pack B', unit: 'pack', unit_price: 120, cost_price: 85, stock_qty: 6, reorder_level: 10, category: 'General' },
      ],
      voice_prompts: [
        "Show me today's revenue",
        'Which products are running low?',
        "Show this month's performance",
        'Open customers',
      ],
    },
  };

  function normalizeBusinessType(raw, fallback = null) {
    const val = String(raw ?? '').trim().toLowerCase();
    if (!val) {
      if (fallback) return fallback;
      const err = new Error('Please select a business type.');
      err.status = 400;
      throw err;
    }
    if (!Object.prototype.hasOwnProperty.call(MODULES, val)) {
      const err = new Error(`Unsupported business type: "${val}".`);
      err.status = 400;
      throw err;
    }
    return val;
  }

  function currencySymbol(code) {
    return (CURRENCIES.find((c) => c.code === code) || CURRENCIES[0]).symbol;
  }

  function getNextId(store) {
    store.nextId = Number(store.nextId || 500) + 1;
    return store.nextId;
  }

  function clearBusinessData(store, bizId) {
    store.products = store.products.filter((x) => x.business_id !== bizId);
    store.customers = store.customers.filter((x) => x.business_id !== bizId);
    store.transactions = store.transactions.filter((x) => x.business_id !== bizId);
    store.dairySupplies = store.dairySupplies.filter((x) => x.business_id !== bizId);
    store.bookings = store.bookings.filter((x) => x.business_id !== bizId);
    store.reorder = store.reorder.filter((x) => x.business_id !== bizId);
    store.activity = store.activity.filter((x) => x.business_id !== bizId);
    delete store.voiceMessages[bizId];
  }

  function seedBusinessSampleData(store, biz) {
    const id = () => getNextId(store);
    const bizId = biz.id;
    const type = biz.business_type;
    const sym = biz.currency_symbol || '₹';

    const addProd = (p) => {
      const row = {
        id: id(), business_id: bizId, sku: p.sku || '', category: p.category || 'General',
        unit: p.unit || 'unit', unit_price: Number(p.unit_price || 0), cost_price: Number(p.cost_price || 0),
        stock_qty: Number(p.stock_qty || 0), reorder_level: Number(p.reorder_level || 5),
        is_service: p.is_service ? 1 : 0, is_active: 1, name: p.name,
        batch_number: p.batch_number || '', expiry_date: p.expiry_date || '',
      };
      store.products.push(row);
      return row;
    };
    const addCust = (c) => {
      const row = {
        id: id(), business_id: bizId, name: c.name, phone: 'Demo only',
        address: c.address || 'Sample City', balance_due: Number(c.balance_due || 0),
        daily_supply_item: c.daily_supply_item || '', daily_supply_qty: Number(c.daily_supply_qty || 0),
        notes: c.notes || '', is_active: 1,
      };
      store.customers.push(row);
      return row;
    };
    const addTx = (t) => {
      const row = {
        id: id(), business_id: bizId, tx_type: t.tx_type, amount: Number(t.amount || 0),
        paid_amount: Number(t.paid_amount ?? (t.payment_method === 'credit' ? 0 : t.amount || 0)),
        customer_id: t.customer_id || null, customer_name: t.customer_name || '',
        product_id: t.product_id || null, product_name: t.product_name || '',
        quantity: Number(t.quantity || 0), unit: t.unit || '',
        payment_method: t.payment_method || 'cash',
        status: t.status || (t.payment_method === 'credit' ? 'pending' : 'completed'),
        category: t.category || t.tx_type, description: t.description || '',
        tx_date: isoDay(t.dayOffset ?? 0), created_at: isoNow(), source: t.source || 'voice',
      };
      store.transactions.push(row);
      return row;
    };
    const addAct = (action, summary, source = 'voice') => {
      store.activity.push({ id: id(), business_id: bizId, action, summary, entity_type: 'sample', entity_id: bizId, source, created_at: isoNow() });
    };
    const buildLowStockReorders = (supplierName) => {
      store.products
        .filter((p) => p.business_id === bizId && p.is_active && !p.is_service && Number(p.stock_qty) <= Number(p.reorder_level))
        .forEach((p) => {
          const suggested = Math.max(p.reorder_level * 2 - p.stock_qty, p.reorder_level);
          store.reorder.push({
            id: id(), business_id: bizId, product_id: p.id, product_name: p.name,
            current_qty: p.stock_qty, suggested_qty: suggested, unit: p.unit,
            estimated_cost: Math.round(suggested * (p.cost_price || p.unit_price * 0.75)),
            supplier_name: supplierName, status: 'open',
          });
        });
    };

    if (type === 'pharmacy') {
      const p1 = addProd({ name: 'Paracetamol 500mg', sku: 'MED-01', category: 'Fever & Pain', unit: 'strip', unit_price: 22, cost_price: 15, stock_qty: 42, reorder_level: 15, batch_number: 'PCM-26A', expiry_date: isoDay(240) });
      const p2 = addProd({ name: 'Amoxicillin 500mg', sku: 'MED-02', category: 'Antibiotics', unit: 'strip', unit_price: 95, cost_price: 68, stock_qty: 9, reorder_level: 15, batch_number: 'AMX-14B', expiry_date: isoDay(65) });
      const p3 = addProd({ name: 'ORS Electrolyte Pack', sku: 'MED-03', category: 'Hydration', unit: 'pack', unit_price: 25, cost_price: 16, stock_qty: 11, reorder_level: 20, batch_number: 'ORS-11C', expiry_date: isoDay(190) });
      const p4 = addProd({ name: 'Vitamin D3 Drops', sku: 'MED-04', category: 'Vitamins', unit: 'bottle', unit_price: 165, cost_price: 120, stock_qty: 24, reorder_level: 10, batch_number: 'VTD-09D', expiry_date: isoDay(300) });
      const p5 = addProd({ name: 'Cough Relief Syrup', sku: 'MED-05', category: 'Cold & Flu', unit: 'bottle', unit_price: 118, cost_price: 84, stock_qty: 6, reorder_level: 12, batch_number: 'CRS-04E', expiry_date: isoDay(50) });
      const p6 = addProd({ name: 'Antiseptic Cream', sku: 'MED-06', category: 'First Aid', unit: 'tube', unit_price: 82, cost_price: 58, stock_qty: 19, reorder_level: 8, batch_number: 'ANT-22F', expiry_date: isoDay(400) });
      const c1 = addCust({ name: 'Asha Kulkarni', address: 'Model Town (Sample)', balance_due: 640, notes: 'Monthly prescription' });
      const c2 = addCust({ name: 'Rajesh Nair', address: 'Civil Lines (Sample)', balance_due: 420, notes: 'Regular medicine account' });
      const c3 = addCust({ name: 'Meera Iyer', address: 'Indiranagar (Sample)', balance_due: 0 });
      addTx({ tx_type: 'sale', amount: 472, customer_id: c3.id, customer_name: c3.name, product_id: p4.id, product_name: p4.name, quantity: 2, unit: 'bottle', payment_method: 'upi', category: 'Prescription Sale', description: 'OTC & Vitamin D3 prescription bill', dayOffset: 0 });
      addTx({ tx_type: 'sale', amount: 285, customer_id: c1.id, customer_name: c1.name, product_id: p2.id, product_name: p2.name, quantity: 3, unit: 'strip', payment_method: 'credit', category: 'Prescription Sale', description: 'Credit bill: 3 strips Amoxicillin 500mg', dayOffset: 0 });
      addTx({ tx_type: 'payment', amount: 500, customer_id: c2.id, customer_name: c2.name, payment_method: 'cash', category: 'Payment', description: 'Payment received from Rajesh Nair', dayOffset: -1 });
      addTx({ tx_type: 'purchase', amount: 3400, product_id: p1.id, product_name: p1.name, quantity: 80, unit: 'strip', payment_method: 'bank', category: 'Medicine Restock', description: 'Distributor batch delivery', dayOffset: -3, source: 'ui' });
      addTx({ tx_type: 'expense', amount: 480, payment_method: 'cash', category: 'Cold Storage', description: 'Refrigeration & packaging supplies', dayOffset: -5, source: 'ui' });
      addTx({ tx_type: 'sale', amount: 1840, customer_name: 'Walk-in', product_id: p1.id, product_name: p1.name, quantity: 14, unit: 'strip', payment_method: 'upi', category: 'Counter Sale', description: 'Daily prescription & OTC sales', dayOffset: -2, source: 'ui' });
      addTx({ tx_type: 'sale', amount: 2360, customer_name: 'Walk-in', product_id: p5.id, product_name: p5.name, quantity: 12, unit: 'bottle', payment_method: 'cash', category: 'Counter Sale', description: 'Evening clinic prescriptions', dayOffset: -7, source: 'ui' });
      buildLowStockReorders('MedLife Pharma Distributors (Sample)');
      addAct('create_sale', 'Sample pharmacy bill: 2 bottle Vitamin D3 Drops — Meera Iyer');
      addAct('create_sale', 'Sample credit prescription: 3 strip Amoxicillin 500mg — Asha Kulkarni');
      addAct('create_payment', `Sample payment: ${sym}500 from Rajesh Nair`);
      return;
    }

    if (type === 'dairy') {
      const p1 = addProd({ name: 'Full Cream Milk', sku: 'DRY-01', category: 'Milk', unit: 'L', unit_price: 68, cost_price: 56, stock_qty: 110, reorder_level: 30 });
      const p2 = addProd({ name: 'Toned Milk', sku: 'DRY-02', category: 'Milk', unit: 'L', unit_price: 56, cost_price: 46, stock_qty: 85, reorder_level: 35 });
      const p3 = addProd({ name: 'Fresh Curd', sku: 'DRY-03', category: 'Cultured', unit: 'kg', unit_price: 90, cost_price: 68, stock_qty: 14, reorder_level: 10 });
      const p4 = addProd({ name: 'Malai Paneer', sku: 'DRY-04', category: 'Paneer', unit: 'kg', unit_price: 380, cost_price: 300, stock_qty: 5, reorder_level: 8 });
      const c1 = addCust({ name: 'Sharma Family', address: 'Kothrud (Sample)', balance_due: 1480, daily_supply_item: 'Full Cream Milk', daily_supply_qty: 2 });
      const c2 = addCust({ name: 'Kavita Nair', address: 'Karve Nagar (Sample)', balance_due: 890, daily_supply_item: 'Toned Milk', daily_supply_qty: 1.5 });
      addTx({ tx_type: 'dairy_supply', amount: 136, customer_id: c1.id, customer_name: c1.name, product_id: p1.id, product_name: p1.name, quantity: 2, unit: 'L', payment_method: 'credit', category: 'Dairy Supply', description: 'Daily Supply: 2 L Full Cream Milk — Sharma Family', dayOffset: 0 });
      addTx({ tx_type: 'dairy_supply', amount: 84, customer_id: c2.id, customer_name: c2.name, product_id: p2.id, product_name: p2.name, quantity: 1.5, unit: 'L', payment_method: 'credit', category: 'Dairy Supply', description: 'Daily Supply: 1.5 L Toned Milk — Kavita Nair', dayOffset: 0 });
      addTx({ tx_type: 'sale', amount: 760, customer_name: 'Walk-in', product_id: p4.id, product_name: p4.name, quantity: 2, unit: 'kg', payment_method: 'upi', category: 'Dairy Sale', description: 'Fresh Malai Paneer counter sale', dayOffset: -1, source: 'ui' });
      addTx({ tx_type: 'sale', amount: 1620, customer_name: 'Walk-in', product_id: p3.id, product_name: p3.name, quantity: 18, unit: 'kg', payment_method: 'cash', category: 'Dairy Sale', description: 'Morning curd & milk route', dayOffset: -3, source: 'ui' });
      addTx({ tx_type: 'purchase', amount: 2800, product_id: p1.id, product_name: p1.name, quantity: 50, unit: 'L', payment_method: 'bank', category: 'Milk Procurement', description: 'Farm cooperative morning batch', dayOffset: -2, source: 'ui' });
      store.dairySupplies.push(
        { id: id(), business_id: bizId, customer_id: c1.id, customer_name: c1.name, product_name: p1.name, quantity: 2, unit: 'L', total_amount: 136, supply_date: isoDay(0), billing_month: isoDay(0).slice(0, 7) },
        { id: id(), business_id: bizId, customer_id: c2.id, customer_name: c2.name, product_name: p2.name, quantity: 1.5, unit: 'L', total_amount: 84, supply_date: isoDay(0), billing_month: isoDay(0).slice(0, 7) },
      );
      buildLowStockReorders('Sahyadri Dairy Farm (Sample)');
      addAct('create_dairy_supply', 'Sample daily supply: 2 L Full Cream Milk — Sharma Family');
      addAct('create_dairy_supply', 'Sample daily supply: 1.5 L Toned Milk — Kavita Nair');
      return;
    }

    if (type === 'hardware') {
      const p1 = addProd({ name: 'Portland Cement', sku: 'HW-01', category: 'Construction', unit: 'bag', unit_price: 390, cost_price: 335, stock_qty: 52, reorder_level: 20 });
      const p2 = addProd({ name: 'PVC Pipe 1 inch', sku: 'HW-02', category: 'Plumbing', unit: 'piece', unit_price: 145, cost_price: 110, stock_qty: 12, reorder_level: 20 });
      const p3 = addProd({ name: 'Wall Putty 20kg', sku: 'HW-03', category: 'Paints', unit: 'bag', unit_price: 780, cost_price: 640, stock_qty: 18, reorder_level: 10 });
      const p4 = addProd({ name: 'Steel Screws Box', sku: 'HW-04', category: 'Fasteners', unit: 'box', unit_price: 190, cost_price: 135, stock_qty: 5, reorder_level: 12 });
      const c1 = addCust({ name: 'Deshmukh Builders', address: 'Baner (Sample)', balance_due: 6400, notes: 'Contractor credit' });
      const c2 = addCust({ name: 'Mahesh Electricals', address: 'Hadapsar (Sample)', balance_due: 1950 });
      addTx({ tx_type: 'sale', amount: 3900, customer_id: c1.id, customer_name: c1.name, product_id: p1.id, product_name: p1.name, quantity: 10, unit: 'bag', payment_method: 'credit', category: 'Sale', description: 'Sale: 10 bag Portland Cement — Deshmukh Builders', dayOffset: 0 });
      addTx({ tx_type: 'sale', amount: 1560, customer_name: 'Walk-in', product_id: p3.id, product_name: p3.name, quantity: 2, unit: 'bag', payment_method: 'upi', category: 'Sale', description: 'Counter paint & putty order', dayOffset: -1, source: 'ui' });
      addTx({ tx_type: 'payment', amount: 2500, customer_id: c2.id, customer_name: c2.name, payment_method: 'bank', category: 'Payment', description: 'Payment received from Mahesh Electricals', dayOffset: -2 });
      addTx({ tx_type: 'purchase', amount: 8200, product_id: p1.id, product_name: p1.name, quantity: 25, unit: 'bag', payment_method: 'bank', category: 'Stock Purchase', description: 'Cement depot restock', dayOffset: -5, source: 'ui' });
      addTx({ tx_type: 'sale', amount: 2900, customer_name: 'Walk-in', product_id: p2.id, product_name: p2.name, quantity: 20, unit: 'piece', payment_method: 'cash', category: 'Sale', description: 'Plumbing supplies batch', dayOffset: -8, source: 'ui' });
      buildLowStockReorders('Metro Hardware Supply (Sample)');
      addAct('create_sale', 'Sample contractor order: 10 bag Portland Cement — Deshmukh Builders');
      addAct('create_payment', `Sample payment: ${sym}2,500 from Mahesh Electricals`);
      return;
    }

    if (type === 'wholesale') {
      const p1 = addProd({ name: 'Basmati Rice 25kg Sack', sku: 'WH-01', category: 'Bulk Grains', unit: 'sack', unit_price: 2650, cost_price: 2350, stock_qty: 34, reorder_level: 12 });
      const p2 = addProd({ name: 'Refined Oil Carton', sku: 'WH-02', category: 'Bulk Oil', unit: 'carton', unit_price: 1920, cost_price: 1710, stock_qty: 7, reorder_level: 10 });
      const p3 = addProd({ name: 'Sugar 50kg Bag', sku: 'WH-03', category: 'Bulk Essentials', unit: 'bag', unit_price: 2150, cost_price: 1940, stock_qty: 20, reorder_level: 10 });
      const p4 = addProd({ name: 'Detergent Master Case', sku: 'WH-04', category: 'FMCG', unit: 'case', unit_price: 1480, cost_price: 1290, stock_qty: 6, reorder_level: 12 });
      const c1 = addCust({ name: 'Shankar Supermart', address: 'Market Yard (Sample)', balance_due: 14800, notes: 'Weekly dealer billing' });
      const c2 = addCust({ name: 'Neha Provision', address: 'Pimpri (Sample)', balance_due: 5200 });
      addTx({ tx_type: 'sale', amount: 13250, customer_id: c1.id, customer_name: c1.name, product_id: p1.id, product_name: p1.name, quantity: 5, unit: 'sack', payment_method: 'credit', category: 'Bulk Order', description: 'Bulk order: 5 sack Basmati Rice — Shankar Supermart', dayOffset: 0 });
      addTx({ tx_type: 'sale', amount: 6450, customer_name: 'Walk-in Dealer', product_id: p3.id, product_name: p3.name, quantity: 3, unit: 'bag', payment_method: 'bank', category: 'Bulk Order', description: 'Dispatch: 3 bag Sugar 50kg', dayOffset: -2, source: 'ui' });
      addTx({ tx_type: 'payment', amount: 8000, customer_id: c2.id, customer_name: c2.name, payment_method: 'bank', category: 'Payment', description: 'NEFT settlement from Neha Provision', dayOffset: -1 });
      addTx({ tx_type: 'purchase', amount: 19400, product_id: p3.id, product_name: p3.name, quantity: 10, unit: 'bag', payment_method: 'bank', category: 'Mill Purchase', description: 'Sugar mill bulk procurement', dayOffset: -6, source: 'ui' });
      buildLowStockReorders('Deccan Bulk Agro (Sample)');
      addAct('create_sale', 'Sample bulk dispatch: 5 sack Basmati Rice — Shankar Supermart');
      addAct('create_payment', `Sample dealer payment: ${sym}8,000 from Neha Provision`);
      return;
    }

    if (type === 'services') {
      const s1 = addProd({ name: 'AC Standard Servicing', sku: 'SRV-01', category: 'Maintenance', unit: 'visit', unit_price: 699, cost_price: 220, stock_qty: 0, reorder_level: 0, is_service: 1 });
      const s2 = addProd({ name: 'Deep Home Cleaning', sku: 'SRV-02', category: 'Cleaning', unit: 'session', unit_price: 2499, cost_price: 900, stock_qty: 0, reorder_level: 0, is_service: 1 });
      const s3 = addProd({ name: 'Electrical Inspection', sku: 'SRV-03', category: 'Inspection', unit: 'visit', unit_price: 899, cost_price: 300, stock_qty: 0, reorder_level: 0, is_service: 1 });
      const s4 = addProd({ name: 'Annual Maintenance Plan', sku: 'SRV-04', category: 'Subscription', unit: 'year', unit_price: 4999, cost_price: 1500, stock_qty: 0, reorder_level: 0, is_service: 1 });
      const c1 = addCust({ name: 'Nandini Rao', address: 'Jayanagar (Sample)', balance_due: 2499, notes: 'Invoice pending' });
      const c2 = addCust({ name: 'Arjun Malhotra', address: 'Koramangala (Sample)', balance_due: 0 });
      const c3 = addCust({ name: 'Sonia Kapoor', address: 'Bandra (Sample)', balance_due: 899 });
      store.bookings.push(
        { id: id(), business_id: bizId, client_name: 'Arjun Malhotra', service_name: s1.name, scheduled_date: isoDay(0), scheduled_time: '11:00 AM', amount: s1.unit_price, status: 'scheduled' },
        { id: id(), business_id: bizId, client_name: 'Nandini Rao', service_name: s2.name, scheduled_date: isoDay(1), scheduled_time: '02:30 PM', amount: s2.unit_price, status: 'confirmed' },
        { id: id(), business_id: bizId, client_name: 'Sonia Kapoor', service_name: s3.name, scheduled_date: isoDay(2), scheduled_time: '10:00 AM', amount: s3.unit_price, status: 'scheduled' },
      );
      addTx({ tx_type: 'service_invoice', amount: 699, customer_id: c2.id, customer_name: c2.name, product_id: s1.id, product_name: s1.name, quantity: 1, unit: 'visit', payment_method: 'upi', category: 'Service Invoice', description: 'AC Standard Servicing — Arjun Malhotra', dayOffset: 0 });
      addTx({ tx_type: 'service_invoice', amount: 2499, customer_id: c1.id, customer_name: c1.name, product_id: s2.id, product_name: s2.name, quantity: 1, unit: 'session', payment_method: 'credit', category: 'Service Invoice', description: 'Deep Home Cleaning — Nandini Rao', dayOffset: -1 });
      addTx({ tx_type: 'sale', amount: 4999, customer_id: c2.id, customer_name: c2.name, product_id: s4.id, product_name: s4.name, quantity: 1, unit: 'year', payment_method: 'upi', category: 'Subscription', description: 'Annual Maintenance Plan renewal', dayOffset: -4, source: 'ui' });
      addTx({ tx_type: 'expense', amount: 950, payment_method: 'cash', category: 'Field Travel', description: 'Technician fuel & consumables', dayOffset: -2, source: 'ui' });
      addAct('create_booking', 'Sample booking: AC Standard Servicing — Arjun Malhotra');
      addAct('create_service_invoice', `Sample invoice: ${sym}2,499 — Nandini Rao`);
      return;
    }

    if (type === 'other') {
      const p1 = addProd({ name: 'Standard Product A', sku: 'GEN-01', category: 'General', unit: 'unit', unit_price: 250, cost_price: 180, stock_qty: 28, reorder_level: 10 });
      const p2 = addProd({ name: 'Popular Pack B', sku: 'GEN-02', category: 'Packs', unit: 'pack', unit_price: 120, cost_price: 85, stock_qty: 6, reorder_level: 10 });
      const p3 = addProd({ name: 'Premium Item C', sku: 'GEN-03', category: 'Premium', unit: 'unit', unit_price: 680, cost_price: 490, stock_qty: 14, reorder_level: 5 });
      const c1 = addCust({ name: 'Kiran Patel', address: 'Sample Area', balance_due: 920 });
      const c2 = addCust({ name: 'Pooja Shah', address: 'Sample Area', balance_due: 0 });
      addTx({ tx_type: 'sale', amount: 750, customer_id: c2.id, customer_name: c2.name, product_id: p1.id, product_name: p1.name, quantity: 3, unit: 'unit', payment_method: 'upi', category: 'Sale', description: 'Sale: 3 unit Standard Product A — Pooja Shah', dayOffset: 0 });
      addTx({ tx_type: 'sale', amount: 1360, customer_id: c1.id, customer_name: c1.name, product_id: p3.id, product_name: p3.name, quantity: 2, unit: 'unit', payment_method: 'credit', category: 'Sale', description: 'Credit sale: 2 unit Premium Item C — Kiran Patel', dayOffset: -2 });
      addTx({ tx_type: 'expense', amount: 420, payment_method: 'cash', category: 'Operations', description: 'Packaging & misc supplies', dayOffset: -3, source: 'ui' });
      buildLowStockReorders('General Wholesale Partner (Sample)');
      addAct('create_sale', 'Sample sale: 3 unit Standard Product A — Pooja Shah');
      return;
    }

    // Default: retail (Kirana)
    const r1 = addProd({ name: 'Basmati Rice', sku: 'GRN-01', category: 'Grains', unit: 'kg', unit_price: 120, cost_price: 98, stock_qty: 45, reorder_level: 15 });
    const r2 = addProd({ name: 'Wheat Atta', sku: 'GRN-02', category: 'Grains', unit: 'kg', unit_price: 52, cost_price: 43, stock_qty: 60, reorder_level: 20 });
    const r3 = addProd({ name: 'Sunflower Oil', sku: 'OIL-01', category: 'Oil', unit: 'L', unit_price: 165, cost_price: 142, stock_qty: 8, reorder_level: 12 });
    const r4 = addProd({ name: 'Sugar', sku: 'ESS-01', category: 'Essentials', unit: 'kg', unit_price: 46, cost_price: 39, stock_qty: 6, reorder_level: 15 });
    const r5 = addProd({ name: 'Toor Dal', sku: 'PUL-01', category: 'Pulses', unit: 'kg', unit_price: 155, cost_price: 130, stock_qty: 7, reorder_level: 12 });
    const r6 = addProd({ name: 'Assam Tea', sku: 'BEV-01', category: 'Beverages', unit: 'pack', unit_price: 140, cost_price: 115, stock_qty: 18, reorder_level: 10 });
    const r7 = addProd({ name: 'Masala Chai Spice', sku: 'SPC-01', category: 'Spices', unit: 'pack', unit_price: 85, cost_price: 62, stock_qty: 3, reorder_level: 8 });
    const c1 = addCust({ name: 'Ramesh Verma', address: 'Shivajinagar (Sample)', balance_due: 3450, notes: 'Regular credit account' });
    const c2 = addCust({ name: 'Sunita Deshmukh', address: 'Deccan (Sample)', balance_due: 1870 });
    const c3 = addCust({ name: 'Vikram Joshi', address: 'Model Colony (Sample)', balance_due: 2400 });
    const c4 = addCust({ name: 'Meena Patil', address: 'Aundh (Sample)', balance_due: 0 });
    addTx({ tx_type: 'sale', amount: 1440, customer_id: c4.id, customer_name: c4.name, product_id: r1.id, product_name: r1.name, quantity: 12, unit: 'kg', payment_method: 'upi', category: 'Sale', description: 'Sale: 12 kg Basmati Rice — Meena Patil', dayOffset: 0 });
    addTx({ tx_type: 'sale', amount: 840, customer_id: c1.id, customer_name: c1.name, product_id: r6.id, product_name: r6.name, quantity: 6, unit: 'pack', payment_method: 'credit', category: 'Sale', description: 'Sale: 6 pack Assam Tea — Ramesh Verma', dayOffset: 0 });
    addTx({ tx_type: 'payment', amount: 1500, customer_id: c2.id, customer_name: c2.name, payment_method: 'cash', category: 'Payment', description: 'Payment received from Sunita Deshmukh (cash)', dayOffset: -1 });
    addTx({ tx_type: 'expense', amount: 650, payment_method: 'cash', category: 'Transport', description: 'Transport & unloading charges', dayOffset: -1, source: 'ui' });
    addTx({ tx_type: 'sale', amount: 2680, customer_name: 'Walk-in', product_id: r2.id, product_name: r2.name, quantity: 20, unit: 'kg', payment_method: 'cash', category: 'Sale', description: 'Counter grocery bundle', dayOffset: -2, source: 'ui' });
    addTx({ tx_type: 'purchase', amount: 4200, product_id: r1.id, product_name: r1.name, quantity: 40, unit: 'kg', payment_method: 'bank', category: 'Inventory', description: 'Wholesale grain restock', dayOffset: -4, source: 'ui' });
    addTx({ tx_type: 'sale', amount: 3120, customer_name: 'Walk-in', product_id: r6.id, product_name: r6.name, quantity: 10, unit: 'pack', payment_method: 'upi', category: 'Sale', description: 'Bulk tea & oil sale', dayOffset: -6, source: 'ui' });
    addTx({ tx_type: 'sale', amount: 4850, customer_name: 'Walk-in', product_id: r1.id, product_name: r1.name, quantity: 25, unit: 'kg', payment_method: 'upi', category: 'Sale', description: 'Weekend family orders', dayOffset: -9, source: 'ui' });
    addTx({ tx_type: 'sale', amount: 3890, customer_id: c3.id, customer_name: c3.name, product_id: r3.id, product_name: r3.name, quantity: 12, unit: 'L', payment_method: 'cash', category: 'Sale', description: 'Monthly pantry order', dayOffset: -12, source: 'ui' });
    buildLowStockReorders('Sahyadri Agro (Sample)');
    addAct('create_sale', 'Sample voice sale: 12 kg Basmati Rice — Meena Patil');
    addAct('create_sale', 'Sample credit sale: 6 pack Assam Tea — Ramesh Verma');
    addAct('create_payment', `Sample payment: ${sym}1,500 from Sunita Deshmukh`);
    void r4; void r5; void r7;
  }

  function createEmptyAccount(user, initialBiz) {
    return {
      profileKind: 'custom',
      user: { ...user, is_demo: false },
      businesses: initialBiz ? [{ ...initialBiz, is_demo: false }] : [],
      products: [],
      customers: [],
      transactions: [],
      dairySupplies: [],
      bookings: [],
      reorder: [],
      activity: [],
      voiceMessages: {},
    };
  }

  function createDemoAccount() {
    const acct = {
      profileKind: 'demo',
      user: {
        id: 1,
        full_name: 'Ananya Kulkarni',
        email: 'demo@example.invalid',
        phone: 'Demo only',
        active_business_id: 1,
        is_demo: true,
      },
      businesses: [
        { id: 1, owner_id: 1, name: 'Shree Lakshmi Kirana', business_type: 'retail', currency: 'INR', currency_symbol: '₹', preferred_language: 'en-IN', address: 'FC Road, Pune (Demo)', setup_completed: 1, is_demo: true },
        { id: 2, owner_id: 1, name: 'Gokul Fresh Dairy', business_type: 'dairy', currency: 'INR', currency_symbol: '₹', preferred_language: 'en-IN', address: 'Kothrud, Pune (Demo)', setup_completed: 1, is_demo: true },
      ],
      products: [],
      customers: [],
      transactions: [],
      dairySupplies: [],
      bookings: [],
      reorder: [],
      activity: [],
      voiceMessages: {},
    };
    seedBusinessSampleData(acct, acct.businesses[0]);
    seedBusinessSampleData(acct, acct.businesses[1]);
    return acct;
  }

  function createInitialRootStore() {
    return {
      version: 2,
      nextId: 600,
      session: { loggedIn: false, accountKey: null },
      accounts: {
        demo: createDemoAccount(),
      },
    };
  }

  function normalizeAccountShape(acct, fallbackKind = 'custom') {
    if (!acct || typeof acct !== 'object' || !acct.user || !Array.isArray(acct.businesses)) return null;
    const isDemo = (acct.profileKind || fallbackKind) === 'demo';
    return {
      profileKind: isDemo ? 'demo' : 'custom',
      user: { ...acct.user, is_demo: isDemo },
      businesses: acct.businesses.map((b) => ({ ...b, is_demo: isDemo })),
      products: Array.isArray(acct.products) ? acct.products : [],
      customers: Array.isArray(acct.customers) ? acct.customers : [],
      transactions: Array.isArray(acct.transactions) ? acct.transactions : [],
      dairySupplies: Array.isArray(acct.dairySupplies) ? acct.dairySupplies : [],
      bookings: Array.isArray(acct.bookings) ? acct.bookings : [],
      reorder: Array.isArray(acct.reorder) ? acct.reorder : [],
      activity: Array.isArray(acct.activity) ? acct.activity : [],
      voiceMessages: acct.voiceMessages && typeof acct.voiceMessages === 'object' ? acct.voiceMessages : {},
    };
  }

  function loadStore() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialRootStore();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return createInitialRootStore();

      // V2 multi-account schema
      if (parsed.version === 2 && parsed.accounts && typeof parsed.accounts === 'object') {
        const accounts = {};
        Object.entries(parsed.accounts).forEach(([key, acct]) => {
          const clean = normalizeAccountShape(acct, key === 'demo' ? 'demo' : 'custom');
          if (clean) accounts[key] = clean;
        });
        if (!accounts.demo) accounts.demo = createDemoAccount();
        const sessionKey = parsed.session && parsed.session.accountKey && accounts[parsed.session.accountKey]
          ? parsed.session.accountKey
          : null;
        return {
          version: 2,
          nextId: Math.max(Number(parsed.nextId || 600), 600),
          session: {
            loggedIn: Boolean(parsed.session && parsed.session.loggedIn && sessionKey),
            accountKey: sessionKey,
          },
          accounts,
        };
      }

      // Migrate V1 single-account storage without losing any existing user data
      const migrated = createInitialRootStore();
      migrated.nextId = Math.max(Number(parsed.nextId || 600), 600);
      if (parsed.profileKind === 'custom' && parsed.user && parsed.user.email) {
        const key = String(parsed.user.email).trim().toLowerCase();
        const customAcct = normalizeAccountShape(parsed, 'custom');
        if (customAcct) {
          migrated.accounts[key] = customAcct;
          migrated.session = {
            loggedIn: Boolean(parsed.loggedIn),
            accountKey: key,
          };
        }
      } else if (parsed.profileKind === 'demo') {
        const demoAcct = normalizeAccountShape(parsed, 'demo');
        if (demoAcct) migrated.accounts.demo = demoAcct;
        migrated.session = {
          loggedIn: Boolean(parsed.loggedIn),
          accountKey: parsed.loggedIn ? 'demo' : null,
        };
      }
      return migrated;
    } catch {
      return createInitialRootStore();
    }
  }

  let rootStore = loadStore();

  function saveStore() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rootStore));
    } catch {
      // Ignore storage quota / privacy mode errors; stay functional in memory.
    }
  }

  function getActiveAccount() {
    if (!rootStore.session || !rootStore.session.loggedIn || !rootStore.session.accountKey) return null;
    return rootStore.accounts[rootStore.session.accountKey] || null;
  }

  const nextId = () => getNextId(rootStore);

  function enrichBiz(b, acct) {
    const safeType = normalizeBusinessType(b.business_type, 'retail');
    const isDemo = Boolean((acct && acct.profileKind === 'demo') || b.is_demo);
    return { ...clone(b), business_type: safeType, is_demo: isDemo, module_config: clone(MODULES[safeType]) };
  }

  function authPayload(acct) {
    const activeId = acct.user.active_business_id;
    const active = acct.businesses.find((b) => b.id === activeId) || acct.businesses[0] || null;
    if (active) acct.user.active_business_id = active.id;
    return {
      user: { ...clone(acct.user), is_demo: acct.profileKind === 'demo' },
      businesses: acct.businesses.map((b) => enrichBiz(b, acct)),
      active_business: active ? enrichBiz(active, acct) : null,
    };
  }

  function computeDashboard(acct, bizId) {
    const isDemo = acct.profileKind === 'demo';
    const prods = acct.products.filter((p) => p.business_id === bizId && p.is_active);
    const custs = acct.customers.filter((c) => c.business_id === bizId && c.is_active);
    const txs = acct.transactions.filter((t) => t.business_id === bizId && t.status !== 'voided');
    const today = isoDay(0);
    const salesTxs = txs.filter((t) => ['sale', 'dairy_supply', 'service_invoice'].includes(t.tx_type));
    const todaySales = salesTxs.filter((t) => t.tx_date === today);
    const monthSales = salesTxs.reduce((s, t) => s + Number(t.amount || 0), 0);
    const monthExp = txs.filter((t) => ['expense', 'purchase'].includes(t.tx_type)).reduce((s, t) => s + Number(t.amount || 0), 0);
    const lowStock = prods.filter((p) => !p.is_service && Number(p.stock_qty) <= Number(p.reorder_level));
    const cutoff = isoDay(90);
    const expiringSoon = prods.filter((p) => p.expiry_date && p.expiry_date <= cutoff);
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
    prods.forEach((p) => {
      const val = p.is_service ? Number(p.unit_price) : Number(p.stock_qty) * Number(p.unit_price);
      invMap[p.category] = (invMap[p.category] || 0) + val;
    });
    const expMap = {};
    txs.filter((t) => ['expense', 'purchase'].includes(t.tx_type)).forEach((t) => { expMap[t.category] = (expMap[t.category] || 0) + Number(t.amount); });

    const prevMonthRev = monthSales > 0 && isDemo ? Math.round(monthSales * 0.86) : 0;
    const growthPct = monthSales > 0 && isDemo ? 14.2 : 0;

    return {
      is_demo: isDemo,
      kpis: {
        total_revenue: monthSales,
        today_sales: todaySales.reduce((s, t) => s + Number(t.amount || 0), 0),
        today_orders: todaySales.length,
        week_revenue: daily.slice(-7).reduce((s, x) => s + x.sales, 0),
        month_revenue: monthSales,
        prev_month_revenue: prevMonthRev,
        month_growth_pct: growthPct,
        month_expenses: monthExp,
        month_profit_est: monthSales - monthExp,
        payments_received_month: txs.filter((t) => t.tx_type === 'payment').reduce((s, t) => s + Number(t.amount || 0), 0),
        outstanding_balances: outstanding,
        pending_customers: duesCust.length,
        pending_payments_amount: outstanding,
        pending_payments_count: duesCust.length,
        total_products: prods.length,
        inventory_value: Math.round(prods.reduce((s, p) => s + (p.is_service ? 0 : Number(p.stock_qty) * Number(p.unit_price)), 0)),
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
      expiring_soon: clone(expiringSoon),
      recent_transactions: clone(acct.transactions.filter((t) => t.business_id === bizId).slice(0, 10)),
      activity_timeline: clone(acct.activity.filter((a) => a.business_id === bizId).slice(0, 12)),
    };
  }

  function handleScriptedVoice(acct, bizId, text) {
    const raw = String(text || '').trim();
    const low = raw.toLowerCase();
    const isHi = /[\u0900-\u097F]/.test(raw);
    const isDemo = acct.profileKind === 'demo';
    const biz = acct.businesses.find((b) => b.id === bizId) || acct.businesses[0];
    const dash = computeDashboard(acct, bizId);
    const sym = biz.currency_symbol || '₹';

    const pushLog = (role, msg, extra = {}) => {
      acct.voiceMessages[bizId] = acct.voiceMessages[bizId] || [];
      acct.voiceMessages[bizId].push({ id: nextId(), role, text: msg, payload: extra, created_at: isoNow() });
    };
    pushLog('user', raw);

    let reply = '';
    let intent = 'demo_reply';
    let navigate = null;
    let refresh_dashboard = false;
    const detected_language = isHi ? 'hi' : 'en';

    if (low.includes('revenue') || low.includes('sales') || raw.includes('बिक्री')) {
      intent = 'today_revenue';
      if (dash.kpis.total_revenue === 0 && dash.kpis.today_orders === 0) {
        reply = isHi
          ? `${biz.name}: अभी कोई बिक्री दर्ज नहीं है (${sym}0)।`
          : `${biz.name}: no revenue recorded yet (${sym}0 across 0 orders).`;
      } else {
        const tag = isDemo ? ' (Demo sample data)' : '';
        reply = isHi
          ? `${biz.name}${isDemo ? ' (डेमो डेटा)' : ''}: आज की बिक्री ${sym}${dash.kpis.today_sales.toLocaleString('en-IN')} (${dash.kpis.today_orders} ऑर्डर) है।`
          : `${biz.name}${tag}: today's sales are ${sym}${dash.kpis.today_sales.toLocaleString('en-IN')} across ${dash.kpis.today_orders} orders.`;
      }
    } else if (low.includes('low') || raw.includes('खत्म') || raw.includes('कम स्टॉक')) {
      intent = 'low_stock';
      navigate = 'inventory';
      const names = dash.low_stock_items.map((p) => p.name).slice(0, 4).join(', ');
      reply = isHi
        ? `${dash.low_stock_items.length} सामान कम स्टॉक में हैं: ${names || 'कोई नहीं'}।`
        : `${dash.low_stock_items.length} item(s) are running low: ${names || 'none'}.`;
    } else if (low.includes('reorder')) {
      intent = 'reorder_list';
      navigate = 'reorder';
      reply = `Opened the reorder list with ${dash.low_stock_items.length} suggested restock item(s).`;
    } else if (low.includes('booking')) {
      intent = 'bookings';
      navigate = biz.business_type === 'services' ? 'bookings' : 'overview';
      reply = biz.business_type === 'services'
        ? `Opening the bookings schedule for ${biz.name}.`
        : `Bookings are enabled for Service Studio businesses.`;
    } else if (low.includes('dairy') || low.includes('supply')) {
      intent = 'dairy_supply';
      navigate = biz.business_type === 'dairy' ? 'dairy' : 'overview';
      reply = biz.business_type === 'dairy'
        ? `Opening the daily milk supply tracker for ${biz.name}.`
        : `Daily milk supply is enabled for Dairy businesses.`;
    } else if (low.includes('ramesh') && (low.includes('paid') || low.includes('pay'))) {
      const cust = acct.customers.find((c) => c.business_id === bizId && c.name.toLowerCase().includes('ramesh'));
      if (cust) {
        const amt = 2000;
        cust.balance_due = Math.max(0, Number(cust.balance_due) - amt);
        acct.transactions.unshift({
          id: nextId(), business_id: bizId, tx_type: 'payment', amount: amt, paid_amount: amt,
          customer_id: cust.id, customer_name: cust.name, payment_method: 'cash', status: 'completed',
          category: 'Payment', description: `${isDemo ? 'Demo voice payment' : 'Voice payment'} from ${cust.name}`, tx_date: isoDay(0), created_at: isoNow(), source: 'voice',
        });
        acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'create_payment', summary: `${isDemo ? 'Preview payment' : 'Payment'}: ${sym}${amt} from ${cust.name}`, entity_type: 'payment', entity_id: cust.id, source: 'voice', created_at: isoNow() });
        refresh_dashboard = true;
        reply = `${isDemo ? 'Demo preview: ' : ''}recorded ${sym}${amt.toLocaleString('en-IN')} payment from ${cust.name}. Balance is now ${sym}${cust.balance_due.toLocaleString('en-IN')}.`;
      } else {
        reply = `No customer named Ramesh found in ${biz.name}. Try "Show me today's revenue" or "Open customers".`;
      }
    } else if (low.includes('month') || low.includes('performance')) {
      intent = 'month_performance';
      navigate = 'reports';
      if (dash.kpis.month_revenue === 0) {
        reply = `${biz.name}: no revenue recorded yet this month (${sym}0).`;
      } else {
        reply = `${biz.name}${isDemo ? ' (Demo sample data)' : ''} monthly revenue is ${sym}${dash.kpis.month_revenue.toLocaleString('en-IN')} with estimated profit ${sym}${dash.kpis.month_profit_est.toLocaleString('en-IN')}.`;
      }
    } else if (low.includes('customer')) {
      navigate = 'customers';
      reply = `Opening the customers screen for ${biz.name}.`;
    } else if (low.includes('inventory')) {
      navigate = 'inventory';
      reply = `Opening the inventory screen for ${biz.name}.`;
    } else {
      reply = isHi
        ? 'यह एक इंटरैक्टिव UI प्रीव्यू है। आज़माएँ: "आज की कुल बिक्री कितनी हुई?", "कौन से प्रोडक्ट का स्टॉक कम है?"'
        : 'This is a scripted UI preview (no live AI backend connected). Try: "Show me today\'s revenue", "Which products are running low?", "Open customers", or "Show this month\'s performance".';
    }

    const res = {
      session_id: bizId,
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
    saveStore();
    return res;
  }

  function requireActiveAccount() {
    const acct = getActiveAccount();
    if (!acct) {
      const err = new Error('Preview mode: click Sign In or Use Demo.');
      err.status = 401;
      throw err;
    }
    return acct;
  }

  WFV.api = {
    async request(path, options = {}) {
      const method = (options.method || 'GET').toUpperCase();
      const body = options.body || {};
      const cleanPath = String(path || '').split('?')[0];

      await new Promise((r) => setTimeout(r, 35));

      if (cleanPath === '/api/businesses/catalog') {
        return { currencies: clone(CURRENCIES), modules: clone(MODULES) };
      }
      if (cleanPath === '/api/auth/me') {
        const acct = requireActiveAccount();
        return authPayload(acct);
      }
      if (cleanPath === '/api/auth/login') {
        const identifier = String(body.identifier || '').trim().toLowerCase();
        if (identifier === 'demo@example.invalid' || identifier === 'demo') {
          if (!rootStore.accounts.demo) rootStore.accounts.demo = createDemoAccount();
          rootStore.session = { loggedIn: true, accountKey: 'demo' };
          saveStore();
          return authPayload(rootStore.accounts.demo);
        }
        const matchEntry = Object.entries(rootStore.accounts).find(([key, acct]) => {
          if (key === 'demo') return false;
          const emailMatch = String(acct.user.email || '').trim().toLowerCase() === identifier;
          const phoneMatch = acct.user.phone && acct.user.phone !== 'Demo only' && String(acct.user.phone).trim().toLowerCase() === identifier;
          return key === identifier || emailMatch || phoneMatch;
        });
        if (!matchEntry) {
          const err = new Error('No preview account found for that email. Please Create Account or click Use Demo.');
          err.status = 401;
          throw err;
        }
        rootStore.session = { loggedIn: true, accountKey: matchEntry[0] };
        saveStore();
        return authPayload(matchEntry[1]);
      }
      if (cleanPath === '/api/auth/signup') {
        const fullName = String(body.full_name || '').trim();
        const bizName = String(body.business_name || '').trim();
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        const confirmPassword = String(body.confirm_password || '');
        if (!fullName) {
          const err = new Error('Please enter your full name.');
          err.status = 400;
          throw err;
        }
        if (!bizName) {
          const err = new Error('Please enter your business name.');
          err.status = 400;
          throw err;
        }
        if (!email) {
          const err = new Error('Please enter your email address.');
          err.status = 400;
          throw err;
        }
        if (email === 'demo@example.invalid' || email === 'demo') {
          const err = new Error('That email is reserved for the Demo account. Please use a different email.');
          err.status = 400;
          throw err;
        }
        if (Object.prototype.hasOwnProperty.call(rootStore.accounts, email)) {
          const err = new Error('A preview account with this email already exists. Please Sign In instead.');
          err.status = 400;
          throw err;
        }
        if (confirmPassword && password !== confirmPassword) {
          const err = new Error('Passwords do not match.');
          err.status = 400;
          throw err;
        }
        const selectedType = normalizeBusinessType(body.business_type);
        const userId = nextId();
        const bizId = nextId();
        const newBiz = {
          id: bizId,
          owner_id: userId,
          name: bizName,
          business_type: selectedType,
          currency: 'INR',
          currency_symbol: '₹',
          preferred_language: 'en-IN',
          address: '',
          setup_completed: 1,
          is_demo: false,
        };
        const acct = createEmptyAccount(
          {
            id: userId,
            full_name: fullName,
            email,
            phone: 'Demo only',
            active_business_id: bizId,
          },
          newBiz
        );
        rootStore.accounts[email] = acct;
        rootStore.session = { loggedIn: true, accountKey: email };
        saveStore();
        return { ...authPayload(acct), needs_setup: false };
      }
      if (cleanPath === '/api/auth/logout') {
        rootStore.session = { loggedIn: false, accountKey: null };
        saveStore();
        return { ok: true };
      }
      if (cleanPath === '/api/auth/forgot-password') {
        return { ok: true, message: 'Preview mode only: password reset emails are disabled in the static demo.', prototype_reset_token: null };
      }
      if (cleanPath === '/api/auth/reset-password') {
        return { ok: true, message: 'Preview mode: password reset is simulated.' };
      }
      if (cleanPath === '/api/voice/config') {
        return { provider_mode: 'static_preview', webrtc_connect_ready: false, embed_enabled: false, publishable_key: null, api_configured: false, embed_script_url: 'disabled-in-static-preview', docs_note: 'Interactive UI Preview — Sample Data Only (no live voice backend).' };
      }
      if (cleanPath === '/api/voice/catalog') {
        return { source: 'static_preview', voices: [{ id: 'preview-demo', display: 'Scripted Preview Voice', locales: ['en-IN', 'hi-IN'] }] };
      }
      if (cleanPath === '/api/businesses' && method === 'POST') {
        const acct = requireActiveAccount();
        const selectedType = normalizeBusinessType(body.business_type);
        const curr = String(body.currency || 'INR').trim().toUpperCase();
        const b = {
          id: nextId(),
          owner_id: acct.user.id,
          name: String(body.name || '').trim() || 'New Business',
          business_type: selectedType,
          currency: curr,
          currency_symbol: currencySymbol(curr),
          preferred_language: body.preferred_language || 'en-IN',
          address: body.address || '',
          setup_completed: 0,
          is_demo: acct.profileKind === 'demo',
        };
        acct.businesses.push(b);
        acct.user.active_business_id = b.id;
        saveStore();
        return enrichBiz(b, acct);
      }

      const mAct = cleanPath.match(/^\/api\/businesses\/(\d+)\/activate$/);
      if (mAct) {
        const acct = requireActiveAccount();
        const id = Number(mAct[1]);
        const found = acct.businesses.find((x) => x.id === id);
        if (!found) {
          const err = new Error('Business not found.');
          err.status = 404;
          throw err;
        }
        acct.user.active_business_id = found.id;
        saveStore();
        return { ok: true, active_business: enrichBiz(found, acct) };
      }

      const mBiz = cleanPath.match(/^\/api\/businesses\/(\d+)\/(.*)$/);
      if (mBiz) {
        const acct = requireActiveAccount();
        const bizId = Number(mBiz[1]);
        const sub = mBiz[2];
        const biz = acct.businesses.find((x) => x.id === bizId);
        if (!biz) {
          const err = new Error('Business not found.');
          err.status = 404;
          throw err;
        }

        if (sub === 'dashboard') return computeDashboard(acct, bizId);
        if (sub === 'setup' && method === 'POST') {
          const nextType = body.business_type ? normalizeBusinessType(body.business_type) : biz.business_type;
          const nextCurrency = String(body.currency || biz.currency || 'INR').trim().toUpperCase();
          biz.name = String(body.name || biz.name).trim() || biz.name;
          biz.business_type = nextType;
          biz.currency = nextCurrency;
          biz.currency_symbol = currencySymbol(nextCurrency);
          biz.preferred_language = body.preferred_language || biz.preferred_language || 'en-IN';
          biz.address = body.address !== undefined ? String(body.address).trim() : biz.address;
          biz.setup_completed = 1;
          acct.user.active_business_id = biz.id;

          if (Array.isArray(body.products) && body.products.length > 0) {
            acct.products = acct.products.filter((p) => p.business_id !== bizId);
            body.products.forEach((p) => {
              const name = String(p.name || '').trim();
              if (!name) return;
              acct.products.push({
                id: nextId(), business_id: bizId, name, sku: p.sku || '',
                category: p.category || 'General', unit: p.unit || 'unit',
                unit_price: Number(p.unit_price || 0), cost_price: Number(p.cost_price || 0),
                stock_qty: Number(p.stock_qty || 0), reorder_level: Number(p.reorder_level || 5),
                is_service: p.is_service || nextType === 'services' ? 1 : 0, is_active: 1,
                batch_number: p.batch_number || '', expiry_date: p.expiry_date || '',
              });
            });
          }
          if (Array.isArray(body.customers) && body.customers.length > 0) {
            body.customers.forEach((c) => {
              const name = String(c.name || '').trim();
              if (!name) return;
              acct.customers.push({
                id: nextId(), business_id: bizId, name,
                phone: c.phone ? 'Demo only' : '', address: '',
                balance_due: Number(c.balance_due || 0), notes: '', is_active: 1,
              });
            });
          }
          saveStore();
          return { ok: true, business: enrichBiz(biz, acct) };
        }
        if (sub === 'products' && method === 'GET') {
          return { items: clone(acct.products.filter((p) => p.business_id === bizId && p.is_active)) };
        }
        if (sub === 'products' && method === 'POST') {
          const p = {
            id: nextId(), business_id: bizId, sku: body.sku || '', category: body.category || 'General',
            unit: body.unit || 'unit', unit_price: Number(body.unit_price || 0), cost_price: Number(body.cost_price || 0),
            stock_qty: Number(body.stock_qty || 0), reorder_level: Number(body.reorder_level || 5),
            is_service: body.is_service || biz.business_type === 'services' ? 1 : 0, is_active: 1,
            name: body.name || 'New Item', batch_number: body.batch_number || '', expiry_date: body.expiry_date || '',
          };
          acct.products.push(p);
          saveStore();
          return clone(p);
        }
        const mDelProd = sub.match(/^products\/(\d+)$/);
        if (mDelProd && method === 'DELETE') {
          const pid = Number(mDelProd[1]);
          const p = acct.products.find((x) => x.business_id === bizId && x.id === pid);
          if (p) p.is_active = 0;
          acct.reorder.filter((r) => r.business_id === bizId && r.product_id === pid && r.status === 'open').forEach((r) => { r.status = 'dismissed'; });
          saveStore();
          return { ok: true };
        }
        if (sub === 'customers' && method === 'GET') {
          return { items: clone(acct.customers.filter((c) => c.business_id === bizId && c.is_active)) };
        }
        if (sub === 'customers' && method === 'POST') {
          const c = {
            id: nextId(), business_id: bizId, name: body.name || 'Customer',
            phone: body.phone ? 'Demo only' : '', address: body.address || '',
            balance_due: Number(body.balance_due || 0),
            daily_supply_item: body.daily_supply_item || '', daily_supply_qty: Number(body.daily_supply_qty || 0),
            notes: body.notes || '', is_active: 1,
          };
          acct.customers.push(c);
          saveStore();
          return clone(c);
        }
        const mDelCust = sub.match(/^customers\/(\d+)\/delete$/);
        if (mDelCust && method === 'POST') {
          const c = acct.customers.find((x) => x.business_id === bizId && x.id === Number(mDelCust[1]));
          if (c) c.is_active = 0;
          saveStore();
          return { ok: true };
        }
        if (sub === 'transactions' && method === 'GET') {
          const qs = String(path || '').split('?')[1] || '';
          const params = new URLSearchParams(qs);
          const filterType = params.get('tx_type');
          let items = acct.transactions.filter((t) => t.business_id === bizId);
          if (filterType && filterType !== 'all') items = items.filter((t) => t.tx_type === filterType);
          return { items: clone(items) };
        }
        if (sub === 'transactions' && method === 'POST') {
          const prod = acct.products.find((p) => p.business_id === bizId && p.id === Number(body.product_id));
          const cust = acct.customers.find((c) => c.business_id === bizId && c.id === Number(body.customer_id));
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
          if (prod && !prod.is_service && body.tx_type === 'sale') prod.stock_qty = Math.max(0, Number(prod.stock_qty) - qty);
          if (prod && !prod.is_service && body.tx_type === 'inventory_adjust') prod.stock_qty = Number(prod.stock_qty) + qty;
          if (cust && body.tx_type === 'payment') cust.balance_due = Math.max(0, Number(cust.balance_due) - amt);
          if (cust && body.tx_type === 'sale' && body.payment_method === 'credit') cust.balance_due = Number(cust.balance_due) + amt;
          acct.transactions.unshift(tx);
          acct.activity.unshift({ id: nextId(), business_id: bizId, action: `create_${tx.tx_type}`, summary: tx.description, entity_type: tx.tx_type, entity_id: tx.id, source: 'ui', created_at: isoNow() });
          saveStore();
          return clone(tx);
        }
        if (sub === 'transactions/undo' && method === 'POST') {
          const last = acct.transactions.find((t) => t.business_id === bizId && t.status !== 'voided');
          if (last) last.status = 'voided';
          saveStore();
          return { ok: true, reverted: last ? clone(last) : null };
        }
        if (sub === 'dairy/supplies' && method === 'GET') {
          const sup = acct.dairySupplies.filter((s) => s.business_id === bizId);
          const accts = acct.customers.filter((c) => c.business_id === bizId && c.is_active).map((c) => ({
            customer_id: c.id, customer_name: c.name, balance_due: c.balance_due,
            deliveries: sup.filter((s) => s.customer_id === c.id).length,
            total_qty: sup.filter((s) => s.customer_id === c.id).reduce((sum, s) => sum + Number(s.quantity), 0),
            monthly_bill: sup.filter((s) => s.customer_id === c.id).reduce((sum, s) => sum + Number(s.total_amount), 0),
          }));
          return { month: isoDay(0).slice(0, 7), supplies: clone(sup), monthly_accounts: accts };
        }
        if (sub === 'dairy/supplies' && method === 'POST') {
          const cust = acct.customers.find((c) => c.business_id === bizId && c.id === Number(body.customer_id));
          const prod = acct.products.find((p) => p.business_id === bizId && p.id === Number(body.product_id)) || acct.products.find((p) => p.business_id === bizId);
          const qty = Number(body.quantity || 1);
          const amt = prod ? qty * Number(prod.unit_price) : qty * 60;
          acct.dairySupplies.unshift({ id: nextId(), business_id: bizId, customer_id: cust ? cust.id : 0, customer_name: cust ? cust.name : 'Customer', product_name: prod ? prod.name : 'Milk', quantity: qty, unit: 'L', total_amount: amt, supply_date: isoDay(0), billing_month: isoDay(0).slice(0, 7) });
          saveStore();
          return { ok: true };
        }
        if (sub === 'bookings') {
          if (method === 'POST') {
            acct.bookings.unshift({ id: nextId(), business_id: bizId, status: 'scheduled', ...body });
            saveStore();
          }
          return { items: clone(acct.bookings.filter((b) => b.business_id === bizId)) };
        }
        if (sub === 'reorder') {
          return { items: clone(acct.reorder.filter((r) => r.business_id === bizId)) };
        }
        if (sub === 'reorder/generate' && method === 'POST') {
          const existingOpen = new Set(acct.reorder.filter((r) => r.business_id === bizId && r.status === 'open').map((r) => r.product_id));
          acct.products
            .filter((p) => p.business_id === bizId && p.is_active && !p.is_service && Number(p.stock_qty) <= Number(p.reorder_level) && !existingOpen.has(p.id))
            .forEach((p) => {
              const suggested = Math.max(p.reorder_level * 2 - p.stock_qty, p.reorder_level);
              acct.reorder.push({
                id: nextId(), business_id: bizId, product_id: p.id, product_name: p.name,
                current_qty: p.stock_qty, suggested_qty: suggested, unit: p.unit,
                estimated_cost: Math.round(suggested * (p.cost_price || p.unit_price * 0.75)),
                supplier_name: 'Preferred supplier', status: 'open',
              });
            });
          saveStore();
          return { ok: true, items: clone(acct.reorder.filter((r) => r.business_id === bizId)) };
        }
        const mRe = sub.match(/^reorder\/(\d+)$/);
        if (mRe && method === 'PATCH') {
          const r = acct.reorder.find((x) => x.business_id === bizId && x.id === Number(mRe[1]));
          if (r) r.status = body.status || r.status;
          saveStore();
          return { ok: true };
        }
        if (sub === 'activity') {
          return { items: clone(acct.activity.filter((a) => a.business_id === bizId)) };
        }
        if (sub === 'backups') {
          if (method === 'POST') return { ok: true, backup: { filename: 'demo-preview-no-disk-backup.db', size_bytes: 0 } };
          return { backups: [] };
        }
        if (sub === 'voice/history') {
          return { session_id: bizId, messages: clone(acct.voiceMessages[bizId] || []) };
        }
        if (sub === 'voice/command' && method === 'POST') {
          return handleScriptedVoice(acct, bizId, body.text);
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

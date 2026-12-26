/* Local Persistent Mock Adapter for GitHub Pages Static Demo Preview.
 * Zero network requests, zero backend dependencies, zero real credentials.
 * Uses fictional Indian sample data only and stores preview state in localStorage.
 */
window.WFV = window.WFV || {};

(function () {
  const STORAGE_KEY = 'wfv_preview_state_v1';

  const isoDay = (offsetDays = 0) => {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetDays);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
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
      terms: { person: 'customer', persons: 'customers', catalog: 'product', catalogs: 'products', sale: 'sale', inventoryLabel: 'inventory' },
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
        "Show me today's sales",
        'Add a customer',
        'Show all products',
        'Which products are running low?',
        'Open reports',
      ],
    },
    dairy: {
      label: 'Dairy & Milk Supply',
      subtitle: 'Daily milk delivery, customer accounts, monthly bills & payments',
      accent: 'lime',
      terms: { person: 'customer', persons: 'customers', catalog: 'dairy product', catalogs: 'dairy products', sale: 'sale', inventoryLabel: 'dairy products' },
      nav: [
        { id: 'overview', label: 'Dashboard', icon: 'grid' },
        { id: 'dairy', label: 'Daily Supply', icon: 'droplet' },
        { id: 'inventory', label: 'Dairy Products', icon: 'box' },
        { id: 'customers', label: 'Monthly Accounts', icon: 'users' },
        { id: 'sales', label: 'Bills & Payments', icon: 'receipt' },
        { id: 'reports', label: 'Reports', icon: 'chart' },
        { id: 'activity', label: 'Audit Trail', icon: 'history' },
      ],
      features: { inventory: true, credit_balances: true, reordering: false, dairy_supply: true, batch_expiry: false, service_bookings: false, bulk_orders: false },
      starter_products: [
        { name: 'Full Cream Milk', unit: 'L', unit_price: 68, cost_price: 56, stock_qty: 95, reorder_level: 30, category: 'Milk' },
        { name: 'Fresh Curd', unit: 'kg', unit_price: 90, cost_price: 68, stock_qty: 14, reorder_level: 10, category: 'Cultured' },
      ],
      voice_prompts: [
        "Show me today's sales",
        'Add a customer',
        'Open daily supply',
        'Show all products',
        'Open reports',
      ],
    },
    pharmacy: {
      label: 'Pharmacy & Medical',
      subtitle: 'Medicine stock, batch numbers, expiry alerts & prescription bills',
      accent: 'coral',
      terms: { person: 'patient', persons: 'patients', catalog: 'medicine', catalogs: 'medicines', sale: 'bill', inventoryLabel: 'medicines & batches' },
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
        "Show me today's sales",
        'Add a patient',
        'Open medicines',
        'Which medicines are running low?',
        'Open reports',
      ],
    },
    hardware: {
      label: 'Hardware & Tools',
      subtitle: 'Tools, building materials, supplier purchases & contractor dues',
      accent: 'coral',
      terms: { person: 'contractor', persons: 'contractors', catalog: 'tool / material', catalogs: 'tools & stock', sale: 'sale', inventoryLabel: 'tools & stock' },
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
        "Show me today's sales",
        'Add a contractor',
        'Open contractors',
        'Show all tools',
        'Open reorder list',
      ],
    },
    wholesale: {
      label: 'Wholesale Distribution',
      subtitle: 'Bulk inventory, cartons, dealer orders & ledger accounts',
      accent: 'lime',
      terms: { person: 'dealer', persons: 'dealers', catalog: 'wholesale item', catalogs: 'bulk inventory', sale: 'sale', inventoryLabel: 'bulk inventory' },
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
        "Show me today's sales",
        'Add a dealer',
        'Open dealers',
        'Open restock queue',
        'Open reports',
      ],
    },
    services: {
      label: 'Service Studio',
      subtitle: 'Clients, bookings, tasks, service menu & invoices',
      accent: 'coral',
      terms: { person: 'client', persons: 'clients', catalog: 'service', catalogs: 'services', sale: 'invoice', inventoryLabel: 'services menu' },
      nav: [
        { id: 'overview', label: 'Dashboard', icon: 'grid' },
        { id: 'bookings', label: 'Bookings & Tasks', icon: 'calendar' },
        { id: 'sales', label: 'Invoices & Payments', icon: 'receipt' },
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
        "Show me today's sales",
        'Add a client',
        'Open bookings',
        'Show pending tasks',
        'Open reports',
      ],
    },
    other: {
      label: 'Other SMB',
      subtitle: 'Flexible sales, inventory, customer accounts & reports',
      accent: 'lime',
      terms: { person: 'customer', persons: 'customers', catalog: 'product', catalogs: 'products', sale: 'sale', inventoryLabel: 'catalog & stock' },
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
        "Show me today's sales",
        'Add a customer',
        'Show all products',
        'Open reports',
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
      tasks: [],
      reorder: [],
      activity: [],
      voiceMessages: {},
      pendingActions: {},
      pendingClarification: {},
      voiceIdemp: {},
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
      tasks: [],
      reorder: [],
      activity: [],
      voiceMessages: {},
      pendingActions: {},
      pendingClarification: {},
      voiceIdemp: {},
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
      tasks: Array.isArray(acct.tasks) ? acct.tasks : [],
      reorder: Array.isArray(acct.reorder) ? acct.reorder : [],
      activity: Array.isArray(acct.activity) ? acct.activity : [],
      voiceMessages: acct.voiceMessages && typeof acct.voiceMessages === 'object' ? acct.voiceMessages : {},
      pendingActions: acct.pendingActions && typeof acct.pendingActions === 'object' ? acct.pendingActions : {},
      pendingClarification: acct.pendingClarification && typeof acct.pendingClarification === 'object' ? acct.pendingClarification : {},
      voiceIdemp: acct.voiceIdemp && typeof acct.voiceIdemp === 'object' ? acct.voiceIdemp : {},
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
      return true;
    } catch {
      return false;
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

  const DEVA_DIGITS = { '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9' };
  const NUMBER_WORDS = {
    ek: 1, one: 1, 'एक': 1, a: 1, an: 1,
    do: 2, two: 2, 'दो': 2,
    teen: 3, three: 3, 'तीन': 3,
    char: 4, chaar: 4, four: 4, 'चार': 4,
    panch: 5, paanch: 5, five: 5, 'पांच': 5, 'पाँच': 5,
    chhe: 6, che: 6, six: 6, 'छह': 6,
    saat: 7, sat: 7, seven: 7, 'सात': 7,
    aath: 8, eight: 8, 'आठ': 8,
    nau: 9, nine: 9, 'नौ': 9,
    das: 10, ten: 10, 'दस': 10,
    pandrah: 15, fifteen: 15, 'पंद्रह': 15,
    bees: 20, twenty: 20, 'बीस': 20,
    pachees: 25, 'पच्चीस': 25,
    tees: 30, thirty: 30, 'तीस': 30,
    chalis: 40, forty: 40, 'चालीस': 40,
    pachas: 50, fifty: 50, 'पचास': 50,
    sau: 100, hundred: 100, 'सौ': 100,
    half: 0.5, aadha: 0.5, adha: 0.5, 'आधा': 0.5,
  };

  const UNIT_MAP = [
    [/^(litres?|liters?|ltrs?|l|लीटर|लिटर)$/i, 'L'],
    [/^(ml|millilitres?|milliliters?|मिली)$/i, 'ml'],
    [/^(kgs?|kilos?|kilograms?|किलो)$/i, 'kg'],
    [/^(grams?|gms?|gm|g|ग्राम)$/i, 'g'],
    [/^(packets?|packs?|pkts?|पैकेट)$/i, 'pack'],
    [/^(boxes?|box|बॉक्स|डिब्बे|डिब्बा)$/i, 'box'],
    [/^(bags?|बोरी)$/i, 'bag'],
    [/^(sacks?|बोरा)$/i, 'sack'],
    [/^(cartons?|कार्टन)$/i, 'carton'],
    [/^(cases?|केस)$/i, 'case'],
    [/^(bundles?|बंडल)$/i, 'bundle'],
    [/^(crates?|क्रेट)$/i, 'crate'],
    [/^(dozens?|doz|दर्जन)$/i, 'dozen'],
    [/^(trays?|ट्रे)$/i, 'tray'],
    [/^(tons?|tonnes?|टन)$/i, 'ton'],
    [/^(quintals?|क्विंटल)$/i, 'quintal'],
    [/^(strips?|स्ट्रिप)$/i, 'strip'],
    [/^(tablets?|tabs?|गोली|टैबलेट)$/i, 'tablet'],
    [/^(capsules?|caps?|कैप्सूल)$/i, 'capsule'],
    [/^(tubes?|ट्यूब)$/i, 'tube'],
    [/^(vials?|शीशी)$/i, 'vial'],
    [/^(bottles?|बोतल)$/i, 'bottle'],
    [/^(pieces?|pcs?|pc|पीस)$/i, 'piece'],
    [/^(meters?|metres?|mtrs?|मीटर)$/i, 'm'],
    [/^(feet|foot|ft|फीट)$/i, 'ft'],
    [/^(visits?|विजिट)$/i, 'visit'],
    [/^(sessions?|सत्र)$/i, 'session'],
    [/^(hours?|hrs?|घंटे)$/i, 'hour'],
    [/^(units?|यूनिट)$/i, 'unit'],
  ];

  const BUSINESS_ALIASES = {
    retail: {
      doodh: 'milk', dudh: 'milk', 'दूध': 'milk',
      cheeni: 'sugar', chini: 'sugar', 'चीनी': 'sugar', 'शक्कर': 'sugar',
      chawal: 'rice', 'चावल': 'rice',
      atta: 'wheat atta', aata: 'wheat atta', 'आटा': 'wheat atta',
      tel: 'oil', 'तेल': 'oil',
      chai: 'tea', 'चाय': 'tea',
      biscuit: 'biscuits', 'बिस्कुट': 'biscuits',
      dal: 'toor dal', daal: 'toor dal', 'दाल': 'toor dal',
    },
    dairy: {
      doodh: 'milk', dudh: 'milk', 'दूध': 'milk',
      dahi: 'curd', 'दही': 'curd',
      paneer: 'paneer', 'पनीर': 'paneer',
    },
    pharmacy: {
      paracetamol: 'paracetamol 500mg',
      amoxicillin: 'amoxicillin 500mg',
      ors: 'ors electrolyte pack',
    },
    hardware: {
      cement: 'portland cement',
      pipe: 'pvc pipe',
      putty: 'wall putty',
      screw: 'steel screws',
    },
    wholesale: {
      chawal: 'rice', 'चावल': 'rice',
      cheeni: 'sugar', chini: 'sugar', 'चीनी': 'sugar',
      tel: 'oil', 'तेल': 'oil',
      biscuit: 'biscuits', 'बिस्कुट': 'biscuits',
    },
    services: {},
    other: {
      doodh: 'milk', dudh: 'milk', 'दूध': 'milk',
      cheeni: 'sugar', chini: 'sugar', 'चीनी': 'sugar',
      chawal: 'rice', 'चावल': 'rice',
    },
  };

  const UNIT_PATTERN_STR = 'litres?|liters?|ltrs?|millilitres?|milliliters?|ml|kgs?|kilos?|kilograms?|grams?|gms?|gm|packets?|packs?|pkts?|boxes?|box|bags?|sacks?|cartons?|cases?|bundles?|crates?|dozens?|doz|trays?|tons?|tonnes?|quintals?|strips?|tablets?|tabs?|capsules?|caps?|tubes?|vials?|bottles?|pieces?|pcs?|pc|meters?|metres?|mtrs?|feet|foot|ft|visits?|sessions?|hours?|hrs?|units?|l|g|लीटर|लिटर|मिली|किलो|ग्राम|पैकेट|बॉक्स|डिब्बे|डिब्बा|बोरी|बोरा|कार्टन|केस|बंडल|क्रेट|दर्जन|ट्रे|टन|क्विंटल|स्ट्रिप|गोली|टैबलेट|कैप्सूल|ट्यूब|शीशी|बोतल|पीस|मीटर|फीट|विजिट|सत्र|घंटे|यूनिट';

  function getBizModule(biz) {
    const t = normalizeBusinessType(biz && biz.business_type, 'retail');
    return MODULES[t] || MODULES.retail;
  }

  function getBizTerms(biz) {
    const mod = getBizModule(biz);
    return mod.terms || { person: 'customer', persons: 'customers', catalog: 'product', catalogs: 'products', sale: 'sale', inventoryLabel: 'inventory' };
  }

  function getBizFeatures(biz) {
    return getBizModule(biz).features || {};
  }

  function getAllowedViews(biz) {
    const nav = getBizModule(biz).nav || [];
    const set = new Set(nav.map((n) => n.id));
    set.add('overview');
    return set;
  }

  function normalizeDevanagariDigits(str) {
    return String(str || '')
      .replace(/[०-९]/g, (ch) => DEVA_DIGITS[ch] || ch)
      .replace(/\u093C/g, '');
  }

  function normalizePhoneNumber(raw) {
    const cleaned = normalizeDevanagariDigits(raw).replace(/[\s\-()]/g, '');
    if (/^\+91\d{10}$/.test(cleaned)) return cleaned.slice(3);
    if (/^91\d{10}$/.test(cleaned)) return cleaned.slice(2);
    if (/^\d{10}$/.test(cleaned)) return cleaned;
    return null;
  }

  function extractPhoneNumber(text) {
    const norm = normalizeDevanagariDigits(text);
    const m = norm.match(/(?:\+91[\s-]?)?(?:\d[\s-]?){9}\d/);
    if (!m) return null;
    return normalizePhoneNumber(m[0]);
  }

  function detectLang(raw) {
    if (/[\u0900-\u097F]/.test(raw)) return 'hi';
    if (/\b(aaj|kitni|kitna|kitne|karo|kardo|dikhao|batao|jodo|jod|doodh|cheeni|chawal|bikri|bacha|nayi|naya|ek|mujhe|haan|nahi|mat|mera|meri|ka|ki|ke|mein|ko|se|par|hai|tha|liye|kholo|banao|badlo|kiya|diye|diya)\b/i.test(raw)) {
      return 'hinglish';
    }
    return 'en';
  }

  function normalizeUnit(token) {
    const clean = String(token || '').trim().replace(/[.,!?।]+$/g, '');
    for (const [re, canonical] of UNIT_MAP) {
      if (re.test(clean)) return canonical;
    }
    return null;
  }

  function titleCase(s) {
    return String(s || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => (w.length <= 2 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
      .join(' ');
  }

  function escapeRegex(s) {
    return String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function extractQtyAndUnit(text) {
    const norm = normalizeDevanagariDigits(text);
    const numUnitRe = new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(${UNIT_PATTERN_STR})(?=\\s|$|[.,!?।])`, 'i');
    const m = norm.match(numUnitRe);
    if (m) return { qty: Number(m[1]), unit: normalizeUnit(m[2]) || 'unit', rawMatch: m[0] };

    const tokens = norm.toLowerCase().replace(/[,!?।]/g, ' ').split(/\s+/).filter(Boolean);
    for (let i = 0; i < tokens.length; i++) {
      const val = Object.prototype.hasOwnProperty.call(NUMBER_WORDS, tokens[i]) ? NUMBER_WORDS[tokens[i]] : NaN;
      if (!Number.isNaN(val) && i + 1 < tokens.length) {
        const u = normalizeUnit(tokens[i + 1]);
        if (u) return { qty: val, unit: u, rawMatch: `${tokens[i]} ${tokens[i + 1]}` };
      }
    }
    const stripped = norm
      .replace(/(?:\+91[\s-]?)?(?:\d[\s-]?){9}\d/g, ' ')
      .replace(/(?:₹|rs\.?|inr|rupees?|रुपये|रुपए)\s*[\d,]+(?:\.\d+)?/gi, ' ')
      .replace(/[\d,]+(?:\.\d+)?\s*(?:rs\.?|inr|rupees?|रुपये|रुपए)/gi, ' ');
    const plain = stripped.match(/(?:^|\s)(\d+(?:\.\d+)?)(?=\s|$|[.,!?।])/);
    if (plain) return { qty: Number(plain[1]), unit: null, rawMatch: plain[0].trim() };
    for (const tok of tokens) {
      if (tok !== 'a' && tok !== 'an' && tok !== 'ek' && Object.prototype.hasOwnProperty.call(NUMBER_WORDS, tok)) {
        return { qty: NUMBER_WORDS[tok], unit: null, rawMatch: tok };
      }
    }
    return { qty: null, unit: null, rawMatch: '' };
  }

  function extractExplicitAmount(text) {
    const norm = normalizeDevanagariDigits(text).replace(/,/g, '');
    const m1 = norm.match(/(?:₹|rs\.?|inr|rupees?|रुपये|रुपए)\s*(\d+(?:\.\d+)?)/i);
    if (m1) return Number(m1[1]);
    const m2 = norm.match(/(\d+(?:\.\d+)?)\s*(?:rs\.?|inr|rupees?|रुपये|रुपए)/i);
    if (m2) return Number(m2[1]);
    const m3 = norm.match(/\b(?:for|@|at|price|amount|total|worth)\s+(?:of\s+)?(\d+(?:\.\d+)?)(?:\s+([^\s.,!?।]+))?/i);
    if (m3 && !(m3[2] && normalizeUnit(m3[2]))) return Number(m3[1]);
    return null;
  }

  function cleanProductCandidate(raw) {
    let s = normalizeDevanagariDigits(raw).trim().replace(/[.,!?।]/g, ' ');
    s = s
      .replace(/(?:\+91[\s-]?)?(?:\d[\s-]?){9}\d/g, ' ')
      .replace(/(?:₹|rs\.?|inr|rupees?|रुपये|रुपए)\s*[\d,]+(?:\.\d+)?|[\d,]+(?:\.\d+)?\s*(?:rs\.?|inr|rupees?|रुपये|रुपए)/gi, ' ')
      .replace(/^\s*(?:please\s+|can you\s+|could you\s+|i want to\s+)?(?:add|create|register|record\s+(?:a\s+)?sale(?:\s+of)?|sell|sold|bought|purchased|new\s+sale(?:\s+of)?|update|set|change|check|how\s+much|how\s+many|stock\s+of|mujhe|mere|ek|nayi|naya)(?:\s+|$)/i, '')
      .replace(new RegExp(`\\b(?:to\\s+(?:my\\s+)?(?:inventory|stock|catalog)|in\\s+(?:my\\s+)?(?:inventory|stock|catalog)|into\\s+inventory|stock\\s+mein|in\\s+stock|to|stock|inventory|catalog|available|is\\s+available|are\\s+available|left|remaining|batao|dikhao|karo|kardo|add\\s+karo|update\\s+karo|jod\\s+do|jodo|becha|khareeda|kharida|hai|hain|bacha|bache|kitna|kitni|kitne|ka|ki|ke|for|rs\\.?|inr|rupees?|on\\s+credit|by\\s+cash|with\\s+upi|cash|upi|credit|bank|card|please|of|record|sales?|total|amount|price|bills?|invoices?|bought|purchased|product|products|item|items|medicine|medicines|tool|tools|${UNIT_PATTERN_STR})\\b`, 'gi'), ' ')
      .replace(/(?:लीटर|लिटर|मिली|किलो|ग्राम|पैकेट|बॉक्स|डिब्बे|डिब्बा|बोरी|बोरा|कार्टन|केस|बंडल|क्रेट|दर्जन|ट्रे|टन|क्विंटल|स्ट्रिप|गोली|टैबलेट|कैप्सूल|ट्यूब|शीशी|बोतल|पीस|मीटर|फीट|स्टॉक|में|जोड़\s*दो|जोड़ो|ऐड\s*करो|करो|है|हैं|कितना|कितनी|कितने|बचा|उपलब्ध|रुपये|रुपए|का|की|के)/g, ' ')
      .replace(/\d+(?:\.\d+)?/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const words = s.split(' ').filter((w) => w && !Object.prototype.hasOwnProperty.call(NUMBER_WORDS, w.toLowerCase()));
    return words.join(' ').trim();
  }

  function findProducts(acct, biz, rawText) {
    const bizId = biz.id;
    const prods = acct.products.filter((p) => p.business_id === bizId && p.is_active);
    if (!prods.length) return { exact: null, matches: [] };
    const normText = normalizeDevanagariDigits(rawText).toLowerCase();
    const candidate = cleanProductCandidate(rawText).toLowerCase();
    const aliases = BUSINESS_ALIASES[biz.business_type] || {};
    const aliasTarget = aliases[candidate] || null;

    const exact = prods.find((p) => p.name.toLowerCase() === candidate || (aliasTarget && p.name.toLowerCase() === aliasTarget));
    if (exact) return { exact, matches: [exact] };

    const sorted = [...prods].sort((a, b) => b.name.length - a.name.length);
    const fullMatches = sorted.filter((p) => {
      const esc = escapeRegex(p.name.toLowerCase());
      return new RegExp(`(?:^|[^a-z0-9])${esc}(?:$|[^a-z0-9])`, 'i').test(normText);
    });
    if (fullMatches.length) return { exact: fullMatches.length === 1 ? fullMatches[0] : null, matches: fullMatches };

    for (const [alias, canonical] of Object.entries(aliases)) {
      const aliasPresent = /[\u0900-\u097F]/.test(alias)
        ? normText.includes(alias)
        : new RegExp(`\\b${escapeRegex(alias)}\\b`, 'i').test(normText);
      if (!aliasPresent) continue;
      const base = canonical.replace(/s$/, '');
      const hits = sorted.filter((p) => {
        const pn = p.name.toLowerCase();
        return pn.includes(canonical) || pn.includes(base);
      });
      if (hits.length) return { exact: hits.length === 1 ? hits[0] : null, matches: hits };
    }

    if (candidate && candidate.length >= 2) {
      const candBase = candidate.replace(/s$/, '');
      const hits = sorted.filter((p) => p.name.toLowerCase().includes(candBase));
      if (hits.length) return { exact: hits.length === 1 ? hits[0] : null, matches: hits };
    }
    return { exact: null, matches: [] };
  }

  function findCustomers(acct, bizId, rawText) {
    const custs = acct.customers.filter((c) => c.business_id === bizId && c.is_active);
    if (!custs.length) return [];
    const norm = normalizeDevanagariDigits(rawText).toLowerCase();
    const full = custs.filter((c) => new RegExp(`\\b${escapeRegex(c.name.toLowerCase())}\\b`, 'i').test(norm));
    if (full.length) return full;
    return custs.filter((c) => {
      const first = c.name.trim().toLowerCase().split(/\s+/)[0];
      if (!first || first.length < 2) return false;
      return new RegExp(`\\b${escapeRegex(first)}\\b`, 'i').test(norm);
    });
  }

  function extractPersonName(raw) {
    let s = normalizeDevanagariDigits(raw).trim().replace(/[.,!?।]/g, ' ');
    s = s
      .replace(/(?:\+91[\s-]?)?(?:\d[\s-]?){9}\d/g, ' ')
      .replace(/(?:₹|rs\.?|inr|rupees?|रुपये|रुपए)\s*[\d,]+(?:\.\d+)?/gi, ' ')
      .replace(/\b(please|can you|could you|i want to|would like to|add|create|register|save|new|find|search|show|check|get|update|change|set|edit|my|to|list|account|profile|record|details|info|information|balance|due|dues|phone|number|mobile|address|note|notes|for|of|as|a|an|the|named|called|with|customer|customers|dealer|dealers|patient|patients|contractor|contractors|client|clients|mera|meri|nayi|naya|ek|jodo|jod|do|karo|kardo|banao|dikhao|batao|ka|ki|ke|ko|mein|se|hai|kitna|kitni|bakaya|nam|naam)\b/gi, ' ')
      .replace(/(?:कृपया|नया|नई|एक|ग्राहक|डीलर|मरीज़|मरीज|ठेकेदार|क्लाइंट|जोड़ो|जोड़\s*दो|ऐड\s*करो|करो|बनाओ|दिखाओ|बताओ|खोजो|बकाया|खाता|फोन|नंबर|पता|नाम|का|की|के|को|में|है)/g, ' ')
      .replace(/\d+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return s ? titleCase(s) : '';
  }

  function isConfirmPhrase(text) {
    const t = String(text || '').trim().toLowerCase().replace(/[.!?।]+$/g, '');
    return /^(yes|yes please|yes confirm|yes save|confirm|confirmed|ok|ok confirm|okay|proceed|go ahead|sure|sure confirm|save it|haan|haan ji|ha|ha confirm|haan kar do|kar do|kardo|save karo|हाँ|हां जी|हाँ कर दो|पुष्टि|पुष्टि करो|ठीक है|ठीक है पुष्टि)$/.test(t);
  }

  function isCancelPhrase(text) {
    const t = String(text || '').trim().toLowerCase().replace(/[.!?।]+$/g, '');
    return /^(no|no thanks|cancel|cancel it|never mind|nevermind|stop|abort|dont|don't|nahi|nahi cancel|cancel karo|mat karo|mat|नहीं|रद्द|रद्द करो|मत करो)$/.test(t);
  }

  function detectPaymentMethod(text) {
    const low = String(text || '').toLowerCase();
    if (/\b(credit|udhaar|udhar|pending|unpaid|उधार)\b/.test(low)) return 'credit';
    if (/\b(upi|gpay|phonepe|paytm|online)\b/.test(low)) return 'upi';
    if (/\b(bank|neft|rtgs|transfer)\b/.test(low)) return 'bank';
    if (/\b(card|debit)\b/.test(low)) return 'card';
    return 'cash';
  }

  function resolveNavDestination(raw, biz) {
    if (/\b(go\s+back|back|previous\s+page|last\s+page)\b|वापस\s*जाओ|पीछे\s*जाओ/i.test(raw)) return { dest: '__back__', label: 'previous screen' };
    if (/\b(dashboard|home|overview)\b|डैशबोर्ड|होम/i.test(raw)) return { dest: 'overview', label: 'Dashboard' };
    if (/\b(restock\s+queue|restock\s+list|reorder\s+list|reorder)\b|रीऑर्डर/i.test(raw)) return { dest: 'reorder', label: biz.business_type === 'wholesale' ? 'Restock Queue' : 'Reorder List' };
    if (/\b(daily\s+supply|milk\s+supply|dairy\s+supply|deliveries|dairy)\b|डेयरी|सप्लाई/i.test(raw)) return { dest: 'dairy', label: 'Daily Supply' };
    if (/\b(audit\s+trail|audit|activity|history)\b|ऑडिट|गतिविधि/i.test(raw)) return { dest: 'activity', label: 'Audit Trail' };
    if (/\b(reports?|analytics|summary)\b|रिपोर्ट/i.test(raw)) return { dest: 'reports', label: 'Reports' };
    if (/\b(bookings?|appointments?|schedule|tasks?|to-?dos?)\b|बुकिंग|टास्क/i.test(raw)) return { dest: 'bookings', label: 'Bookings & Tasks' };
    if (/\b(bulk\s+orders?|sales?|ledger|bills?|invoices?|transactions?)\b|बिक्री|हिसाब|बिल/i.test(raw)) return { dest: 'sales', label: biz.business_type === 'wholesale' ? 'Bulk Orders & Ledger' : 'Sales & Ledger' };
    if (/\b(customers?|dealers?|patients?|contractors?|clients?)\b|ग्राहक|डीलर|मरीज़|मरीज|ठेकेदार|क्लाइंट/i.test(raw)) return { dest: 'customers', label: titleCase(getBizTerms(biz).persons) };
    if (/\b(inventory|stock|products?|items?|catalog|medicines?|batches?|tools?|materials?|bulk\s+inventory)\b|इन्वेंटरी|स्टॉक|दवाइयाँ|दवा|सामान|प्रोडक्ट/i.test(raw)) return { dest: 'inventory', label: titleCase(getBizTerms(biz).inventoryLabel) };
    return null;
  }

  function parseIntent(raw, biz) {
    const norm = normalizeDevanagariDigits(raw).trim();
    const low = norm.toLowerCase();
    const lang = detectLang(raw);
    const terms = getBizTerms(biz);
    const features = getBizFeatures(biz);
    const { qty, unit } = extractQtyAndUnit(raw);
    const amount = extractExplicitAmount(raw);
    const phone = extractPhoneNumber(raw);
    const paymentMethod = detectPaymentMethod(raw);

    const hasPersonWord = /\b(customers?|dealers?|patients?|contractors?|clients?)\b|ग्राहक|डीलर|मरीज़|मरीज|ठेकेदार|क्लाइंट/i.test(raw);
    const hasSaleWord = /\b(sales?|sold|sell|bought|purchased|invoices?|bills?)\b|बेचा|बेची|खरीदा|बिक्री|बिल/i.test(raw);
    const hasExpenseWord = /\b(expenses?|spent|kharcha|kharch|kharche)\b|खर्च|खर्चे/i.test(raw);
    const hasPurchaseWord = /\b(purchases?|supplier\s+order)\b|खरीद|परचेज/i.test(raw);
    const hasBulkOrderWord = /\bbulk\s+orders?\b|\bdispatch\s+order\b/i.test(raw);
    const hasSupplierWord = /\bsuppliers?\b|सप्लायर/i.test(raw);
    const hasTaskWord = /\b(tasks?|to-?dos?|reminders?)\b|टास्क|याद\s*दिलाओ/i.test(raw);
    const hasBookingWord = /\b(bookings?|appointments?)\b|^\s*book\s+|बुकिंग/i.test(raw);
    const hasDeleteWord = /\b(delete|remove|archive|erase|drop)\b|हटाओ|डिलीट|आर्काइव/i.test(raw);
    const hasPriceEditWord = /\b(change|update|set|edit)\b.*\bprice\b|\bprice\b.*\b(change|update|set|karo)\b|कीमत\s*बदलो/i.test(raw);
    const hasPaymentWord = /\b(paid|pay|payment|received|diye|diya|chukaya)\b|दिए|दिया|भुगतान/i.test(raw);
    const hasNavVerb = /^\s*(?:please\s+)?(?:open|go\s+to|navigate\s+to|take\s+me\s+to|switch\s+to|visit|view|show\s+me|show)\b|खोलो|जाओ/i.test(raw);
    const hasMutationVerb = /\b(add|create|register|record|sell|sold|bought|purchased|update|set|change|edit|delete|remove|archive|make|schedule|complete|finish|mark|restock|plus)\b|जोड़ो|जोड़\s*दो|बनाओ|ऐड|हटाओ|डिलीट|बदलो|बेचा|खरीदा|दर्ज/i.test(raw);

    const frame = {
      raw, norm, low, lang, bizType: biz.business_type, terms, features,
      action: 'unsupported', entity: null, navDest: null, navLabel: null, targetLang: null,
      qty, unit, amount, phone, paymentMethod,
      isMutation: hasMutationVerb,
      isPureNav: hasNavVerb && !hasMutationVerb,
      isHighConfidence: true,
    };

    if (/\b(switch|change|set|speak|reply|talk)\b.*\b(hindi|हिन्दी|हिंदी)\b|हिन्दी\s*में|हिंदी\s*में/i.test(raw)) {
      return { ...frame, action: 'set_lang', entity: 'language', targetLang: 'hi' };
    }
    if (/\b(switch|change|set|speak|reply|talk)\b.*\b(hinglish)\b/i.test(raw)) {
      return { ...frame, action: 'set_lang', entity: 'language', targetLang: 'hinglish' };
    }
    if (/\b(switch|change|set|speak|reply|talk)\b.*\b(english)\b|अंग्रेजी\s*में/i.test(raw)) {
      return { ...frame, action: 'set_lang', entity: 'language', targetLang: 'en' };
    }
    if (/\b(go\s+back|previous\s+page|last\s+page)\b|^\s*back\s*[.!?।]*\s*$|वापस\s*जाओ|पीछे\s*जाओ/i.test(raw)) {
      return { ...frame, action: 'back', entity: 'session', navDest: '__back__' };
    }
    if (/\b(open|show|go\s+to)\b.*\bsettings?\b|\bvoice\s+settings?\b|सेटिंग्स?\s*खोलो/i.test(raw)) {
      return { ...frame, action: 'settings', entity: 'settings' };
    }
    if (/\b(log\s*out|sign\s*out)\b|लॉग\s*आउट/i.test(raw)) {
      return { ...frame, action: 'logout', entity: 'session' };
    }

    if (hasDeleteWord) {
      if (hasPersonWord) return { ...frame, action: 'delete', entity: 'customer' };
      if (hasBookingWord) return { ...frame, action: 'delete', entity: 'booking' };
      if (/\b(products?|items?|medicines?|tools?|services?|stock|inventory)\b|प्रोडक्ट|दवा|सामान/i.test(raw)) return { ...frame, action: 'delete', entity: 'product' };
      return { ...frame, action: 'delete', entity: 'unknown' };
    }
    if (hasPriceEditWord) return { ...frame, action: 'update_price', entity: 'product' };
    if (hasExpenseWord) return { ...frame, action: 'unsupported_entity', entity: 'expense' };
    if (hasPurchaseWord) return { ...frame, action: 'unsupported_entity', entity: 'purchase' };
    if (hasBulkOrderWord && (hasMutationVerb || !hasNavVerb)) return { ...frame, action: 'unsupported_entity', entity: 'bulk_order' };
    if (hasSupplierWord && hasMutationVerb && !hasTaskWord) return { ...frame, action: 'unsupported_entity', entity: 'supplier' };

    if (/\b(expir(?:y|ing|ed)|expire\s+soon)\b|एक्सपायरी|एक्सपायर/i.test(raw)) {
      return { ...frame, action: 'expiring', entity: 'product' };
    }

    if (hasTaskWord) {
      if (/\b(complete|finish|done|close|mark)\b/i.test(raw)) return { ...frame, action: 'complete_task', entity: 'task' };
      if (/\b(add|create|new|set|remind|make)\b|जोड़ो|बनाओ|नया|याद\s*दिलाओ/i.test(raw)) return { ...frame, action: 'create', entity: 'task' };
      return { ...frame, action: 'list', entity: 'task' };
    }

    if (hasBookingWord) {
      if (/\b(cancel|delete|remove|reschedule)\b|रद्द|हटाओ/i.test(raw)) return { ...frame, action: 'delete', entity: 'booking' };
      if (/\b(add|create|new|schedule|make)\b|^\s*book\s+|बनाओ|जोड़ो|नई|करो/i.test(raw) && !/\b(show|list|view|open|my|all)\b/i.test(raw)) {
        return { ...frame, action: 'create', entity: 'booking' };
      }
      return { ...frame, action: 'list', entity: 'booking' };
    }

    if (hasPersonWord && !hasSaleWord && !hasPaymentWord) {
      if (/\b(add|create|register|save|new)\b|जोड़ो|जोड़\s*दो|ऐड|नया|नई/i.test(raw) && !/\b(show|list|view|open|all|find|search)\b/i.test(raw)) {
        return { ...frame, action: 'create', entity: 'customer' };
      }
      if (/\b(update|change|set|edit)\b|बदलो|अपडेट/i.test(raw) || (/\b(phone|number|mobile|address|notes?)\b/i.test(raw) && phone)) {
        return { ...frame, action: 'update', entity: 'customer' };
      }
      if (/\b(find|search|balance|due|dues|details?|info|information|account\s+of|who\s+is)\b|खोजो|बकाया|डिटेल|खाता/i.test(raw)) {
        return { ...frame, action: 'find', entity: 'customer' };
      }
      if (/\b(open|go\s+to|navigate)\b|खोलो/i.test(raw) && !/\b(all|list)\b/i.test(raw)) {
        return { ...frame, action: 'navigate', entity: 'customer', navDest: 'customers', navLabel: titleCase(terms.persons) };
      }
      return { ...frame, action: 'list', entity: 'customer' };
    }

    if (/\b(open|go\s+to|navigate\s+to|take\s+me\s+to|switch\s+to)\b|खोलो|जाओ/i.test(raw) && !/\b(add|create|update|set|change|record|sell|sold|bought|purchased)\b/i.test(raw)) {
      const nav = resolveNavDestination(raw, biz);
      if (nav) return { ...frame, action: 'navigate', entity: nav.dest, navDest: nav.dest, navLabel: nav.label };
    }

    const isSaleMutation = /\b(record|add|create|new|make)\s+(?:a\s+)?(?:sale|bill|invoice)|^\s*(?:sell|sold)\b|\b(bought|purchased)\b|बेचा|बेची|खरीदा|बिक्री\s*दर्ज/i.test(raw);
    if (!isSaleMutation && (/\b(how\s+much|what\s+(?:is|are|was)|show|give|check|kitni|kitna|batao|report|summary|today'?s?|aaj\s+ki)\b.*\b(sales?|revenue|bikri|earning|income|bills?|invoices?)\b|आज\s*की\s*(कुल\s*)?(बिक्री|सेल|कमाई)|कितनी\s*बिक्री/i.test(raw) || /^\s*(?:today'?s?\s+)?(?:sales?|revenue)\s*[.!?।]*\s*$/i.test(raw))) {
      if (/\b(month|monthly|profit|performance)\b/i.test(raw)) return { ...frame, action: 'monthly_summary', entity: 'report' };
      return { ...frame, action: 'sales_summary', entity: 'sale' };
    }

    if (/\b(month|monthly|performance|profit|reports?|analytics)\b|रिपोर्ट|महीने|मुनाफा/i.test(raw) && !hasMutationVerb) {
      return { ...frame, action: 'monthly_summary', entity: 'report' };
    }

    if (isSaleMutation) return { ...frame, action: 'record_sale', entity: 'sale' };
    if (hasPaymentWord && !hasNavVerb) return { ...frame, action: 'payment', entity: 'payment' };

    if (/\b(all|show|list|view|my)\b.*\b(products?|items?|inventory|catalog|medicines?|tools?|materials?|services?)\b|\b(products?|items?|medicines?|tools?)\s*(dikhao|batao|list)\b|सभी\s*(प्रोडक्ट|सामान|दवाइयाँ)|सारे\s*(प्रोडक्ट|सामान)/i.test(raw)) {
      return { ...frame, action: 'list', entity: 'product' };
    }
    if (/\blow\b|\brunning\s+low\b|khatam|kam\s+stock|कम\s*स्टॉक|खत्म\s*होने/i.test(raw)) {
      return { ...frame, action: 'low_stock', entity: 'product' };
    }

    const isAdditive = /\b(add|plus|restock|jod\s*do|jodo)\b|जोड़\s*दो|जोड़ो|ऐड/i.test(raw);
    if (!isAdditive && (/\b(update|set|change)\b.*\bstock\b|\bstock\s*(?:ko)?\s*\d+.*\b(karo|kardo|set)\b/i.test(raw) || /स्टॉक\s*(को)?\s*[०-९\d]+.*करो/.test(raw))) {
      return { ...frame, action: 'set_stock', entity: 'product' };
    }
    if (/\b(how\s+much|how\s+many|available|availability|stock\s+of|check\s+stock|kitna|kitni|kitne|bacha)\b|कितना.*(है|बचा)|उपलब्ध/i.test(raw)) {
      return { ...frame, action: 'check_stock', entity: 'product' };
    }
    if (isAdditive) {
      const hasInvCue = qty !== null || unit !== null || /\b(inventory|stock|catalog|products?|items?|medicines?|tools?|materials?)\b|स्टॉक|इन्वेंटरी/i.test(raw);
      if (hasInvCue) return { ...frame, action: 'add_stock', entity: 'product' };
      return { ...frame, action: 'unsupported', entity: null, isHighConfidence: false };
    }

    if (/\breorder\b|\brestock\s+queue\b/i.test(raw)) return { ...frame, action: 'navigate', entity: 'reorder', navDest: 'reorder', navLabel: biz.business_type === 'wholesale' ? 'Restock Queue' : 'Reorder List' };
    if (/\b(dairy|daily\s+supply|milk\s+supply)\b/i.test(raw)) return { ...frame, action: 'navigate', entity: 'dairy', navDest: 'dairy', navLabel: 'Daily Supply' };

    return { ...frame, action: 'unsupported', entity: null, isHighConfidence: false };
  }

  function isEscapeCommand(frame) {
    return frame.isHighConfidence && frame.action !== 'unsupported' && frame.action !== 'delete';
  }

  function executePendingAction(acct, bizId, pending) {
    const biz = acct.businesses.find((b) => b.id === bizId);
    const terms = getBizTerms(biz);
    const sym = (biz && biz.currency_symbol) || '₹';

    if (pending.type === 'create_customer') {
      const dup = acct.customers.find((x) => x.business_id === bizId && x.is_active && x.name.toLowerCase() === pending.name.toLowerCase());
      if (dup) return { ok: false, error: `${titleCase(terms.person)} "${dup.name}" already exists.` };
      const c = {
        id: nextId(), business_id: bizId, name: pending.name,
        phone: pending.phone || '', address: pending.address || '',
        balance_due: 0, daily_supply_item: '', daily_supply_qty: 0,
        notes: pending.notes || '', is_active: 1,
      };
      acct.customers.push(c);
      acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'create_customer', summary: `Added ${terms.person}: ${c.name}`, entity_type: 'customer', entity_id: c.id, source: 'voice', created_at: isoNow() });
      if (!saveStore()) return { ok: false, error: `Could not save ${terms.person} to local browser storage.` };
      return { ok: true, navigate: 'customers', reply: `Saved ${terms.person} ${c.name}${c.phone ? ` (${c.phone})` : ''} in ${biz.name}.` };
    }

    if (pending.type === 'update_customer') {
      const c = acct.customers.find((x) => x.business_id === bizId && x.id === pending.customer_id && x.is_active);
      if (!c) return { ok: false, error: `${titleCase(terms.person)} not found in ${biz.name}.` };
      if (pending.phone !== undefined) c.phone = pending.phone;
      if (pending.address !== undefined) c.address = pending.address;
      if (pending.notes !== undefined) c.notes = pending.notes;
      acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'update_customer', summary: `Updated ${terms.person}: ${c.name}`, entity_type: 'customer', entity_id: c.id, source: 'voice', created_at: isoNow() });
      if (!saveStore()) return { ok: false, error: `Could not save ${terms.person} update to local browser storage.` };
      const changed = [
        pending.phone !== undefined ? `phone: ${c.phone || 'cleared'}` : '',
        pending.address !== undefined ? `address: ${c.address || 'cleared'}` : '',
        pending.notes !== undefined ? 'notes updated' : '',
      ].filter(Boolean).join(', ');
      return { ok: true, navigate: 'customers', reply: `Updated ${terms.person} ${c.name} (${changed}).` };
    }

    if (pending.type === 'record_sale') {
      const p = pending.product_id ? acct.products.find((x) => x.business_id === bizId && x.id === pending.product_id && x.is_active) : null;
      const cust = pending.customer_id ? acct.customers.find((x) => x.business_id === bizId && x.id === pending.customer_id && x.is_active) : null;
      const qty = Number(pending.quantity || 1);
      const amt = Number(pending.amount || 0);
      if (p && !p.is_service && Number(p.stock_qty) < qty) {
        return { ok: false, error: `Insufficient stock for ${p.name}: only ${p.stock_qty} ${p.unit} available.` };
      }
      if (p && !p.is_service) p.stock_qty = Number((Number(p.stock_qty) - qty).toFixed(3));
      if (cust && pending.payment_method === 'credit') cust.balance_due = Number((Number(cust.balance_due || 0) + amt).toFixed(2));
      const tx = {
        id: nextId(), business_id: bizId,
        tx_type: biz && biz.business_type === 'services' ? 'service_invoice' : 'sale',
        amount: amt, paid_amount: pending.payment_method === 'credit' ? 0 : amt,
        customer_id: cust ? cust.id : null, customer_name: cust ? cust.name : '',
        product_id: p ? p.id : null, product_name: p ? p.name : (pending.product_name || ''),
        quantity: qty, unit: p ? p.unit : (pending.unit || 'unit'),
        payment_method: pending.payment_method || 'cash',
        status: pending.payment_method === 'credit' ? 'pending' : 'completed',
        category: 'Sale',
        description: pending.description || `Voice ${terms.sale}: ${qty} ${p ? p.unit : (pending.unit || 'unit')} ${p ? p.name : (pending.product_name || 'Item')}`,
        tx_date: isoDay(0), created_at: isoNow(), source: 'voice',
      };
      acct.transactions.unshift(tx);
      acct.activity.unshift({ id: nextId(), business_id: bizId, action: `create_${tx.tx_type}`, summary: `${tx.description} (${sym}${amt.toLocaleString('en-IN')})`, entity_type: tx.tx_type, entity_id: tx.id, source: 'voice', created_at: isoNow() });
      if (!saveStore()) return { ok: false, error: 'Could not save this sale to local browser storage.' };
      const stockNote = p && !p.is_service ? ` Remaining ${p.name} stock: ${p.stock_qty} ${p.unit}.` : '';
      return { ok: true, navigate: 'sales', reply: `Recorded ${terms.sale}: ${qty} ${tx.unit} ${tx.product_name || 'order'} for ${sym}${amt.toLocaleString('en-IN')} (${tx.payment_method}).${stockNote}` };
    }

    if (pending.type === 'customer_payment') {
      const cust = acct.customers.find((x) => x.business_id === bizId && x.id === pending.customer_id && x.is_active);
      if (!cust) return { ok: false, error: `${titleCase(terms.person)} not found in ${biz.name}.` };
      const amt = Number(pending.amount || 0);
      cust.balance_due = Math.max(0, Number((Number(cust.balance_due || 0) - amt).toFixed(2)));
      const tx = {
        id: nextId(), business_id: bizId, tx_type: 'payment', amount: amt, paid_amount: amt,
        customer_id: cust.id, customer_name: cust.name, payment_method: pending.payment_method || 'cash',
        status: 'completed', category: 'Payment',
        description: `Payment received from ${cust.name} (${pending.payment_method || 'cash'})`,
        tx_date: isoDay(0), created_at: isoNow(), source: 'voice',
      };
      acct.transactions.unshift(tx);
      acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'create_payment', summary: `Payment: ${sym}${amt.toLocaleString('en-IN')} from ${cust.name}`, entity_type: 'payment', entity_id: tx.id, source: 'voice', created_at: isoNow() });
      if (!saveStore()) return { ok: false, error: 'Could not save payment to local browser storage.' };
      return { ok: true, navigate: 'customers', reply: `Recorded ${sym}${amt.toLocaleString('en-IN')} payment from ${cust.name}. Balance due is now ${sym}${cust.balance_due.toLocaleString('en-IN')}.` };
    }

    if (pending.type === 'logout') return { ok: true, control_action: 'logout', reply: 'Signing you out.' };
    return { ok: false, error: 'Unknown pending confirmation action.' };
  }

  function parseBookingPair(raw) {
    const bodyPart = normalizeDevanagariDigits(raw)
      .replace(/^(?:please\s+)?(?:add|create|schedule|make|ek)\s+(?:a\s+)?(?:new\s+)?booking\s*(?:for|of|:|-)?\s*/i, '')
      .replace(/^(?:please\s+)?book\s+/i, '')
      .replace(/\b(booking|add\s+karo|karo|banao|ek|new|nayi|tomorrow|kal|today|aaj)\b/gi, ' ')
      .replace(/(?:नई|एक|बुकिंग|करो|बनाओ|जोड़ो|ऐड\s*करो|कल|आज)/g, ' ')
      .replace(/(?:₹|rs\.?|inr|rupees?|रुपये|रुपए)\s*\d+(?:\.\d+)?|\d+(?:\.\d+)?\s*(?:rs\.?|inr|rupees?|रुपये|रुपए)/gi, ' ')
      .replace(/\s+/g, ' ').trim();
    const parts = bodyPart.split(/\s+(?:for|ke liye)\s+|[,|-]/i).map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) return { client: titleCase(parts[0]), service: titleCase(parts.slice(1).join(' ')) };
    const words = bodyPart.split(/\s+/).filter(Boolean);
    if (words.length >= 3) return { client: titleCase(words[0]), service: titleCase(words.slice(1).join(' ')) };
    return null;
  }

  function commitBooking(acct, biz, client, service, amt, raw, markIdemp, respond, sym) {
    const bizId = biz.id;
    const booking = {
      id: nextId(), business_id: bizId, client_name: client, service_name: service,
      scheduled_date: /\btomorrow\b|\bkal\b|कल/i.test(raw) ? isoDay(1) : isoDay(0),
      scheduled_time: '10:00 AM', amount: amt, status: 'scheduled',
    };
    acct.bookings.unshift(booking);
    acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'create_booking', summary: `Booking: ${service} — ${client}`, entity_type: 'booking', entity_id: booking.id, source: 'voice', created_at: isoNow() });
    if (!saveStore()) return respond('Could not save booking to browser storage.', { ok: false });
    markIdemp();
    return respond(`Created booking for ${client}: ${service} on ${booking.scheduled_date}${amt > 0 ? ` (${sym}${amt.toLocaleString('en-IN')})` : ''}.`, { intent: 'create_booking', refresh_dashboard: true, navigate: 'bookings' });
  }

  function commitTask(acct, biz, title, raw, markIdemp, respond, allowedViews) {
    const bizId = biz.id;
    const task = { id: nextId(), business_id: bizId, title, status: 'pending', due_date: /\btomorrow\b|\bkal\b|कल/i.test(raw) ? isoDay(1) : isoDay(0), created_at: isoNow() };
    acct.tasks.unshift(task);
    acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'create_task', summary: `Task: ${task.title}`, entity_type: 'task', entity_id: task.id, source: 'voice', created_at: isoNow() });
    if (!saveStore()) return respond('Could not save task to browser storage.', { ok: false });
    markIdemp();
    return respond(`Created pending task: "${task.title}" (due ${task.due_date}).`, { intent: 'create_task', refresh_dashboard: true, navigate: allowedViews.has('bookings') ? 'bookings' : null });
  }

  function commitAddStock(acct, biz, terms, qty, unit, targetName, existing, markIdemp, respond, sym, explicitAmt = null) {
    const bizId = biz.id;
    if (existing) {
      existing.stock_qty = Number((Number(existing.stock_qty) + qty).toFixed(3));
      if (explicitAmt && explicitAmt > 0 && !existing.unit_price) existing.unit_price = explicitAmt;
      acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'inventory_add', summary: `Added ${qty} ${existing.unit} to ${existing.name}`, entity_type: 'product', entity_id: existing.id, source: 'voice', created_at: isoNow() });
      if (!saveStore()) return respond('Could not save inventory update to browser storage.', { ok: false });
      markIdemp();
      return respond(`Added ${qty} ${existing.unit} to ${existing.name}. New stock: ${existing.stock_qty} ${existing.unit}.`, { intent: 'add_stock', refresh_dashboard: true, navigate: 'inventory' });
    }
    const created = {
      id: nextId(), business_id: bizId, sku: '',
      category: biz.business_type === 'dairy' ? 'Dairy' : biz.business_type === 'pharmacy' ? 'Medicine' : biz.business_type === 'hardware' ? 'Tools' : biz.business_type === 'wholesale' ? 'Bulk' : 'General',
      unit: unit || 'unit', unit_price: explicitAmt && explicitAmt > 0 ? explicitAmt : 0, cost_price: 0,
      stock_qty: qty, reorder_level: Math.max(5, Math.round(qty * 0.2)),
      is_service: 0, is_active: 1, name: targetName, batch_number: '', expiry_date: '',
    };
    acct.products.push(created);
    acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'create_product', summary: `Added ${terms.catalog}: ${created.name} (${created.stock_qty} ${created.unit})`, entity_type: 'product', entity_id: created.id, source: 'voice', created_at: isoNow() });
    if (!saveStore()) return respond('Could not save new item to browser storage.', { ok: false });
    markIdemp();
    return respond(
      `Added ${created.name} (${created.stock_qty} ${created.unit}) to ${biz.name} ${terms.inventoryLabel}.${created.unit_price > 0 ? ` Price: ${sym}${created.unit_price}/${created.unit}.` : ` Price is ${sym}0 — update it in ${titleCase(terms.inventoryLabel)} when ready.`}`,
      { intent: 'add_product', refresh_dashboard: true, navigate: 'inventory' }
    );
  }

  function executeVoiceCommand(acct, bizId, body = {}) {
    const raw = String(body.text || '').trim();
    const biz = acct.businesses.find((b) => b.id === bizId);
    const terms = getBizTerms(biz);
    const features = getBizFeatures(biz);
    const allowedViews = getAllowedViews(biz);
    const isDemo = acct.profileKind === 'demo';
    const sym = (biz && biz.currency_symbol) || '₹';
    const idemp = body.idempotency_key ? String(body.idempotency_key) : '';
    const lang = detectLang(raw);
    const isHi = lang === 'hi';

    acct.voiceMessages[bizId] = acct.voiceMessages[bizId] || [];
    acct.voiceIdemp[bizId] = Array.isArray(acct.voiceIdemp[bizId]) ? acct.voiceIdemp[bizId] : [];

    const pushLog = (role, msg, extra = {}) => {
      acct.voiceMessages[bizId].push({ id: nextId(), role, text: msg, payload: extra, created_at: isoNow() });
    };
    const respond = (reply, opts = {}) => {
      const safeNav = opts.navigate && (opts.navigate === '__back__' || allowedViews.has(opts.navigate)) ? opts.navigate : null;
      const res = {
        session_id: bizId,
        reply,
        intent: opts.intent || 'local_assistant',
        status: opts.ok === false ? 'error' : 'ok',
        detected_language: opts.detected_language || lang,
        reply_lang: (opts.detected_language || lang) === 'hi' ? 'hi-IN' : 'en-IN',
        refresh_dashboard: Boolean(opts.refresh_dashboard),
        navigate: safeNav,
        control_action: opts.control_action || null,
        requires_confirmation: Boolean(opts.requires_confirmation),
        confirmation_action: opts.confirmation_action || null,
        data: opts.data || {},
      };
      pushLog('assistant', reply, res);
      saveStore();
      return res;
    };

    if (!body.confirmed && !body.cancelled) pushLog('user', raw);

    if (idemp && acct.voiceIdemp[bizId].includes(idemp)) {
      return respond('That command was already processed (no duplicate record created).', { intent: 'duplicate' });
    }
    const markIdemp = () => {
      if (!idemp) return;
      acct.voiceIdemp[bizId].push(idemp);
      if (acct.voiceIdemp[bizId].length > 50) acct.voiceIdemp[bizId].shift();
    };

    // P0 — Pending confirmation / cancellation
    const pendingAction = acct.pendingActions[bizId] || null;
    if (body.cancelled || (pendingAction && isCancelPhrase(raw))) {
      delete acct.pendingActions[bizId];
      delete acct.pendingClarification[bizId];
      if (!pendingAction && body.cancelled) return respond('No pending action to cancel.', { intent: 'cancelled' });
      markIdemp();
      return respond(
        isHi ? 'ठीक है, रद्द कर दिया गया। कोई रिकॉर्ड नहीं बदला गया।' : 'Cancelled. No record was created or changed.',
        { intent: 'cancelled' }
      );
    }
    if (body.confirmed || (pendingAction && isConfirmPhrase(raw))) {
      if (!pendingAction) return respond('There is no pending action to confirm right now.', { intent: 'no_pending', ok: false });
      delete acct.pendingActions[bizId];
      const exec = executePendingAction(acct, bizId, pendingAction);
      if (!exec.ok) return respond(exec.error, { intent: 'action_failed', ok: false });
      markIdemp();
      return respond(exec.reply, {
        intent: `${pendingAction.type}_confirmed`,
        refresh_dashboard: pendingAction.type !== 'logout',
        navigate: exec.navigate || null,
        control_action: exec.control_action || null,
      });
    }
    if (pendingAction && !body.confirmed && !body.cancelled) {
      delete acct.pendingActions[bizId];
    }

    const frame = parseIntent(raw, biz);

    // P1 — Pending clarification WITH new-command escape hatch
    const clar = acct.pendingClarification[bizId] || null;
    if (clar) {
      if (isCancelPhrase(raw)) {
        delete acct.pendingClarification[bizId];
        return respond('Cancelled. No record was created.', { intent: 'cancelled' });
      }
      if (isEscapeCommand(frame)) {
        delete acct.pendingClarification[bizId];
      } else {
        if (clar.type === 'customer_name') {
          const name = extractPersonName(raw) || raw.replace(/[.,!?।]/g, '').trim();
          if (!name || name.length < 2) return respond(`Please tell me the ${terms.person}'s name.`, { intent: 'clarify_customer_name' });
          const dup = acct.customers.find((c) => c.business_id === bizId && c.is_active && c.name.toLowerCase() === name.toLowerCase());
          if (dup) {
            delete acct.pendingClarification[bizId];
            return respond(`${titleCase(terms.person)} "${dup.name}" already exists in ${biz.name}.`, { intent: 'duplicate_customer', ok: false, navigate: 'customers' });
          }
          acct.pendingClarification[bizId] = { type: 'customer_phone', name: titleCase(name) };
          saveStore();
          return respond(`What is ${titleCase(name)}'s 10-digit phone number? (Or say "skip".)`, { intent: 'clarify_customer_phone' });
        }
        if (clar.type === 'customer_phone') {
          const skipped = /^(skip|none|no phone|na|n\/a|later|छोड़ो|नहीं)$/i.test(raw.trim().replace(/[.,!?।]/g, ''));
          const phone = skipped ? '' : extractPhoneNumber(raw);
          if (!skipped && !phone) {
            return respond(`Please provide a valid 10-digit phone number for ${clar.name}, or say "skip".`, { intent: 'clarify_customer_phone' });
          }
          delete acct.pendingClarification[bizId];
          acct.pendingActions[bizId] = { type: 'create_customer', name: clar.name, phone };
          return respond(
            `Would you like to save ${clar.name}${phone ? ` (${phone})` : ''} as a ${terms.person} in ${biz.name}?`,
            { intent: 'confirm_customer', requires_confirmation: true, confirmation_action: { label: `Save ${titleCase(terms.person)}` } }
          );
        }
        if (clar.type === 'add_stock_qty') {
          const pQty = extractQtyAndUnit(raw);
          if (pQty.qty && pQty.qty > 0) {
            delete acct.pendingClarification[bizId];
            return commitAddStock(acct, biz, terms, pQty.qty, pQty.unit || clar.unit || 'unit', clar.product_name, null, markIdemp, respond, sym);
          }
          return respond(`Please provide a valid quantity for ${clar.product_name} (for example: "10 litres").`, { intent: 'clarify_add_qty' });
        }
        if (clar.type === 'sale_amount') {
          const amt = extractExplicitAmount(raw) || extractQtyAndUnit(raw).qty;
          if (amt && amt > 0) {
            delete acct.pendingClarification[bizId];
            const pending = {
              type: 'record_sale', product_id: clar.product_id || null, product_name: clar.product_name,
              quantity: clar.quantity || 1, unit: clar.unit || 'unit', amount: amt,
              payment_method: clar.payment_method || detectPaymentMethod(raw),
              description: `Sale: ${clar.quantity || 1} ${clar.unit || 'unit'} ${clar.product_name}`,
            };
            acct.pendingActions[bizId] = pending;
            return respond(
              `Please confirm ${terms.sale}: ${pending.quantity} ${pending.unit} ${pending.product_name} for ${sym}${pending.amount.toLocaleString('en-IN')} (${pending.payment_method}).`,
              { intent: 'confirm_sale', requires_confirmation: true, confirmation_action: { label: `Record ${sym}${pending.amount} ${titleCase(terms.sale)}` } }
            );
          }
          return respond(`Please tell me the total amount for ${clar.product_name} (for example: "120 rupees").`, { intent: 'clarify_sale_amount' });
        }
        if (clar.type === 'booking_details') {
          const parsed = parseBookingPair(raw);
          if (parsed) {
            delete acct.pendingClarification[bizId];
            return commitBooking(acct, biz, parsed.client, parsed.service, extractExplicitAmount(raw) || 0, raw, markIdemp, respond, sym);
          }
          return respond('Please share both client name and service (for example: "Rahul, AC repair" or "Rahul AC repair").', { intent: 'clarify_booking' });
        }
        if (clar.type === 'task_title') {
          delete acct.pendingClarification[bizId];
          return commitTask(acct, biz, raw.trim(), raw, markIdemp, respond, allowedViews);
        }
        delete acct.pendingClarification[bizId];
      }
    }

    // P2 — System & Language Controls
    if (frame.action === 'set_lang') {
      const label = frame.targetLang === 'hi' ? 'हिन्दी (Hindi)' : frame.targetLang === 'hinglish' ? 'Hinglish' : 'English';
      return respond(
        frame.targetLang === 'hi' ? 'भाषा हिन्दी में बदल दी गई है।' : `Voice language switched to ${label}.`,
        { intent: 'set_language', control_action: `set_lang:${frame.targetLang}`, detected_language: frame.targetLang === 'hi' ? 'hi' : frame.targetLang === 'hinglish' ? 'hinglish' : 'en' }
      );
    }
    if (frame.action === 'back') return respond('Going back to the previous screen.', { intent: 'go_back', navigate: '__back__' });
    if (frame.action === 'settings') return respond('Opening voice and backup settings.', { intent: 'open_settings', control_action: 'open_settings' });
    if (frame.action === 'logout') {
      acct.pendingActions[bizId] = { type: 'logout' };
      return respond('Are you sure you want to sign out?', { intent: 'confirm_logout', requires_confirmation: true, confirmation_action: { label: 'Sign Out' } });
    }

    // P3 — Pure Navigation
    if (frame.action === 'navigate') {
      if (frame.navDest === 'inventory' && !features.inventory) {
        return respond(`Inventory is disabled for ${biz.name} (${getBizModule(biz).label}). Use Bookings & Tasks, Invoices & Payments, or Clients instead.`, { intent: 'module_disabled', ok: false });
      }
      if (!allowedViews.has(frame.navDest)) {
        return respond(`${frame.navLabel || titleCase(frame.navDest)} is not enabled for ${biz.name} (${getBizModule(biz).label}).`, { intent: 'module_disabled', ok: false });
      }
      return respond(`Opening ${frame.navLabel || titleCase(frame.navDest)} for ${biz.name}.`, { intent: `open_${frame.navDest}`, navigate: frame.navDest });
    }

    // P4 — Unsupported explicit mutations
    if (frame.action === 'delete') {
      return respond(`Deleting or archiving ${frame.entity === 'unknown' ? 'records' : frame.entity} by voice is not supported in this local preview yet. Please use the UI button if available.`, { intent: 'unsupported_delete', ok: false });
    }
    if (frame.action === 'update_price') {
      return respond(`Changing prices by voice is not supported in this local preview yet. You can update prices in ${titleCase(terms.inventoryLabel)}.`, { intent: 'unsupported_price_edit', ok: false });
    }
    if (frame.action === 'unsupported_entity') {
      if (frame.entity === 'bulk_order') {
        return respond(`Dedicated wholesale bulk-order management is not implemented yet in this preview (planned for Phase B). You can record a sale or view Bulk Orders & Ledger for now.`, { intent: 'unsupported_bulk_order', ok: false });
      }
      return respond(`Recording ${frame.entity} by voice is not supported in this local preview yet. Please use Quick Entry in the UI for expenses or purchases.`, { intent: `unsupported_${frame.entity}`, ok: false });
    }

    // P4a — Customer / Dealer / Patient / Contractor / Client CRUD
    if (frame.entity === 'customer') {
      if (frame.action === 'create') {
        const name = extractPersonName(raw);
        if (!name || name.length < 2) {
          acct.pendingClarification[bizId] = { type: 'customer_name' };
          saveStore();
          return respond(isHi ? `ज़रूर! कृपया ${terms.person} का नाम बताएं।` : `Sure! What is the ${terms.person}'s name?`, { intent: 'clarify_customer_name' });
        }
        const dup = acct.customers.find((c) => c.business_id === bizId && c.is_active && c.name.toLowerCase() === name.toLowerCase());
        if (dup) return respond(`${titleCase(terms.person)} "${dup.name}" already exists in ${biz.name}.`, { intent: 'duplicate_customer', ok: false, navigate: 'customers' });
        if (frame.phone) {
          acct.pendingActions[bizId] = { type: 'create_customer', name, phone: frame.phone };
          return respond(
            `Would you like to save ${name} (${frame.phone}) as a ${terms.person} in ${biz.name}?`,
            { intent: 'confirm_customer', requires_confirmation: true, confirmation_action: { label: `Save ${titleCase(terms.person)}` } }
          );
        }
        acct.pendingClarification[bizId] = { type: 'customer_phone', name };
        saveStore();
        return respond(`What is ${name}'s 10-digit phone number? (Or say "skip".)`, { intent: 'clarify_customer_phone' });
      }
      if (frame.action === 'list') {
        const list = acct.customers.filter((c) => c.business_id === bizId && c.is_active);
        if (!list.length) return respond(`${biz.name}: no ${terms.persons} added yet. Say "Add a ${terms.person}" to add one.`, { intent: 'list_customers', navigate: 'customers' });
        const summary = list.slice(0, 6).map((c) => `${c.name}${c.balance_due > 0 ? ` (${sym}${c.balance_due})` : ''}`).join(', ');
        return respond(`${list.length} ${terms.person}(s) in ${biz.name}: ${summary}${list.length > 6 ? '…' : ''}.`, { intent: 'list_customers', navigate: 'customers' });
      }
      if (frame.action === 'find') {
        const hits = findCustomers(acct, bizId, raw);
        if (!hits.length) {
          const name = extractPersonName(raw);
          return respond(name ? `No ${terms.person} named "${name}" found in ${biz.name}.` : `Which ${terms.person} would you like to find?`, { intent: 'find_customer', ok: !name, navigate: 'customers' });
        }
        if (hits.length > 1) return respond(`Multiple ${terms.persons} matched: ${hits.map((c) => c.name).join(', ')}. Please say the full name.`, { intent: 'disambiguate_customer' });
        const c = hits[0];
        return respond(`${c.name} (${terms.person}): phone ${c.phone || 'not saved'}, balance due ${sym}${Number(c.balance_due || 0).toLocaleString('en-IN')}${c.address ? `, address ${c.address}` : ''}${c.notes ? `, notes: ${c.notes}` : ''}.`, { intent: 'find_customer', navigate: 'customers' });
      }
      if (frame.action === 'update') {
        const hits = findCustomers(acct, bizId, raw);
        if (!hits.length) return respond(`Please specify which existing ${terms.person} to update.`, { intent: 'clarify_customer_update', ok: false });
        if (hits.length > 1) return respond(`Multiple ${terms.persons} matched: ${hits.map((c) => c.name).join(', ')}. Please say the full name.`, { intent: 'disambiguate_customer' });
        const c = hits[0];
        const pending = { type: 'update_customer', customer_id: c.id };
        const preview = [];
        if (frame.phone) { pending.phone = frame.phone; preview.push(`phone to ${frame.phone}`); }
        const addrMatch = raw.match(/\baddress\s+(?:to|is|:)\s+(.+)$/i);
        if (addrMatch && addrMatch[1].trim()) { pending.address = addrMatch[1].trim(); preview.push(`address to "${pending.address}"`); }
        const noteMatch = raw.match(/\bnotes?\s+(?:to|is|:)\s+(.+)$/i);
        if (noteMatch && noteMatch[1].trim()) { pending.notes = noteMatch[1].trim(); preview.push(`notes to "${pending.notes}"`); }
        if (!preview.length) return respond(`What would you like to update for ${c.name} (phone number, address, or notes)?`, { intent: 'clarify_customer_update' });
        acct.pendingActions[bizId] = pending;
        return respond(`Please confirm updating ${c.name}: set ${preview.join(' and ')}.`, { intent: 'confirm_customer_update', requires_confirmation: true, confirmation_action: { label: `Update ${c.name}` } });
      }
    }

    // P4b — Tasks
    if (frame.entity === 'task') {
      if (frame.action === 'complete_task') {
        const pendingTasks = acct.tasks.filter((t) => t.business_id === bizId && t.status === 'pending');
        if (!pendingTasks.length) return respond('There are no pending tasks right now.', { intent: 'list_tasks', navigate: allowedViews.has('bookings') ? 'bookings' : null });
        const idxMatch = frame.low.match(/\b(\d+)\b/);
        let target = idxMatch ? pendingTasks[Number(idxMatch[1]) - 1] : null;
        if (!target) target = pendingTasks.find((t) => frame.low.includes(t.title.toLowerCase())) || (pendingTasks.length === 1 ? pendingTasks[0] : null);
        if (!target) return respond('Please specify which task to complete (for example: "Complete task 1").', { intent: 'clarify_task' });
        target.status = 'done';
        acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'complete_task', summary: `Completed task: ${target.title}`, entity_type: 'task', entity_id: target.id, source: 'voice', created_at: isoNow() });
        if (!saveStore()) return respond('Could not update task in browser storage.', { ok: false });
        markIdemp();
        return respond(`Marked task done: "${target.title}".`, { intent: 'complete_task', refresh_dashboard: true, navigate: allowedViews.has('bookings') ? 'bookings' : null });
      }
      if (frame.action === 'create') {
        const title = raw
          .replace(/^(?:please\s+)?(?:add|create|set|remind me to|make)\s+(?:a\s+)?(?:new\s+)?(?:task|to-?do|reminder)?\s*(?:to|for|:|-)?\s*/i, '')
          .replace(/\b(ek|naya|new|task|add\s+karo|karo|banao|jodo)\b/gi, ' ')
          .replace(/(?:टास्क|जोड़ो|बनाओ|ऐड\s*करो|नया|एक|मुझे|याद\s*दिलाओ)/g, ' ')
          .replace(/^[:\-\s]+|[:\-\s]+$/g, '').replace(/\s+/g, ' ').trim();
        if (!title) {
          acct.pendingClarification[bizId] = { type: 'task_title' };
          saveStore();
          return respond('What should I add as the task?', { intent: 'clarify_task' });
        }
        return commitTask(acct, biz, title, raw, markIdemp, respond, allowedViews);
      }
      const pendingTasks = acct.tasks.filter((t) => t.business_id === bizId && t.status === 'pending');
      if (!pendingTasks.length) return respond(isHi ? `${biz.name}: अभी कोई पेंडिंग टास्क नहीं है।` : `${biz.name}: no tasks yet.`, { intent: 'list_tasks', navigate: allowedViews.has('bookings') ? 'bookings' : null });
      const summary = pendingTasks.slice(0, 6).map((t, i) => `${i + 1}. ${t.title}`).join('; ');
      return respond(`${pendingTasks.length} pending task(s): ${summary}.`, { intent: 'list_tasks', navigate: allowedViews.has('bookings') ? 'bookings' : null });
    }

    // P4c — Bookings
    if (frame.entity === 'booking') {
      if (!features.service_bookings) {
        return respond(`Bookings are only enabled for Service Studio businesses (not ${getBizModule(biz).label}).`, { intent: 'module_disabled', ok: false });
      }
      if (frame.action === 'create') {
        const parsed = parseBookingPair(raw);
        if (!parsed) {
          acct.pendingClarification[bizId] = { type: 'booking_details' };
          saveStore();
          return respond(
            isHi ? 'बुकिंग के लिए कृपया ग्राहक का नाम और सर्विस बताएं (जैसे: "Rahul, AC repair")।' : 'To create a booking, please tell me the client name and service (for example: "Rahul, AC repair").',
            { intent: 'clarify_booking' }
          );
        }
        return commitBooking(acct, biz, parsed.client, parsed.service, frame.amount || 0, raw, markIdemp, respond, sym);
      }
      const list = acct.bookings.filter((b) => b.business_id === bizId);
      if (!list.length) return respond(isHi ? `${biz.name}: अभी कोई बुकिंग नहीं है।` : `${biz.name}: no bookings yet.`, { intent: 'list_bookings', navigate: 'bookings' });
      const summary = list.slice(0, 5).map((b) => `${b.client_name} (${b.service_name}, ${b.scheduled_date})`).join('; ');
      return respond(`${list.length} booking(s) for ${biz.name}: ${summary}.`, { intent: 'list_bookings', navigate: 'bookings' });
    }

    // P4d — Sales
    if (frame.action === 'sales_summary') {
      const dash = computeDashboard(acct, bizId);
      if (dash.kpis.total_revenue === 0 && dash.kpis.today_orders === 0) {
        return respond(isHi ? `${biz.name}: अभी कोई बिक्री दर्ज नहीं है (${sym}0)।` : `${biz.name}: no revenue recorded yet (${sym}0 across 0 orders).`, { intent: 'today_revenue' });
      }
      const tag = isDemo ? ' (Demo sample data)' : '';
      return respond(
        isHi
          ? `${biz.name}${isDemo ? ' (डेमो डेटा)' : ''}: आज की बिक्री ${sym}${dash.kpis.today_sales.toLocaleString('en-IN')} (${dash.kpis.today_orders} ऑर्डर) है।`
          : `${biz.name}${tag}: today's sales are ${sym}${dash.kpis.today_sales.toLocaleString('en-IN')} across ${dash.kpis.today_orders} orders (total revenue: ${sym}${dash.kpis.total_revenue.toLocaleString('en-IN')}).`,
        { intent: 'today_revenue' }
      );
    }
    if (frame.action === 'monthly_summary') {
      const dash = computeDashboard(acct, bizId);
      return respond(
        dash.kpis.month_revenue === 0
          ? `${biz.name}: no revenue recorded yet this month (${sym}0).`
          : `${biz.name}${isDemo ? ' (Demo sample data)' : ''} monthly revenue is ${sym}${dash.kpis.month_revenue.toLocaleString('en-IN')} (est. profit: ${sym}${dash.kpis.month_profit_est.toLocaleString('en-IN')}).`,
        { intent: 'month_performance', navigate: 'reports' }
      );
    }
    if (frame.action === 'record_sale') {
      const { exact, matches } = findProducts(acct, biz, raw);
      if (matches.length > 1) return respond(`Multiple items matched: ${matches.map((p) => p.name).join(', ')}. Please specify the exact name.`, { intent: 'disambiguate_product' });
      const prod = exact;
      const cand = prod ? prod.name : titleCase(cleanProductCandidate(raw));
      if (!prod && !frame.amount) {
        if (!cand) return respond(`Which ${terms.catalog}, quantity, and amount should I record for this ${terms.sale}?`, { intent: 'clarify_sale' });
        return respond(`"${cand}" is not in ${biz.name}. Add it first, or give the ${terms.sale} amount (for example: "Record a sale of 2 ${cand} for 120 rupees").`, { intent: 'missing_product', ok: false });
      }
      const qtyMatchesBareAmount = frame.unit === null && frame.amount !== null && frame.qty === frame.amount;
      const saleQty = frame.qty && frame.qty > 0 && !qtyMatchesBareAmount ? frame.qty : 1;
      if (prod && !prod.is_service && Number(prod.stock_qty) < saleQty) {
        return respond(`Not enough stock for ${prod.name}: only ${prod.stock_qty} ${prod.unit} available, cannot sell ${saleQty}.`, { intent: 'insufficient_stock', ok: false });
      }
      const saleAmt = frame.amount !== null ? frame.amount : (prod && Number(prod.unit_price) > 0 ? Number((prod.unit_price * saleQty).toFixed(2)) : null);
      if (saleAmt === null || saleAmt <= 0) {
        acct.pendingClarification[bizId] = {
          type: 'sale_amount', product_id: prod ? prod.id : null, product_name: prod ? prod.name : (cand || 'Item'),
          quantity: saleQty, unit: prod ? prod.unit : (frame.unit || 'unit'), payment_method: frame.paymentMethod,
        };
        saveStore();
        return respond(`${prod ? prod.name : cand} has no selling price set yet. What is the total ${terms.sale} amount?`, { intent: 'clarify_sale_amount' });
      }
      const custHits = findCustomers(acct, bizId, raw);
      const cust = custHits.length === 1 ? custHits[0] : null;
      const pending = {
        type: 'record_sale', product_id: prod ? prod.id : null, product_name: prod ? prod.name : (cand || 'Order'),
        customer_id: cust ? cust.id : null,
        quantity: saleQty, unit: prod ? prod.unit : (frame.unit || 'unit'),
        amount: saleAmt, payment_method: frame.paymentMethod,
        description: `Sale: ${saleQty} ${prod ? prod.unit : (frame.unit || 'unit')} ${prod ? prod.name : (cand || 'Order')}${cust ? ` — ${cust.name}` : ''}`,
      };
      acct.pendingActions[bizId] = pending;
      return respond(
        `Please confirm ${terms.sale}: ${pending.quantity} ${pending.unit} ${pending.product_name} for ${sym}${pending.amount.toLocaleString('en-IN')} (${pending.payment_method})${cust ? ` — ${cust.name}` : ''}. Say "Confirm" or tap Confirm below.`,
        { intent: 'confirm_sale', requires_confirmation: true, confirmation_action: { label: `Record ${sym}${pending.amount} ${titleCase(terms.sale)}` } }
      );
    }

    // P4e — Payments
    if (frame.action === 'payment') {
      const custHits = findCustomers(acct, bizId, raw);
      if (!custHits.length) return respond(`No matching ${terms.person} found in ${biz.name}. Add the ${terms.person} first or specify their exact name.`, { intent: 'missing_customer', ok: false });
      if (custHits.length > 1) return respond(`Multiple ${terms.persons} matched: ${custHits.map((c) => c.name).join(', ')}. Please say the full name.`, { intent: 'disambiguate_customer' });
      const cust = custHits[0];
      if (frame.amount === null || frame.amount <= 0) {
        return respond(`Please tell me the exact monetary amount ${cust.name} paid (for example: "${cust.name} paid 500 rupees").`, { intent: 'clarify_payment' });
      }
      acct.pendingActions[bizId] = { type: 'customer_payment', customer_id: cust.id, amount: frame.amount, payment_method: frame.paymentMethod };
      return respond(
        `Please confirm payment: ${sym}${frame.amount.toLocaleString('en-IN')} received from ${cust.name} (${frame.paymentMethod}).`,
        { intent: 'confirm_payment', requires_confirmation: true, confirmation_action: { label: `Record ${sym}${frame.amount} Payment` } }
      );
    }

    // P4f — Inventory / Catalog
    if (frame.entity === 'product') {
      if (!features.inventory) {
        return respond(`Inventory management is disabled for ${biz.name} (${getBizModule(biz).label}). Use Bookings & Tasks, Clients, or Invoices instead.`, { intent: 'module_disabled', ok: false });
      }
      if (frame.action === 'expiring') {
        if (!features.batch_expiry) return respond('Batch expiry tracking is enabled for Pharmacy & Medical businesses.', { intent: 'module_disabled', ok: false });
        const dash = computeDashboard(acct, bizId);
        if (!dash.expiring_soon.length) return respond(`No medicines expiring within 90 days in ${biz.name}.`, { intent: 'expiring_soon', navigate: 'inventory' });
        return respond(`${dash.expiring_soon.length} medicine(s) expiring soon: ${dash.expiring_soon.map((p) => `${p.name} (${p.expiry_date})`).join(', ')}.`, { intent: 'expiring_soon', navigate: 'inventory' });
      }
      if (frame.action === 'list') {
        const prods = acct.products.filter((p) => p.business_id === bizId && p.is_active);
        if (!prods.length) return respond(`${biz.name}: no ${terms.catalogs} added yet.`, { intent: 'list_products', navigate: 'inventory' });
        const list = prods.slice(0, 8).map((p) => (p.is_service ? `${p.name} (${sym}${p.unit_price})` : `${p.name} (${p.stock_qty} ${p.unit})`)).join(', ');
        return respond(`${prods.length} ${terms.catalog}(s) in ${biz.name}: ${list}${prods.length > 8 ? '…' : ''}.`, { intent: 'list_products', navigate: 'inventory' });
      }
      if (frame.action === 'low_stock') {
        const dash = computeDashboard(acct, bizId);
        const names = dash.low_stock_items.map((p) => `${p.name} (${p.stock_qty} ${p.unit})`).slice(0, 6).join(', ');
        return respond(dash.low_stock_items.length ? `${dash.low_stock_items.length} low-stock ${terms.catalog}(s) in ${biz.name}: ${names}.` : `No low-stock ${terms.catalogs} in ${biz.name}.`, { intent: 'low_stock', navigate: 'inventory' });
      }
      if (frame.action === 'check_stock') {
        const { exact, matches } = findProducts(acct, biz, raw);
        if (matches.length > 1) return respond(`Multiple ${terms.catalogs} matched: ${matches.map((p) => p.name).join(', ')}. Which one do you mean?`, { intent: 'disambiguate_product' });
        if (exact) return respond(`${exact.name} available stock in ${biz.name}: ${exact.stock_qty} ${exact.unit}${exact.unit_price > 0 ? ` (price: ${sym}${exact.unit_price}/${exact.unit})` : ''}.`, { intent: 'check_stock', navigate: 'inventory' });
        const cand = cleanProductCandidate(raw);
        return respond(cand ? `"${titleCase(cand)}" is not in ${biz.name}'s ${terms.inventoryLabel} yet.` : `Which ${terms.catalog} would you like to check?`, { intent: 'check_stock' });
      }
      if (frame.action === 'set_stock') {
        const { exact, matches } = findProducts(acct, biz, raw);
        if (matches.length > 1) return respond(`Multiple ${terms.catalogs} matched: ${matches.map((p) => p.name).join(', ')}. Which one should I update?`, { intent: 'disambiguate_product' });
        if (!exact) {
          const cand = cleanProductCandidate(raw);
          return respond(cand ? `I couldn't find "${titleCase(cand)}" in ${biz.name}.` : `Which ${terms.catalog} stock should I update?`, { intent: 'clarify_stock', ok: false });
        }
        if (frame.qty === null || frame.qty < 0) return respond(`What quantity should I set for ${exact.name}?`, { intent: 'clarify_stock' });
        const oldQty = exact.stock_qty;
        exact.stock_qty = frame.qty;
        acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'inventory_set', summary: `Updated ${exact.name} stock: ${oldQty} → ${exact.stock_qty} ${exact.unit}`, entity_type: 'product', entity_id: exact.id, source: 'voice', created_at: isoNow() });
        if (!saveStore()) return respond('Could not save stock update to browser storage.', { ok: false });
        markIdemp();
        return respond(`Updated ${exact.name} stock from ${oldQty} to ${exact.stock_qty} ${exact.unit}.`, { intent: 'set_stock', refresh_dashboard: true, navigate: 'inventory' });
      }
      if (frame.action === 'add_stock') {
        const { exact, matches } = findProducts(acct, biz, raw);
        if (matches.length > 1) return respond(`Multiple ${terms.catalogs} matched: ${matches.map((p) => p.name).join(', ')}. Which one should I add stock to?`, { intent: 'disambiguate_product' });
        const candRaw = cleanProductCandidate(raw);
        const aliases = BUSINESS_ALIASES[biz.business_type] || {};
        const targetName = exact ? exact.name : titleCase(aliases[candRaw.toLowerCase()] || candRaw);
        if (!targetName) return respond(`Please tell me the ${terms.catalog} name and quantity (for example: "Add 10 ${biz.business_type === 'wholesale' ? 'cartons of oil' : 'litres of milk'} to inventory").`, { intent: 'clarify_add_product' });
        if (frame.qty === null || frame.qty <= 0) {
          acct.pendingClarification[bizId] = { type: 'add_stock_qty', product_name: targetName, unit: frame.unit || 'unit' };
          saveStore();
          return respond(`How many units of ${targetName} should I add to ${terms.inventoryLabel}?`, { intent: 'clarify_add_qty' });
        }
        return commitAddStock(acct, biz, terms, frame.qty, frame.unit || 'unit', targetName, exact, markIdemp, respond, sym, frame.amount);
      }
    }

    // P5 — Honest business-aware fallback
    const examples = features.inventory
      ? `"Add a ${terms.person}", "Show all ${terms.persons}", "Add 10 units of item", "Show all ${terms.catalogs}", "Today's sales", "Open reports"`
      : `"Add a ${terms.person}", "Show all ${terms.persons}", "Add a booking for Rahul, AC repair", "Create a task to call supplier", "Show pending tasks", "Today's sales"`;
    return respond(
      isHi
        ? `यह कमांड अभी इस लोकल प्रीव्यू में समर्थित नहीं है (यहाँ लाइव Gemini या Voqalize बैकएंड जुड़ा नहीं है)। आप आज़मा सकते हैं: ${examples}।`
        : `I can't execute that in this local preview yet (no live AI backend connected). Try: ${examples}.`,
      { intent: 'unsupported', ok: false }
    );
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
          if (!getBizFeatures(biz).inventory) return { items: [] };
          return { items: clone(acct.products.filter((p) => p.business_id === bizId && p.is_active)) };
        }
        if (sub === 'products' && method === 'POST') {
          if (!getBizFeatures(biz).inventory) {
            const err = new Error('Inventory management is disabled for this business.');
            err.status = 403;
            throw err;
          }
          const p = {
            id: nextId(), business_id: bizId, sku: body.sku || '', category: body.category || 'General',
            unit: body.unit || 'unit', unit_price: Number(body.unit_price || 0), cost_price: Number(body.cost_price || 0),
            stock_qty: Number(body.stock_qty || 0), reorder_level: Number(body.reorder_level || 5),
            is_service: body.is_service ? 1 : 0, is_active: 1,
            name: body.name || 'New Item', batch_number: body.batch_number || '', expiry_date: body.expiry_date || '',
          };
          acct.products.push(p);
          saveStore();
          return clone(p);
        }
        const mDelProd = sub.match(/^products\/(\d+)$/);
        if (mDelProd && method === 'DELETE') {
          if (!getBizFeatures(biz).inventory) {
            const err = new Error('Inventory management is disabled for this business.');
            err.status = 403;
            throw err;
          }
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
          const cleanName = String(body.name || '').trim();
          if (!cleanName) {
            const err = new Error('Name is required.');
            err.status = 400;
            throw err;
          }
          const dup = acct.customers.find((x) => x.business_id === bizId && x.is_active && x.name.toLowerCase() === cleanName.toLowerCase());
          if (dup) {
            const err = new Error(`"${cleanName}" already exists in this business.`);
            err.status = 400;
            throw err;
          }
          const rawPhone = String(body.phone || '').trim();
          const normPhone = rawPhone ? normalizePhoneNumber(rawPhone) : '';
          if (rawPhone && !normPhone) {
            const err = new Error('Please enter a valid 10-digit phone number.');
            err.status = 400;
            throw err;
          }
          const c = {
            id: nextId(), business_id: bizId, name: cleanName,
            phone: normPhone, address: String(body.address || '').trim(),
            balance_due: Number(body.balance_due || 0),
            daily_supply_item: body.daily_supply_item || '', daily_supply_qty: Number(body.daily_supply_qty || 0),
            notes: String(body.notes || '').trim(), is_active: 1,
          };
          acct.customers.push(c);
          acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'create_customer', summary: `Added ${getBizTerms(biz).person}: ${c.name}`, entity_type: 'customer', entity_id: c.id, source: 'ui', created_at: isoNow() });
          if (!saveStore()) {
            const err = new Error('Could not save customer to local browser storage.');
            err.status = 500;
            throw err;
          }
          return clone(c);
        }
        const mPatchCust = sub.match(/^customers\/(\d+)$/);
        if (mPatchCust && method === 'PATCH') {
          const cid = Number(mPatchCust[1]);
          const c = acct.customers.find((x) => x.business_id === bizId && x.id === cid && x.is_active);
          if (!c) {
            const err = new Error('Record not found in this business.');
            err.status = 404;
            throw err;
          }
          if (body.phone !== undefined) {
            const rawPhone = String(body.phone || '').trim();
            const normPhone = rawPhone ? normalizePhoneNumber(rawPhone) : '';
            if (rawPhone && !normPhone) {
              const err = new Error('Please enter a valid 10-digit phone number.');
              err.status = 400;
              throw err;
            }
            c.phone = normPhone;
          }
          if (body.address !== undefined) c.address = String(body.address || '').trim();
          if (body.notes !== undefined) c.notes = String(body.notes || '').trim();
          if (body.name !== undefined && String(body.name || '').trim()) c.name = String(body.name).trim();
          acct.activity.unshift({ id: nextId(), business_id: bizId, action: 'update_customer', summary: `Updated ${getBizTerms(biz).person}: ${c.name}`, entity_type: 'customer', entity_id: c.id, source: 'ui', created_at: isoNow() });
          if (!saveStore()) {
            const err = new Error('Could not save customer update to local browser storage.');
            err.status = 500;
            throw err;
          }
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
          const txType = body.tx_type || 'sale';
          const hasInventory = Boolean(getBizFeatures(biz).inventory);
          if (!hasInventory && (txType === 'inventory_adjust' || txType === 'purchase' || body.product_id)) {
            const err = new Error('Inventory management is disabled for this business.');
            err.status = 403;
            throw err;
          }
          const prod = hasInventory ? acct.products.find((p) => p.business_id === bizId && p.id === Number(body.product_id)) : null;
          const cust = acct.customers.find((c) => c.business_id === bizId && c.id === Number(body.customer_id));
          const qty = Number(body.quantity || 1);
          const amt = Number(body.amount || (prod ? prod.unit_price * qty : 0));
          const tx = {
            id: nextId(), business_id: bizId, tx_type: txType, amount: amt,
            paid_amount: body.payment_method === 'credit' ? 0 : amt,
            customer_id: cust ? cust.id : null, customer_name: cust ? cust.name : '',
            product_id: prod ? prod.id : null, product_name: prod ? prod.name : '',
            quantity: qty, unit: prod ? prod.unit : (body.unit || 'unit'),
            payment_method: body.payment_method || 'cash', status: body.payment_method === 'credit' ? 'pending' : 'completed',
            category: body.category || txType || 'Sale',
            description: body.description || `${txType}: ${prod ? prod.name : amt}`,
            tx_date: isoDay(0), created_at: isoNow(), source: 'ui',
          };
          if (prod && !prod.is_service && txType === 'sale') prod.stock_qty = Math.max(0, Number(prod.stock_qty) - qty);
          if (prod && !prod.is_service && txType === 'inventory_adjust') prod.stock_qty = Number(prod.stock_qty) + qty;
          if (cust && txType === 'payment') cust.balance_due = Math.max(0, Number(cust.balance_due) - amt);
          if (cust && txType === 'sale' && body.payment_method === 'credit') cust.balance_due = Number(cust.balance_due) + amt;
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
        if (sub === 'tasks') {
          if (method === 'POST') {
            const title = String(body.title || '').trim();
            if (!title) {
              const err = new Error('Task title is required.');
              err.status = 400;
              throw err;
            }
            const t = { id: nextId(), business_id: bizId, title, status: 'pending', due_date: body.due_date || isoDay(0), created_at: isoNow() };
            acct.tasks.unshift(t);
            saveStore();
            return clone(t);
          }
          return { items: clone(acct.tasks.filter((t) => t.business_id === bizId)) };
        }
        const mTask = sub.match(/^tasks\/(\d+)$/);
        if (mTask && method === 'PATCH') {
          const t = acct.tasks.find((x) => x.business_id === bizId && x.id === Number(mTask[1]));
          if (t && body.status) t.status = body.status;
          saveStore();
          return { ok: true, task: t ? clone(t) : null };
        }
        if (sub === 'reorder') {
          return { items: clone(acct.reorder.filter((r) => r.business_id === bizId)) };
        }
        if (sub === 'reorder/generate' && method === 'POST') {
          if (!getBizFeatures(biz).inventory || !getBizFeatures(biz).reordering) {
            const err = new Error('Reordering is disabled for this business.');
            err.status = 403;
            throw err;
          }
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
          if (!getBizFeatures(biz).inventory || !getBizFeatures(biz).reordering) {
            const err = new Error('Reordering is disabled for this business.');
            err.status = 403;
            throw err;
          }
          const r = acct.reorder.find((x) => x.business_id === bizId && x.id === Number(mRe[1]));
          if (r) r.status = body.status || r.status;
          saveStore();
          return { ok: true };
        }
        if (sub === 'activity') {
          return { items: clone(acct.activity.filter((a) => a.business_id === bizId)) };
        }
        if (sub === 'backups') {
          if (method === 'POST') {
            const err = new Error('Cloud database backups are unavailable in this static GitHub Pages demo.');
            err.status = 403;
            throw err;
          }
          return { backups: [] };
        }
        if (sub === 'voice/history') {
          return { session_id: bizId, messages: clone(acct.voiceMessages[bizId] || []) };
        }
        if (sub === 'voice/command' && method === 'POST') {
          return executeVoiceCommand(acct, bizId, body);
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

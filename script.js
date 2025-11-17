// script.js - shared across pages
// Dummy data and functions per spec
(function(){
  // Dummy product data (as in spec)
  const defaultProducts = [
    { id: 1, name: "Kopi Gayo", price: 25000, stock: 50 },
    { id: 2, name: "Teh Hitam", price: 18000, stock: 30 },
    { id: 3, name: "Coklat Aceh", price: 30000, stock: 20 }
  ];

  // summary data example
  const defaultSummary = {
    totalProducts: defaultProducts.length,
    totalSales: 85,
    totalRevenue: 12500000
  };

  // Utilities to persist in localStorage so page-to-page works
  function loadProducts(){
    const raw = localStorage.getItem('uts_products');
    if(!raw){
      localStorage.setItem('uts_products', JSON.stringify(defaultProducts));
      return defaultProducts.slice();
    }
    try {
      return JSON.parse(raw);
    } catch(e){
      localStorage.setItem('uts_products', JSON.stringify(defaultProducts));
      return defaultProducts.slice();
    }
  }

  function saveProducts(arr){
    localStorage.setItem('uts_products', JSON.stringify(arr));
  }

  function loadSummary(){
    const raw = localStorage.getItem('uts_summary');
    if(!raw){
      localStorage.setItem('uts_summary', JSON.stringify(defaultSummary));
      return defaultSummary;
    }
    try { return JSON.parse(raw); } catch(e) { localStorage.setItem('uts_summary', JSON.stringify(defaultSummary)); return defaultSummary; }
  }

  // Format currency
  function formatCurrency(num){
    return "Rp " + Number(num).toLocaleString('id-ID');
  }

  // LOGIN PAGE LOGIC
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const message = document.getElementById('message');

    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      message.textContent = '';
      const em = (email.value || '').trim();
      const pw = (password.value || '').trim();

      // Validation
      if(!em || !pw){
        message.style.color = 'crimson';
        message.textContent = 'Email dan password (NIM) tidak boleh kosong.';
        return;
      }

      // Optional: basic email format check
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
      if(!emailOk){
        message.style.color = 'crimson';
        message.textContent = 'Format email tidak valid.';
        return;
      }

      // Simulasikan login: anggap berhasil jika ada isi
      message.style.color = 'green';
      message.textContent = 'Login berhasil. Mengalihkan ke dashboard...';

      // Simpan user minimal ke sessionStorage untuk sesi
      sessionStorage.setItem('uts_user_email', em);
      sessionStorage.setItem('uts_user_nim', pw);

      setTimeout(()=> {
        window.location.href = 'dashboard.html';
      }, 600); // singkat
    });
  }

  // DASHBOARD PAGE LOGIC
  const summaryContainer = document.getElementById('summaryCards');
  if(summaryContainer){
    const summary = loadSummary();
    const cards = [
      { title: 'Total Products', value: summary.totalProducts },
      { title: 'Total Sales', value: summary.totalSales },
      { title: 'Total Revenue', value: formatCurrency(summary.totalRevenue) }
    ];

    summaryContainer.innerHTML = '';
    cards.forEach(c => {
      const el = document.createElement('div');
      el.className = 'summary-card';
      el.innerHTML = `<h3>${c.title}</h3><p>${c.value}</p>`;
      summaryContainer.appendChild(el);
    });

    // Button actions
    const goto = document.getElementById('gotoProducts');
    if(goto) goto.addEventListener('click', ()=> window.location.href = 'products.html');

    const logoutBtn = document.getElementById('logoutBtn');
    if(logoutBtn) logoutBtn.addEventListener('click', ()=>{
      sessionStorage.clear();
      location.href = 'index.html';
    });
  }

  // PRODUCTS PAGE LOGIC
  const productsTable = document.getElementById('productsTable');
  if(productsTable){
    function renderTable(){
      const rows = loadProducts();
      const tbody = productsTable.querySelector('tbody');
      tbody.innerHTML = '';
      rows.forEach((p, idx) => {
        const tr = document.createElement('tr');
        tr.dataset.id = p.id;
        tr.innerHTML = `
          <td>${idx + 1}</td>
          <td>${escapeHtml(p.name)}</td>
          <td>${p.price}</td>
          <td>${p.stock}</td>
          <td>
            <button class="action edit" data-id="${p.id}" title="Edit">✏️</button>
            <button class="action del" data-id="${p.id}" title="Delete">🗑️</button>
          </td>
        `;
        tbody.appendChild(tr);
      });

      // attach listeners
      tbody.querySelectorAll('button.edit').forEach(btn=>{
        btn.addEventListener('click', (e)=>{
          const id = Number(e.currentTarget.dataset.id);
          const p = loadProducts().find(x => x.id === id);
          if(!p) return alert('Produk tidak ditemukan');
          alert(`Edit produk: ${p.name}`);
          // spec: cukup tampilkan alert
        });
      });

      tbody.querySelectorAll('button.del').forEach(btn=>{
        btn.addEventListener('click', (e)=>{
          const id = Number(e.currentTarget.dataset.id);
          if(confirm('Yakin hapus produk ini?')){
            let arr = loadProducts();
            arr = arr.filter(x => x.id !== id);
            saveProducts(arr);
            // Update summary count
            const summary = loadSummary();
            summary.totalProducts = arr.length;
            localStorage.setItem('uts_summary', JSON.stringify(summary));
            renderTable(); // re-render
          }
        });
      });
    }

    // escape HTML helper
    function escapeHtml(s){
      return String(s).replace(/[&<>"]/g, function(m){
        return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]);
      });
    }

    // initial render
    renderTable();
  }

  // If landing directly to dashboard or products without login, still allow view.
  // (Spec did not require blocking access). But we keep session usage optional.

})();

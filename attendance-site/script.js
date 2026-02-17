const DATA_URL = 'data/students.json';
const STORAGE_KEY = 'attendance-v1';
let students = [];
let attendance = {};
let filterMode = 'all'; // 'all' | 'present' | 'absent'

const $ = sel => document.querySelector(sel);
const tbody = document.querySelector('#studentsTable tbody');

function loadLocal() {
  const raw = localStorage.getItem(STORAGE_KEY);
  attendance = raw ? JSON.parse(raw) : {};
}

function saveLocal() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(attendance));
}

function render(filter=''){
  tbody.innerHTML = '';
  const q = filter.trim().toLowerCase();
  students.forEach((s, i) => {
    const text = (s.name + ' ' + s.roll + ' ' + s.dept).toLowerCase();
    if(q && !text.includes(q)) return;
    const present = !!attendance[s.id];
    if(filterMode === 'present' && !present) return;
    if(filterMode === 'absent' && present) return;
    const tr = document.createElement('tr');
    if(i%2) tr.classList.add('alt');
    tr.innerHTML = `
      <td><input type="checkbox" data-id="${s.id}" ${present? 'checked':''}></td>
      <td>${s.roll}</td>
      <td>${s.name}</td>
      <td>${s.dept}</td>
    `;
    tbody.appendChild(tr);
  });
}

function bind() {
  document.getElementById('search').addEventListener('input', e=> render(e.target.value));

  tbody.addEventListener('change', e=>{
    if(e.target.matches('input[type=checkbox]')){
      const id = e.target.dataset.id;
      attendance[id] = e.target.checked;
    }
  });

  const showPresent = document.getElementById('showPresentBtn');
  const showAbsent = document.getElementById('showAbsentBtn');
  const showAll = document.getElementById('showAllBtn');

  function updateFilterButtons(){
    if(!showPresent) return;
    showAll.classList.toggle('active', filterMode === 'all');
    showPresent.classList.toggle('active', filterMode === 'present');
    showAbsent.classList.toggle('active', filterMode === 'absent');
  }

  showPresent && showPresent.addEventListener('click', ()=>{ filterMode='present'; updateFilterButtons(); render(document.getElementById('search').value); });
  showAbsent && showAbsent.addEventListener('click', ()=>{ filterMode='absent'; updateFilterButtons(); render(document.getElementById('search').value); });
  showAll && showAll.addEventListener('click', ()=>{ filterMode='all'; updateFilterButtons(); render(document.getElementById('search').value); });

  document.getElementById('saveBtn').addEventListener('click', ()=>{
    saveLocal();
    alert('Attendance saved locally.');
  });

  document.getElementById('exportBtn').addEventListener('click', exportCSV);
}

function exportCSV(){
  const rows = [['Roll','Name','Department','Present']];
  students.forEach(s=>{
    rows.push([s.roll, s.name, s.dept, attendance[s.id] ? 'Present' : 'Absent']);
  });
  const csv = rows.map(r => r.map(cell => '"'+String(cell).replace(/"/g,'""')+'"').join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'attendance.csv';
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}

fetch(DATA_URL).then(r=>r.json()).then(data=>{
  students = data;
  loadLocal();
  render();
  bind();
}).catch(err=>{
  console.error('Failed to load students:', err);
  tbody.innerHTML = '<tr><td colspan="4">Failed to load student data. See console.</td></tr>';
});

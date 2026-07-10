(function () {
  const TOTAL_STEPS = 10; // steps 0..9, step 10 is the success screen
  const STEP_TO_GROUP = { 0: 0, 1: 1, 2: 1, 3: 1, 4: 2, 5: 2, 6: 2, 7: 3, 8: 3, 9: 4 };
  const UNSUPPORTED_COUNTRIES = ['OTHER'];

  const panels = document.querySelectorAll('.step-panel');
  const stepIndicator = document.getElementById('stepIndicator');
  const sidebar = document.getElementById('sidebar');

  let currentStep = 0;
  const owners = [];

  function showStep(step) {
    panels.forEach(p => p.classList.toggle('active', Number(p.dataset.step) === step));
    currentStep = step;
    updateSidebar(step);
    if (step <= 9) {
      stepIndicator.textContent = `Step ${step + 1} of ${TOTAL_STEPS} — ${stepLabel(step)}`;
    } else {
      stepIndicator.textContent = 'Application submitted';
    }
    if (step === 9) renderReview();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function stepLabel(step) {
    const labels = {
      0: 'Get started', 1: 'Industry', 2: 'Website', 3: 'Turnover & markets',
      4: 'Business owners', 5: "Applicant's identity", 6: 'ID verification',
      7: 'Business details', 8: 'Business documents', 9: 'Review & submit'
    };
    return labels[step] || '';
  }

  function updateSidebar(step) {
    const activeGroup = STEP_TO_GROUP[step];
    sidebar.querySelectorAll('.sidebar-group').forEach(group => {
      const g = Number(group.dataset.group);
      group.classList.toggle('active', g === activeGroup);
      group.classList.toggle('done', g < activeGroup);
    });
    sidebar.querySelectorAll('.sidebar-sub li').forEach(li => {
      const s = Number(li.dataset.step);
      li.classList.toggle('current', s === step);
      li.classList.toggle('complete', s < step);
    });
  }

  // ---- Get started / country gating ----
  const countrySelect = document.getElementById('country');
  const unsupportedBox = document.getElementById('unsupportedBox');
  const getStartedBtn = document.getElementById('getStartedBtn');
  const talkAdvisorBtn = document.getElementById('talkAdvisorBtn');

  countrySelect.addEventListener('change', () => {
    const unsupported = UNSUPPORTED_COUNTRIES.includes(countrySelect.value);
    unsupportedBox.classList.toggle('show', unsupported);
    getStartedBtn.disabled = unsupported;
    getStartedBtn.style.display = unsupported ? 'none' : 'inline-flex';
  });

  getStartedBtn.addEventListener('click', () => {
    if (!countrySelect.value) {
      countrySelect.focus();
      return;
    }
    showStep(1);
  });

  talkAdvisorBtn.addEventListener('click', () => {
    window.open('https://wa.me/6586415350', '_blank');
  });

  // ---- Generic next / back ----
  document.querySelectorAll('[data-next]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep < 9) showStep(currentStep + 1);
    });
  });

  document.querySelectorAll('[data-back]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep > 0) showStep(currentStep - 1);
    });
  });

  // ---- Business owners ----
  const ownerList = document.getElementById('ownerList');
  const ownerNameInput = document.getElementById('ownerName');
  const addOwnerBtn = document.getElementById('addOwnerBtn');

  function renderOwners() {
    ownerList.innerHTML = '';
    owners.forEach((name, i) => {
      const row = document.createElement('div');
      row.className = 'owner-row';
      row.innerHTML = `<span>${name}</span><button class="remove-owner" type="button" data-i="${i}">Remove</button>`;
      ownerList.appendChild(row);
    });
    ownerList.querySelectorAll('.remove-owner').forEach(b => {
      b.addEventListener('click', () => {
        owners.splice(Number(b.dataset.i), 1);
        renderOwners();
      });
    });
  }

  addOwnerBtn.addEventListener('click', () => {
    const name = ownerNameInput.value.trim();
    if (!name) return;
    owners.push(name);
    ownerNameInput.value = '';
    renderOwners();
  });

  // ---- Entity type -> document label ----
  const entityType = document.getElementById('entityType');
  const docsIntro = document.getElementById('docsIntro');

  entityType.addEventListener('change', () => {
    docsIntro.textContent = entityType.value === 'partnership'
      ? 'Upload your Partnership Agreement and any supporting business documents.'
      : 'Upload your Articles of Incorporation and any supporting business documents.';
  });

  // ---- Review ----
  const reviewContent = document.getElementById('reviewContent');

  function val(id) {
    const el = document.getElementById(id);
    return el && el.value ? el.value : '—';
  }

  function renderReview() {
    reviewContent.innerHTML = `
      <div class="review-section">
        <h4>Business profile</h4>
        <div class="review-row"><span class="label">Registered in</span><span class="value">${val('country')}</span></div>
        <div class="review-row"><span class="label">Industry</span><span class="value">${val('industry')}</span></div>
        <div class="review-row"><span class="label">Website</span><span class="value">${val('website')}</span></div>
        <div class="review-row"><span class="label">Monthly turnover</span><span class="value">${val('turnover')}</span></div>
        <div class="review-row"><span class="label">Markets</span><span class="value">${val('markets')}</span></div>
      </div>
      <div class="review-section">
        <h4>Business owner${owners.length !== 1 ? 's' : ''}</h4>
        <div class="review-row"><span class="label">Listed owners</span><span class="value">${owners.length ? owners.join(', ') : '—'}</span></div>
        <div class="review-row"><span class="label">Applicant</span><span class="value">${val('applicantName')}</span></div>
      </div>
      <div class="review-section">
        <h4>Business details</h4>
        <div class="review-row"><span class="label">Entity type</span><span class="value">${entityType.value === 'partnership' ? 'Partnership' : 'Company'}</span></div>
        <div class="review-row"><span class="label">Business name</span><span class="value">${val('companyName')}</span></div>
        <div class="review-row"><span class="label">Business address</span><span class="value">${val('companyAddress')}</span></div>
      </div>
    `;
  }

  document.getElementById('submitBtn').addEventListener('click', () => {
    showStep(10);
  });

  showStep(0);
})();

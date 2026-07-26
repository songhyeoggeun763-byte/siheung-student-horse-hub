(() => {
  const config = window.HUB_CONFIG || {};

  // — Apply config: form links, embed, account info —
  function applyLink(linkId, tagId, url) {
    const link = document.getElementById(linkId);
    const tag = document.getElementById(tagId);
    if (url) {
      link.href = url;
      tag.classList.add('is-hidden');
    }
  }
  applyLink('application-link', 'application-pending-tag', config.applicationFormUrl);

  if (config.insuranceFormUrl && config.insuranceEmbed) {
    document.getElementById('insurance-link').classList.add('is-hidden');
    document.getElementById('insurance-pending-tag').classList.add('is-hidden');
    const embed = document.getElementById('insurance-embed');
    embed.src = config.insuranceFormUrl;
    embed.classList.remove('is-hidden');
  } else {
    applyLink('insurance-link', 'insurance-pending-tag', config.insuranceFormUrl);
  }

  if (config.accountBank) document.getElementById('account-bank').textContent = config.accountBank;
  if (config.accountNumber) document.getElementById('account-number').textContent = config.accountNumber;
  if (config.accountHolder) document.getElementById('account-holder').textContent = config.accountHolder;

  const ACCOUNT_NUMBER = document.getElementById('account-number').textContent;

  // — Accordion: single tile open at a time, tile 1 open by default —
  const tiles = [1, 2, 3].map((n) => ({
    button: document.getElementById(`tile-${n}-btn`),
    panel: document.getElementById(`tile-${n}-panel`),
  }));

  function setOpen(index) {
    tiles.forEach((tile, i) => {
      const isOpen = i === index;
      tile.button.setAttribute('aria-expanded', String(isOpen));
      tile.panel.hidden = !isOpen;
      tile.button.querySelector('.chevron-down').classList.toggle('is-hidden', isOpen);
      tile.button.querySelector('.chevron-up').classList.toggle('is-hidden', !isOpen);
    });
  }

  tiles.forEach((tile, i) => {
    tile.button.addEventListener('click', () => {
      const isCurrentlyOpen = tile.button.getAttribute('aria-expanded') === 'true';
      setOpen(isCurrentlyOpen ? -1 : i);
    });
  });

  setOpen(0);

  // — Copy account number —
  const copyBtn = document.getElementById('copy-account-btn');
  const copyLabel = document.getElementById('copy-account-label');
  const copyIcon = copyBtn.querySelector('.copy-icon');
  const checkIcon = copyBtn.querySelector('.check-icon');
  let copyTimeout;

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(ACCOUNT_NUMBER).catch(() => {});

    copyLabel.textContent = '복사되었습니다';
    copyIcon.classList.add('is-hidden');
    checkIcon.classList.remove('is-hidden');

    clearTimeout(copyTimeout);
    copyTimeout = setTimeout(() => {
      copyLabel.textContent = '계좌번호 복사하기';
      copyIcon.classList.remove('is-hidden');
      checkIcon.classList.add('is-hidden');
    }, 2000);
  });
})();

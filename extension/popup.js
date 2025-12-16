// API URL - Update this to production URL before publishing
const API_BASE_URL = process.env.API_URL || 'http://localhost:3001';
// For production, use: const API_BASE_URL = 'https://your-api-domain.com';

document.getElementById('checkBtn').addEventListener('click', async () => {
  const address = document.getElementById('addressInput').value.trim();
  const chain = document.getElementById('chainSelect').value;
  const loadingDiv = document.getElementById('loading');
  const resultDiv = document.getElementById('result');
  const checkBtn = document.getElementById('checkBtn');

  if (!address) {
    alert('Please enter a wallet address');
    return;
  }

  loadingDiv.style.display = 'block';
  resultDiv.classList.remove('show');
  checkBtn.disabled = true;

  try {
    const response = await fetch(`${API_BASE_URL}/api/wallet/risk-score?address=${encodeURIComponent(address)}&chain=${chain}`);
    const data = await response.json();

    if (data.success) {
      const riskScore = data.data.riskScore;
      resultDiv.className = `result show ${riskScore.level.toLowerCase()}`;
      resultDiv.innerHTML = `
        <h3>${riskScore.level === 'SAFE' ? '✅ Safe' : riskScore.level === 'SUSPICIOUS' ? '⚠️ Suspicious' : '🚨 Scam'}</h3>
        <p>Risk Score: ${riskScore.score}/100</p>
        ${riskScore.reasons.length > 0 ? `<p>Reasons: ${riskScore.reasons.join(', ')}</p>` : ''}
      `;
    } else {
      resultDiv.className = 'result show';
      resultDiv.style.background = '#7f1d1d';
      resultDiv.style.border = '1px solid #ef4444';
      resultDiv.innerHTML = `<p>Error: ${data.error?.message || 'Failed to check wallet'}</p>`;
    }
  } catch (error) {
    resultDiv.className = 'result show';
    resultDiv.style.background = '#7f1d1d';
    resultDiv.style.border = '1px solid #ef4444';
    resultDiv.innerHTML = `<p>Error: ${error.message}</p>`;
  } finally {
    loadingDiv.style.display = 'none';
    checkBtn.disabled = false;
  }
});


// IPLookup — IP Address Info (using ip-api.com free API)
async function lookup() {
    const ip = document.getElementById('ip-input').value.trim();
    const url = ip ? `http://ip-api.com/json/${ip}?fields=66846719` : 'http://ip-api.com/json/?fields=66846719';
    document.getElementById('result').innerHTML = '<div class="loading">⏳ Looking up...</div>';
    try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.status === 'fail') { document.getElementById('result').innerHTML = `<div class="loading">⚠️ ${data.message}</div>`; return; }
        document.getElementById('result').innerHTML = `
            <div class="ip-big">${data.query}</div>
            <div class="info-grid">
                ${infoItem('Country', `${data.country} (${data.countryCode})`)}
                ${infoItem('Region', `${data.regionName} (${data.region})`)}
                ${infoItem('City', data.city)}
                ${infoItem('ZIP', data.zip || 'N/A')}
                ${infoItem('Timezone', data.timezone)}
                ${infoItem('ISP', data.isp)}
                ${infoItem('Organization', data.org || 'N/A')}
                ${infoItem('AS', data.as || 'N/A')}
                ${infoItem('Latitude', data.lat)}
                ${infoItem('Longitude', data.lon)}
                ${infoItem('Mobile', data.mobile ? 'Yes' : 'No')}
                ${infoItem('Proxy/VPN', data.proxy ? 'Yes ⚠️' : 'No ✅')}
            </div>`;
    } catch (e) { document.getElementById('result').innerHTML = '<div class="loading">⚠️ Network error</div>'; }
}

function infoItem(label, value) {
    return `<div class="info-item"><div class="info-label">${label}</div><div class="info-value">${value}</div></div>`;
}

// Auto-load your info
document.addEventListener('DOMContentLoaded', async () => {
    document.getElementById('your-info').innerHTML = '<div class="loading">Loading...</div>';
    try {
        const res = await fetch('http://ip-api.com/json/?fields=66846719');
        const d = await res.json();
        document.getElementById('your-info').innerHTML = `
            <div class="info-grid">
                ${infoItem('Your IP', d.query)}
                ${infoItem('Location', `${d.city}, ${d.country}`)}
                ${infoItem('ISP', d.isp)}
                ${infoItem('Timezone', d.timezone)}
            </div>`;
    } catch { document.getElementById('your-info').innerHTML = '<div class="loading">Could not load</div>'; }
    lookup();
});

document.getElementById('ip-input').addEventListener('keydown', e => { if (e.key === 'Enter') lookup(); });

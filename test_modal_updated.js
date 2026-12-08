const { spawn } = require('child_process');
const fs = require('fs');

async function inspectUpdated() {
  const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--window-size=375,667',
    'http://localhost:3000/?enquiry=open'
  ]);

  await new Promise(r => setTimeout(r, 2500));

  try {
    const res = await fetch('http://localhost:9222/json');
    const tabs = await res.json();
    const pageTab = tabs.find(t => t.url.includes('3000'));
    if (!pageTab) throw new Error('No page tab found');

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    let id = 1;
    const send = (method, params = {}) => new Promise((resolve) => {
      const msgId = id++;
      const handler = (evt) => {
        const data = JSON.parse(evt.data);
        if (data.id === msgId) {
          ws.removeEventListener('message', handler);
          resolve(data.result);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });

    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    // Emulate 375x667
    await send('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 667,
      deviceScaleFactor: 2,
      mobile: true
    });

    // Evaluate typography & hierarchy measurements
    const evalRes = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const dialog = document.querySelector('[role="dialog"]');
          const schoolTitle = dialog ? dialog.querySelector('#enquiry-modal-title') : null;
          const secondaryHeading = dialog ? dialog.querySelector('h3') : null;
          const ayBadge = dialog ? Array.from(dialog.querySelectorAll('span')).find(s => s.innerText.includes('AY 2027')) : null;
          const closeBtn = dialog ? dialog.querySelector('button[aria-label="Close modal"]') : null;

          return {
            schoolTitle: schoolTitle ? {
              text: schoolTitle.innerText,
              fontSize: window.getComputedStyle(schoolTitle).fontSize,
              fontWeight: window.getComputedStyle(schoolTitle).fontWeight,
              rect: schoolTitle.getBoundingClientRect()
            } : null,
            secondaryHeading: secondaryHeading ? {
              text: secondaryHeading.innerText,
              fontSize: window.getComputedStyle(secondaryHeading).fontSize,
              fontWeight: window.getComputedStyle(secondaryHeading).fontWeight,
              rect: secondaryHeading.getBoundingClientRect()
            } : null,
            ayBadge: ayBadge ? {
              text: ayBadge.innerText,
              rect: ayBadge.getBoundingClientRect()
            } : null,
            closeBtn: closeBtn ? {
              rect: closeBtn.getBoundingClientRect()
            } : null
          };
        })()
      `,
      returnByValue: true
    });

    console.log('Typography & Hierarchy:', JSON.stringify(evalRes.result.value, null, 2));

    const screenshot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\Amrutha\\.gemini\\antigravity-ide\\brain\\5baad63b-5a60-4e40-abf4-917e5679eba1\\updated_header_375x667.png', Buffer.from(screenshot.data, 'base64'));
    console.log('Saved screenshot to updated_header_375x667.png');

    ws.close();
  } catch (e) {
    console.error('Error:', e);
  } finally {
    chrome.kill();
  }
}

inspectUpdated();

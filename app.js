// Typography Course Application
let completedDays = JSON.parse(localStorage.getItem('typographyCourseProgress')) || [];
let currentDay = 1;

// Initialize
function init() {
    renderCalendar();
    updateProgress();
}

// Render calendar view
function renderCalendar() {
    const container = document.getElementById('calendarView');
    let html = '';

    weeks.forEach(week => {
        html += `
            <div class="week-section">
                <div class="week-header">
                    <span class="week-number">Week ${week.num}</span>
                    <span class="week-title">${week.title}</span>
                </div>
                <div class="calendar-grid">
        `;

        week.days.forEach(dayNum => {
            const day = courseData.find(d => d.day === dayNum);
            const isCompleted = completedDays.includes(dayNum);
            html += `
                <div class="day-card ${isCompleted ? 'completed' : ''}" onclick="showLesson(${dayNum})">
                    <div class="day-meta">
                        <span class="day-number">${String(dayNum).padStart(2, '0')}</span>
                        <div class="day-check">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                    </div>
                    <div class="day-title">${day.title}</div>
                    <div class="day-footer">
                        <span class="day-duration">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            ${day.duration}
                        </span>
                        <span class="day-tag">${day.category}</span>
                    </div>
                </div>
            `;
        });

        html += `</div></div>`;
    });

    container.innerHTML = html;
}

// Generate SVG mockup for examples
function generateMockup(mockupType, annotations) {
    const mockups = {
        // ============ MEDIUM VARIANTS ============
        'medium': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="20" y="15" width="60" height="20" rx="2" fill="#000"/>
                <text x="30" y="29" fill="#FFF" font-size="10" font-weight="bold">Medium</text>
                <rect x="60" y="55" width="280" height="22" rx="2" fill="#292929"/>
                <rect x="60" y="85" width="180" height="10" rx="1" fill="#757575"/>
                <circle cx="75" cy="115" r="12" fill="#E0E0E0"/>
                <rect x="95" y="108" width="80" height="8" rx="1" fill="#292929"/>
                <rect x="95" y="120" width="50" height="6" rx="1" fill="#757575"/>
                <rect x="60" y="145" width="280" height="7" rx="1" fill="#292929"/>
                <rect x="60" y="158" width="260" height="7" rx="1" fill="#292929"/>
                <rect x="60" y="171" width="270" height="7" rx="1" fill="#292929"/>
                <rect x="60" y="184" width="250" height="7" rx="1" fill="#292929"/>
                <rect x="60" y="205" width="280" height="7" rx="1" fill="#292929"/>
                <rect x="60" y="218" width="265" height="7" rx="1" fill="#292929"/>
            </svg>
        `,
        'medium-width': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="40" y="10" width="320" height="220" fill="#FAFAFA" stroke="#E0E0E0" stroke-dasharray="4"/>
                <rect x="80" y="30" width="240" height="18" rx="2" fill="#292929"/>
                <rect x="80" y="60" width="240" height="6" rx="1" fill="#292929"/>
                <rect x="80" y="72" width="230" height="6" rx="1" fill="#292929"/>
                <rect x="80" y="84" width="235" height="6" rx="1" fill="#292929"/>
                <rect x="80" y="96" width="225" height="6" rx="1" fill="#292929"/>
                <text x="200" y="130" fill="#757575" font-size="9" text-anchor="middle">~65 characters per line</text>
                <line x1="80" y1="140" x2="320" y2="140" stroke="#1A8917" stroke-width="2"/>
                <text x="340" y="143" fill="#1A8917" font-size="8">680px</text>
                <rect x="80" y="160" width="240" height="6" rx="1" fill="#292929"/>
                <rect x="80" y="172" width="230" height="6" rx="1" fill="#292929"/>
                <rect x="80" y="184" width="238" height="6" rx="1" fill="#292929"/>
            </svg>
        `,
        'medium-leading': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="60" y="25" width="200" height="16" rx="2" fill="#292929"/>
                <text x="280" y="35" fill="#757575" font-size="8">line-height: 1.2</text>
                <rect x="60" y="60" width="280" height="6" rx="1" fill="#292929"/>
                <rect x="60" y="78" width="260" height="6" rx="1" fill="#292929"/>
                <rect x="60" y="96" width="270" height="6" rx="1" fill="#292929"/>
                <rect x="60" y="114" width="255" height="6" rx="1" fill="#292929"/>
                <line x1="345" y1="60" x2="345" y2="66" stroke="#1A8917" stroke-width="1"/>
                <line x1="345" y1="78" x2="345" y2="84" stroke="#1A8917" stroke-width="1"/>
                <line x1="340" y1="66" x2="350" y2="66" stroke="#1A8917" stroke-width="1"/>
                <line x1="340" y1="78" x2="350" y2="78" stroke="#1A8917" stroke-width="1"/>
                <text x="360" y="75" fill="#1A8917" font-size="7">1.75</text>
                <rect x="60" y="145" width="280" height="6" rx="1" fill="#292929"/>
                <rect x="60" y="163" width="260" height="6" rx="1" fill="#292929"/>
                <rect x="60" y="181" width="270" height="6" rx="1" fill="#292929"/>
                <text x="60" y="215" fill="#757575" font-size="8">Generous line-height for long-form reading</text>
            </svg>
        `,
        'medium-pair': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="20" y="15" width="80" height="20" rx="2" fill="#000"/>
                <text x="30" y="28" fill="#FFF" font-size="9" font-family="sans-serif">Medium</text>
                <rect x="120" y="18" width="50" height="14" rx="1" fill="#F0F0F0"/>
                <text x="130" y="28" fill="#757575" font-size="8">Sans UI</text>
                <text x="60" y="70" fill="#292929" font-size="18" font-family="Georgia, serif">The Art of Typography</text>
                <text x="280" y="72" fill="#1A8917" font-size="7">Charter (Serif)</text>
                <rect x="60" y="90" width="280" height="6" rx="1" fill="#292929"/>
                <rect x="60" y="104" width="260" height="6" rx="1" fill="#292929"/>
                <rect x="60" y="118" width="270" height="6" rx="1" fill="#292929"/>
                <text x="60" y="155" fill="#757575" font-size="9" font-family="sans-serif">Navigation: Sans-serif for UI</text>
                <text x="60" y="175" fill="#757575" font-size="9" font-family="Georgia, serif">Articles: Serif for reading comfort</text>
            </svg>
        `,
        // ============ STRIPE VARIANTS ============
        'stripe': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A2540"/>
                <text x="30" y="30" fill="#FFFFFF" font-size="12" font-weight="bold">stripe</text>
                <text x="30" y="80" fill="#FFFFFF" font-size="28" font-weight="600" letter-spacing="-1">Financial infrastructure</text>
                <text x="30" y="105" fill="#FFFFFF" font-size="28" font-weight="600" letter-spacing="-1">for the internet</text>
                <text x="30" y="140" fill="#87929D" font-size="12">Millions of companies use Stripe to accept</text>
                <text x="30" y="158" fill="#87929D" font-size="12">payments and manage their businesses online.</text>
                <rect x="30" y="180" width="100" height="36" rx="6" fill="#635BFF"/>
                <text x="55" y="203" fill="#FFF" font-size="11" font-weight="500">Start now</text>
                <rect x="280" y="50" width="100" height="140" rx="8" fill="#1A1F36"/>
                <text x="295" y="80" fill="#635BFF" font-family="monospace" font-size="9">curl https://</text>
                <text x="295" y="95" fill="#87929D" font-family="monospace" font-size="9">api.stripe</text>
            </svg>
        `,
        'stripe-tracking': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A2540"/>
                <text x="30" y="50" fill="#FFFFFF" font-size="32" font-weight="600" letter-spacing="-2">Tight Headlines</text>
                <text x="320" y="52" fill="#635BFF" font-size="8">-2% tracking</text>
                <text x="30" y="90" fill="#87929D" font-size="10" letter-spacing="2">DOCUMENTATION</text>
                <text x="155" y="92" fill="#635BFF" font-size="8">+3% tracking</text>
                <rect x="30" y="110" width="340" height="1" fill="#1A1F36"/>
                <text x="30" y="140" fill="#FFFFFF" font-size="12">Body text at default spacing</text>
                <text x="230" y="142" fill="#635BFF" font-size="8">0% tracking</text>
                <text x="30" y="180" fill="#635BFF" font-family="monospace" font-size="11">const stripe = require('stripe')</text>
                <text x="280" y="182" fill="#87929D" font-size="8">monospace default</text>
            </svg>
        `,
        'stripe-resp': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A2540"/>
                <rect x="20" y="20" width="160" height="90" rx="4" fill="#1A1F36"/>
                <text x="30" y="45" fill="#FFF" font-size="14" font-weight="600">Desktop: 48px</text>
                <text x="30" y="65" fill="#87929D" font-size="8">Large headlines</text>
                <rect x="200" y="20" width="90" height="90" rx="4" fill="#1A1F36"/>
                <text x="210" y="45" fill="#FFF" font-size="10" font-weight="600">Tablet</text>
                <text x="210" y="60" fill="#87929D" font-size="7">32px headlines</text>
                <rect x="310" y="20" width="70" height="90" rx="4" fill="#1A1F36"/>
                <text x="320" y="45" fill="#FFF" font-size="8" font-weight="600">Mobile</text>
                <text x="320" y="58" fill="#87929D" font-size="6">24px</text>
                <text x="30" y="140" fill="#635BFF" font-size="9">clamp(24px, 5vw, 48px)</text>
                <text x="30" y="165" fill="#87929D" font-size="10">Fluid typography scales smoothly</text>
                <text x="30" y="185" fill="#87929D" font-size="10">between breakpoints</text>
            </svg>
        `,
        'stripe-align': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A2540"/>
                <text x="200" y="40" fill="#FFFFFF" font-size="16" font-weight="600" text-anchor="middle">Section Title</text>
                <text x="360" y="42" fill="#635BFF" font-size="7">centered</text>
                <line x1="30" y1="55" x2="370" y2="55" stroke="#1A1F36"/>
                <text x="30" y="80" fill="#87929D" font-size="10">Body text is left-aligned for</text>
                <text x="30" y="95" fill="#87929D" font-size="10">optimal readability in paragraphs.</text>
                <text x="280" y="85" fill="#635BFF" font-size="7">left-aligned</text>
                <rect x="30" y="115" width="340" height="80" rx="4" fill="#1A1F36"/>
                <text x="40" y="135" fill="#635BFF" font-family="monospace" font-size="9">// Code blocks</text>
                <text x="40" y="150" fill="#FFF" font-family="monospace" font-size="9">const api = stripe()</text>
                <text x="280" y="175" fill="#635BFF" font-size="7">left-aligned</text>
            </svg>
        `,
        'stripe-color': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A2540"/>
                <text x="30" y="40" fill="#FFFFFF" font-size="14" font-weight="600">Primary Text</text>
                <rect x="150" y="28" width="60" height="16" rx="2" fill="#FFF"/>
                <text x="160" y="40" fill="#0A2540" font-size="8">#FFFFFF</text>
                <text x="220" y="40" fill="#635BFF" font-size="8">12:1 ratio</text>
                <text x="30" y="80" fill="#87929D" font-size="12">Secondary muted text</text>
                <rect x="180" y="68" width="60" height="16" rx="2" fill="#87929D"/>
                <text x="190" y="80" fill="#0A2540" font-size="8">#87929D</text>
                <text x="250" y="80" fill="#635BFF" font-size="8">4.5:1 AA ✓</text>
                <text x="30" y="120" fill="#635BFF" font-size="12">Accent links and actions</text>
                <rect x="200" y="108" width="60" height="16" rx="2" fill="#635BFF"/>
                <text x="210" y="120" fill="#FFF" font-size="8">#635BFF</text>
                <rect x="30" y="150" width="340" height="60" rx="4" fill="#1A1F36"/>
                <text x="45" y="175" fill="#87929D" font-size="9">All text colors pass WCAG AA contrast requirements</text>
            </svg>
        `,
        'stripe-emotion': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A2540"/>
                <text x="30" y="50" fill="#FFFFFF" font-size="22" font-weight="600">Professional.</text>
                <text x="30" y="80" fill="#FFFFFF" font-size="22" font-weight="600">Trustworthy.</text>
                <text x="30" y="110" fill="#FFFFFF" font-size="22" font-weight="600">Technical.</text>
                <rect x="30" y="130" width="150" height="1" fill="#635BFF"/>
                <text x="30" y="160" fill="#87929D" font-size="10">Geometric sans-serif typography</text>
                <text x="30" y="175" fill="#87929D" font-size="10">conveys precision and reliability</text>
                <text x="30" y="190" fill="#87929D" font-size="10">for financial services.</text>
                <rect x="280" y="40" width="90" height="90" rx="8" fill="#635BFF" fill-opacity="0.2"/>
                <text x="300" y="90" fill="#635BFF" font-size="28">$</text>
            </svg>
        `,
        'stripe-anim': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A2540"/>
                <text x="30" y="50" fill="#FFFFFF" font-size="18" font-weight="600" opacity="0.3">Fade in</text>
                <text x="30" y="80" fill="#FFFFFF" font-size="18" font-weight="600" opacity="0.6">on scroll</text>
                <text x="30" y="110" fill="#FFFFFF" font-size="18" font-weight="600" opacity="1">reveal</text>
                <rect x="200" y="40" width="170" height="80" rx="4" fill="#1A1F36"/>
                <text x="215" y="65" fill="#87929D" font-size="8">Animation timing:</text>
                <text x="215" y="85" fill="#FFF" font-size="9">opacity: 0 → 1</text>
                <text x="215" y="100" fill="#FFF" font-size="9">duration: 300ms</text>
                <text x="30" y="150" fill="#635BFF" font-size="9">@media (prefers-reduced-motion: reduce)</text>
                <text x="30" y="170" fill="#87929D" font-size="9">Animations disabled for accessibility</text>
            </svg>
        `,
        // ============ APPLE VARIANTS ============
        'apple': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#000000"/>
                <text x="200" y="45" fill="#FFFFFF" font-size="11" text-anchor="middle">
                    <tspan fill="#86868B">Watch</tspan>  <tspan fill="#FFF">TV</tspan>  <tspan fill="#86868B">iPhone</tspan>  <tspan fill="#86868B">iPad</tspan>
                </text>
                <text x="200" y="100" fill="#FFFFFF" font-size="42" font-weight="600" text-anchor="middle" letter-spacing="-2">iPhone 15 Pro</text>
                <text x="200" y="135" fill="#86868B" font-size="18" text-anchor="middle">Titanium. So strong. So light. So Pro.</text>
                <text x="170" y="175" fill="#2997FF" font-size="12">Learn more</text>
                <text x="240" y="175" fill="#2997FF" font-size="12">Buy</text>
                <rect x="150" y="190" width="100" height="40" rx="8" fill="#1D1D1F"/>
            </svg>
        `,
        'apple-tracking': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#000000"/>
                <text x="30" y="40" fill="#86868B" font-size="10" letter-spacing="3">IPHONE</text>
                <text x="100" y="42" fill="#2997FF" font-size="7">+5% tracking (uppercase)</text>
                <text x="30" y="90" fill="#FFFFFF" font-size="36" font-weight="600" letter-spacing="-2">Pro cameras.</text>
                <text x="280" y="92" fill="#2997FF" font-size="7">-2% tracking</text>
                <text x="30" y="140" fill="#86868B" font-size="14" letter-spacing="0">The most powerful iPhone camera system.</text>
                <text x="320" y="142" fill="#2997FF" font-size="7">default</text>
                <text x="30" y="190" fill="#2997FF" font-size="12">Learn more →</text>
            </svg>
        `,
        'apple-docs': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="0" y="0" width="100" height="240" fill="#F5F5F7"/>
                <text x="15" y="30" fill="#1D1D1F" font-size="10" font-weight="600">Documentation</text>
                <rect x="15" y="45" width="70" height="8" rx="1" fill="#86868B"/>
                <rect x="15" y="60" width="60" height="8" rx="1" fill="#86868B"/>
                <rect x="15" y="75" width="65" height="8" rx="1" fill="#2997FF"/>
                <rect x="120" y="30" width="200" height="18" rx="2" fill="#1D1D1F"/>
                <rect x="120" y="65" width="250" height="6" rx="1" fill="#1D1D1F"/>
                <rect x="120" y="80" width="240" height="6" rx="1" fill="#1D1D1F"/>
                <rect x="120" y="95" width="245" height="6" rx="1" fill="#1D1D1F"/>
                <rect x="120" y="125" width="260" height="60" rx="4" fill="#F5F5F7"/>
                <text x="130" y="145" fill="#1D1D1F" font-family="monospace" font-size="9">// Code example</text>
                <text x="130" y="160" fill="#2997FF" font-family="monospace" font-size="9">let device = UIDevice()</text>
                <text x="330" y="220" fill="#86868B" font-size="8">~75ch max width</text>
            </svg>
        `,
        'apple-resp': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#000000"/>
                <rect x="20" y="30" width="140" height="80" rx="4" fill="#1D1D1F"/>
                <text x="40" y="55" fill="#FFF" font-size="8">Desktop</text>
                <text x="40" y="80" fill="#FFF" font-size="20" font-weight="600">80px+</text>
                <rect x="180" y="30" width="90" height="80" rx="4" fill="#1D1D1F"/>
                <text x="195" y="55" fill="#FFF" font-size="7">Tablet</text>
                <text x="195" y="78" fill="#FFF" font-size="14" font-weight="600">48px</text>
                <rect x="290" y="30" width="60" height="80" rx="4" fill="#1D1D1F"/>
                <text x="300" y="55" fill="#FFF" font-size="6">Mobile</text>
                <text x="300" y="75" fill="#FFF" font-size="11" font-weight="600">32px</text>
                <text x="30" y="145" fill="#86868B" font-size="10">Display typography scales dramatically</text>
                <text x="30" y="165" fill="#86868B" font-size="10">Body text (16-17px) stays consistent</text>
            </svg>
        `,
        'apple-align': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#000000"/>
                <text x="200" y="50" fill="#FFFFFF" font-size="28" font-weight="600" text-anchor="middle">Hero: Centered</text>
                <text x="200" y="75" fill="#86868B" font-size="12" text-anchor="middle">Big impact statements center-aligned</text>
                <rect x="30" y="100" width="340" height="1" fill="#333"/>
                <text x="30" y="130" fill="#FFFFFF" font-size="14" font-weight="500">Features: Left-aligned</text>
                <text x="30" y="150" fill="#86868B" font-size="10">Detailed specs and feature lists use left</text>
                <text x="30" y="165" fill="#86868B" font-size="10">alignment for easy scanning.</text>
                <rect x="30" y="185" width="150" height="35" rx="4" fill="#1D1D1F"/>
                <text x="50" y="207" fill="#86868B" font-size="9">Spec 1: Value</text>
            </svg>
        `,
        'apple-anim': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#000000"/>
                <text x="30" y="40" fill="#86868B" font-size="9">Scroll-triggered reveal</text>
                <text x="200" y="90" fill="#FFFFFF" font-size="24" font-weight="600" text-anchor="middle" opacity="0.2">A17 Pro chip.</text>
                <text x="200" y="120" fill="#FFFFFF" font-size="24" font-weight="600" text-anchor="middle" opacity="0.5">A17 Pro chip.</text>
                <text x="200" y="150" fill="#FFFFFF" font-size="24" font-weight="600" text-anchor="middle" opacity="1">A17 Pro chip.</text>
                <text x="30" y="190" fill="#86868B" font-size="9">Text reveals progressively as user scrolls</text>
                <text x="30" y="210" fill="#86868B" font-size="9">Building narrative through animation</text>
            </svg>
        `,
        'apple-store': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="30" y="20" width="150" height="100" rx="12" fill="#F5F5F7"/>
                <rect x="50" y="40" width="110" height="60" rx="8" fill="#E8E8ED"/>
                <text x="30" y="140" fill="#1D1D1F" font-size="12" font-weight="600">iPhone 15 Pro</text>
                <text x="30" y="158" fill="#86868B" font-size="10">From $999 or $41.62/mo.</text>
                <rect x="220" y="20" width="150" height="100" rx="12" fill="#F5F5F7"/>
                <text x="220" y="140" fill="#1D1D1F" font-size="12" font-weight="600">MacBook Pro</text>
                <text x="220" y="158" fill="#86868B" font-size="10">From $1599</text>
                <text x="30" y="200" fill="#1D1D1F" font-size="9">Product names: Bold, consistent</text>
                <text x="30" y="215" fill="#86868B" font-size="9">Prices: Prominent, clear formatting</text>
            </svg>
        `,
        // ============ GITHUB VARIANTS ============
        'github': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0D1117"/>
                <circle cx="30" cy="20" r="12" fill="#21262D"/>
                <rect x="55" y="12" width="60" height="16" rx="3" fill="#21262D"/>
                <rect x="125" y="12" width="50" height="16" rx="3" fill="#21262D"/>
                <rect x="185" y="12" width="70" height="16" rx="3" fill="#21262D"/>
                <rect x="20" y="50" width="360" height="170" rx="6" fill="#161B22"/>
                <text x="35" y="75" fill="#C9D1D9" font-size="12" font-weight="600">README.md</text>
                <rect x="35" y="90" width="200" height="14" rx="2" fill="#C9D1D9"/>
                <rect x="35" y="115" width="320" height="8" rx="1" fill="#8B949E"/>
                <rect x="35" y="130" width="300" height="8" rx="1" fill="#8B949E"/>
                <rect x="35" y="155" width="150" height="50" rx="4" fill="#21262D"/>
                <text x="45" y="175" fill="#7EE787" font-family="monospace" font-size="9">npm install</text>
                <text x="45" y="190" fill="#C9D1D9" font-family="monospace" font-size="9">npm start</text>
            </svg>
        `,
        'github-leading': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0D1117"/>
                <text x="30" y="30" fill="#C9D1D9" font-size="11" font-weight="600">README.md</text>
                <rect x="30" y="45" width="340" height="80" rx="4" fill="#161B22"/>
                <text x="40" y="65" fill="#C9D1D9" font-size="9">Prose: line-height 1.6</text>
                <rect x="40" y="75" width="280" height="6" rx="1" fill="#8B949E"/>
                <rect x="40" y="90" width="260" height="6" rx="1" fill="#8B949E"/>
                <rect x="40" y="105" width="270" height="6" rx="1" fill="#8B949E"/>
                <rect x="30" y="140" width="340" height="70" rx="4" fill="#161B22"/>
                <text x="40" y="160" fill="#C9D1D9" font-size="9">Code: line-height 1.4</text>
                <text x="40" y="178" fill="#7EE787" font-family="monospace" font-size="9">const app = express()</text>
                <text x="40" y="193" fill="#7EE787" font-family="monospace" font-size="9">app.listen(3000)</text>
            </svg>
        `,
        'github-dark': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0D1117"/>
                <text x="30" y="30" fill="#C9D1D9" font-size="10">Dark Mode Typography</text>
                <rect x="30" y="50" width="160" height="80" rx="4" fill="#161B22"/>
                <text x="45" y="75" fill="#C9D1D9" font-size="10">#C9D1D9</text>
                <text x="45" y="95" fill="#8B949E" font-size="10">#8B949E</text>
                <text x="45" y="115" fill="#484F58" font-size="10">#484F58</text>
                <rect x="210" y="50" width="160" height="80" rx="4" fill="#161B22"/>
                <text x="225" y="75" fill="#7EE787" font-size="10">Success</text>
                <text x="225" y="95" fill="#F85149" font-size="10">Error</text>
                <text x="225" y="115" fill="#D29922" font-size="10">Warning</text>
                <text x="30" y="160" fill="#8B949E" font-size="9">Dimmed background (#0D1117)</text>
                <text x="30" y="180" fill="#8B949E" font-size="9">Softer text colors for reduced eye strain</text>
                <text x="30" y="200" fill="#8B949E" font-size="9">Syntax highlighting balanced for dark mode</text>
            </svg>
        `,
        // ============ NYTIMES VARIANTS ============
        'nytimes': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="30" y="15" width="340" height="3" fill="#000000"/>
                <text x="200" y="40" fill="#000000" font-size="14" font-weight="bold" text-anchor="middle" letter-spacing="1" font-family="serif">The New York Times</text>
                <rect x="30" y="50" width="340" height="1" fill="#E0E0E0"/>
                <text x="200" y="85" fill="#121212" font-size="20" font-weight="bold" text-anchor="middle" font-family="serif">Breaking: Major Story Headline</text>
                <text x="200" y="110" fill="#666666" font-size="11" text-anchor="middle" font-family="serif">Subheadline provides additional context</text>
                <rect x="50" y="130" width="140" height="70" rx="2" fill="#F0F0F0"/>
                <rect x="210" y="130" width="140" height="70" rx="2" fill="#F0F0F0"/>
                <rect x="50" y="210" width="120" height="6" rx="1" fill="#333"/>
                <rect x="50" y="222" width="100" height="5" rx="1" fill="#666"/>
            </svg>
        `,
        'nyt-editorial': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="30" y="30" fill="#121212" font-size="22" font-weight="bold" font-family="serif">Cheltenham Headlines</text>
                <text x="30" y="55" fill="#666" font-size="11" font-family="serif">By Reporter Name • Jan 19, 2026</text>
                <rect x="30" y="70" width="250" height="6" rx="1" fill="#121212"/>
                <rect x="30" y="84" width="240" height="6" rx="1" fill="#121212"/>
                <rect x="30" y="98" width="245" height="6" rx="1" fill="#121212"/>
                <rect x="30" y="112" width="235" height="6" rx="1" fill="#121212"/>
                <rect x="300" y="30" width="80" height="100" fill="#F0F0F0"/>
                <text x="30" y="145" fill="#666" font-size="9">Georgia body text for comfortable reading</text>
                <rect x="30" y="165" width="340" height="50" rx="2" fill="#FBF3E8"/>
                <text x="45" y="185" fill="#666" font-size="11" font-style="italic" font-family="serif">"Pull quote highlighting key insight"</text>
            </svg>
        `,
        // ============ FIGMA VARIANTS ============
        'figma': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1E1E1E"/>
                <rect x="0" y="0" width="48" height="240" fill="#2C2C2C"/>
                <circle cx="24" cy="30" r="10" fill="#F24E1E"/>
                <circle cx="24" cy="55" r="8" fill="#A259FF"/>
                <circle cx="24" cy="78" r="8" fill="#1ABCFE"/>
                <rect x="48" y="0" width="352" height="32" fill="#2C2C2C"/>
                <text x="60" y="21" fill="#FFF" font-size="11">Design File</text>
                <rect x="65" y="50" width="200" height="170" rx="4" fill="#383838"/>
                <text x="80" y="80" fill="#FFF" font-size="14" font-weight="500">Page Title</text>
                <text x="80" y="100" fill="#B3B3B3" font-size="10">Inter - neutral, doesn't compete</text>
                <rect x="280" y="50" width="100" height="170" rx="4" fill="#2C2C2C"/>
                <text x="290" y="75" fill="#B3B3B3" font-size="9">Properties</text>
                <text x="290" y="95" fill="#FFF" font-size="9">Font: Inter</text>
                <text x="290" y="110" fill="#FFF" font-size="9">Size: 14</text>
            </svg>
        `,
        'figma-var': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1E1E1E"/>
                <text x="30" y="30" fill="#FFF" font-size="11">Variable Font: Inter</text>
                <rect x="30" y="50" width="340" height="60" rx="4" fill="#2C2C2C"/>
                <text x="45" y="75" fill="#FFF" font-size="12" font-weight="100">Weight 100</text>
                <text x="145" y="75" fill="#FFF" font-size="12" font-weight="400">Weight 400</text>
                <text x="245" y="75" fill="#FFF" font-size="12" font-weight="700">Weight 700</text>
                <text x="45" y="95" fill="#B3B3B3" font-size="9">Any value like 450 possible</text>
                <rect x="30" y="125" width="340" height="40" rx="4" fill="#2C2C2C"/>
                <text x="45" y="150" fill="#A259FF" font-size="10">font-variation-settings: 'wght' 450;</text>
                <text x="30" y="195" fill="#B3B3B3" font-size="9">Variable fonts enable smooth weight transitions</text>
                <text x="30" y="215" fill="#B3B3B3" font-size="9">and infinite precision in design tools</text>
            </svg>
        `,
        'figma-tokens': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1E1E1E"/>
                <text x="30" y="30" fill="#FFF" font-size="11">Design Tokens</text>
                <rect x="30" y="45" width="160" height="80" rx="4" fill="#2C2C2C"/>
                <text x="45" y="65" fill="#B3B3B3" font-size="9">Typography</text>
                <text x="45" y="85" fill="#FFF" font-size="9">heading-lg: 32px</text>
                <text x="45" y="100" fill="#FFF" font-size="9">body-md: 14px</text>
                <text x="45" y="115" fill="#FFF" font-size="9">label-sm: 12px</text>
                <rect x="210" y="45" width="160" height="80" rx="4" fill="#2C2C2C"/>
                <text x="225" y="65" fill="#B3B3B3" font-size="9">Usage</text>
                <text x="225" y="85" fill="#1ABCFE" font-size="9">$heading-lg</text>
                <text x="225" y="100" fill="#1ABCFE" font-size="9">$body-md</text>
                <text x="225" y="115" fill="#1ABCFE" font-size="9">$label-sm</text>
                <text x="30" y="160" fill="#B3B3B3" font-size="9">Tokens ensure consistency across components</text>
            </svg>
        `,
        // ============ AIRBNB VARIANTS ============
        'airbnb': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="20" y="20" width="170" height="100" rx="12" fill="#F7F7F7"/>
                <rect x="30" y="30" width="150" height="80" rx="8" fill="#DDDDDD"/>
                <rect x="210" y="20" width="170" height="100" rx="12" fill="#F7F7F7"/>
                <rect x="220" y="30" width="150" height="80" rx="8" fill="#DDDDDD"/>
                <text x="20" y="140" fill="#222222" font-size="13" font-weight="600">Modern Loft Downtown</text>
                <text x="20" y="158" fill="#717171" font-size="10">2 beds · 1 bath · WiFi</text>
                <text x="20" y="180" fill="#222222" font-size="12" font-weight="600">$125</text>
                <text x="52" y="180" fill="#717171" font-size="10">night</text>
                <text x="100" y="180" fill="#222222" font-size="10">★ 4.92</text>
                <text x="210" y="140" fill="#222222" font-size="13" font-weight="600">Cozy Beach House</text>
                <text x="210" y="158" fill="#717171" font-size="10">3 beds · 2 bath</text>
            </svg>
        `,
        'airbnb-resp': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="20" y="20" width="160" height="90" rx="4" fill="#F7F7F7"/>
                <text x="30" y="45" fill="#222" font-size="9" font-weight="600">Desktop</text>
                <text x="30" y="65" fill="#222" font-size="14" font-weight="600">48px headlines</text>
                <text x="30" y="85" fill="#717171" font-size="8">Cards in grid</text>
                <rect x="200" y="20" width="80" height="90" rx="4" fill="#F7F7F7"/>
                <text x="210" y="45" fill="#222" font-size="8" font-weight="600">Mobile</text>
                <text x="210" y="62" fill="#222" font-size="10" font-weight="600">24px</text>
                <text x="210" y="78" fill="#717171" font-size="7">Full width</text>
                <rect x="300" y="20" width="80" height="90" rx="4" fill="#FF5A5F" fill-opacity="0.1"/>
                <text x="310" y="50" fill="#FF5A5F" font-size="8">Search UI</text>
                <text x="310" y="70" fill="#FF5A5F" font-size="7">restructures</text>
                <text x="30" y="140" fill="#717171" font-size="9">Headlines shrink, body text stays readable (16-17px)</text>
            </svg>
        `,
        'airbnb-kern': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="200" y="60" fill="#FF5A5F" font-size="32" font-weight="700" text-anchor="middle" letter-spacing="-1">airbnb</text>
                <line x1="80" y1="75" x2="320" y2="75" stroke="#E0E0E0"/>
                <text x="30" y="100" fill="#717171" font-size="9">Custom wordmark kerning:</text>
                <rect x="30" y="115" width="340" height="50" rx="4" fill="#F7F7F7"/>
                <text x="45" y="140" fill="#222" font-size="11">'a' and 'i' - adjusted spacing</text>
                <text x="45" y="155" fill="#222" font-size="11">'r' and 'b' - optically balanced</text>
                <text x="30" y="195" fill="#717171" font-size="9">Consistent visual rhythm despite different letter shapes</text>
            </svg>
        `,
        'netflix-kern': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#000000"/>
                <text x="200" y="80" fill="#E50914" font-size="42" font-weight="700" text-anchor="middle" letter-spacing="-3">NETFLIX</text>
                <line x1="60" y1="100" x2="340" y2="100" stroke="#333"/>
                <text x="30" y="130" fill="#999" font-size="9">Custom kerning analysis:</text>
                <rect x="30" y="145" width="340" height="60" rx="4" fill="#141414"/>
                <text x="45" y="170" fill="#FFF" font-size="10">Very tight 'NE' pair creates bold connection</text>
                <text x="45" y="190" fill="#FFF" font-size="10">Balanced 'TFL' sequence maintains rhythm</text>
                <text x="30" y="230" fill="#999" font-size="9">Tight, custom kerning creates bold, connected feel</text>
            </svg>
        `,
        'youtube-kern': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="120" y="40" width="60" height="40" rx="8" fill="#FF0000"/>
                <polygon points="142,52 142,72 158,62" fill="#FFF"/>
                <text x="190" y="70" fill="#282828" font-size="24" font-weight="700" letter-spacing="-1">YouTube</text>
                <line x1="60" y1="95" x2="340" y2="95" stroke="#E0E0E0"/>
                <text x="30" y="125" fill="#606060" font-size="9">Kerning at word join:</text>
                <rect x="30" y="140" width="340" height="60" rx="4" fill="#F9F9F9"/>
                <text x="45" y="165" fill="#282828" font-size="10">'Tu' pair carefully adjusted</text>
                <text x="45" y="185" fill="#282828" font-size="10">Optical balance where 'You' meets 'Tube'</text>
                <text x="30" y="225" fill="#606060" font-size="9">Consistent letter spacing throughout wordmark</text>
            </svg>
        `,
        'airbnb-i18n': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="30" y="30" fill="#222" font-size="11" font-weight="600">Internationalization</text>
                <rect x="30" y="45" width="160" height="50" rx="4" fill="#F7F7F7"/>
                <text x="45" y="65" fill="#222" font-size="10">English</text>
                <text x="45" y="82" fill="#717171" font-size="9">Modern Loft</text>
                <rect x="210" y="45" width="160" height="50" rx="4" fill="#F7F7F7"/>
                <text x="225" y="65" fill="#222" font-size="10">Deutsch</text>
                <text x="225" y="82" fill="#717171" font-size="9">Modernes Loft (30% longer)</text>
                <rect x="30" y="110" width="160" height="50" rx="4" fill="#F7F7F7"/>
                <text x="45" y="130" fill="#222" font-size="10">日本語</text>
                <text x="45" y="147" fill="#717171" font-size="9">モダンロフト</text>
                <rect x="210" y="110" width="160" height="50" rx="4" fill="#F7F7F7"/>
                <text x="225" y="130" fill="#222" font-size="10">العربية</text>
                <text x="345" y="147" fill="#717171" font-size="9" text-anchor="end">RTL support</text>
                <text x="30" y="195" fill="#717171" font-size="9">Flexible layouts accommodate text expansion</text>
            </svg>
        `,
        // ============ NOTION VARIANTS ============
        'notion': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#191919"/>
                <rect x="0" y="0" width="60" height="240" fill="#202020"/>
                <text x="15" y="30" fill="#9B9A97" font-size="8">Workspace</text>
                <rect x="10" y="40" width="40" height="6" rx="1" fill="#4A4A4A"/>
                <rect x="10" y="52" width="35" height="6" rx="1" fill="#4A4A4A"/>
                <rect x="80" y="30" width="24" height="24" rx="4" fill="#2F2F2F"/>
                <text x="88" y="47" fill="#9B9A97" font-size="12">📄</text>
                <text x="115" y="47" fill="#EDEDED" font-size="18" font-weight="600">Project Brief</text>
                <rect x="80" y="70" width="280" height="12" rx="2" fill="#9B9A97"/>
                <rect x="80" y="100" width="280" height="7" rx="1" fill="#4A4A4A"/>
                <rect x="80" y="115" width="260" height="7" rx="1" fill="#4A4A4A"/>
                <rect x="80" y="130" width="270" height="7" rx="1" fill="#4A4A4A"/>
                <rect x="80" y="160" width="280" height="7" rx="1" fill="#4A4A4A"/>
                <rect x="80" y="175" width="250" height="7" rx="1" fill="#4A4A4A"/>
            </svg>
        `,
        'notion-leading': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#191919"/>
                <text x="30" y="35" fill="#EDEDED" font-size="22" font-weight="600">Heading</text>
                <text x="150" y="37" fill="#9B9A97" font-size="8">line-height: 1.25</text>
                <rect x="30" y="55" width="340" height="6" rx="1" fill="#4A4A4A"/>
                <rect x="30" y="73" width="320" height="6" rx="1" fill="#4A4A4A"/>
                <rect x="30" y="91" width="330" height="6" rx="1" fill="#4A4A4A"/>
                <text x="300" y="80" fill="#9B9A97" font-size="8">1.6 leading</text>
                <rect x="30" y="120" width="340" height="60" rx="4" fill="#2F2F2F"/>
                <text x="40" y="140" fill="#9B9A97" font-size="9">Database Table</text>
                <rect x="40" y="150" width="80" height="6" rx="1" fill="#4A4A4A"/>
                <rect x="130" y="150" width="60" height="6" rx="1" fill="#4A4A4A"/>
                <rect x="200" y="150" width="70" height="6" rx="1" fill="#4A4A4A"/>
                <text x="320" y="165" fill="#9B9A97" font-size="8">1.3</text>
            </svg>
        `,
        'notion-color': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#191919"/>
                <text x="30" y="30" fill="#EDEDED" font-size="11">Text Color Hierarchy</text>
                <rect x="30" y="50" width="160" height="70" rx="4" fill="#202020"/>
                <text x="45" y="75" fill="#EDEDED" font-size="11">Primary #EDEDED</text>
                <text x="45" y="95" fill="#9B9A97" font-size="11">Secondary #9B9A97</text>
                <text x="45" y="115" fill="#4A4A4A" font-size="11">Tertiary #4A4A4A</text>
                <rect x="210" y="50" width="160" height="70" rx="4" fill="#202020"/>
                <text x="225" y="75" fill="#EB5757" font-size="11">Red highlight</text>
                <text x="225" y="95" fill="#2F80ED" font-size="11">Blue link</text>
                <text x="225" y="115" fill="#27AE60" font-size="11">Green success</text>
                <text x="30" y="155" fill="#9B9A97" font-size="9">Muted colors calibrated to pass 4.5:1 contrast</text>
                <text x="30" y="175" fill="#9B9A97" font-size="9">while maintaining minimal aesthetic</text>
            </svg>
        `,
        'notion-app': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#191919"/>
                <rect x="0" y="0" width="180" height="240" fill="#202020"/>
                <text x="15" y="25" fill="#EDEDED" font-size="10" font-weight="500">Workspace</text>
                <rect x="15" y="40" width="150" height="8" rx="1" fill="#4A4A4A"/>
                <rect x="15" y="55" width="130" height="8" rx="1" fill="#4A4A4A"/>
                <rect x="15" y="70" width="140" height="8" rx="1" fill="#9B9A97"/>
                <rect x="15" y="95" width="150" height="8" rx="1" fill="#4A4A4A"/>
                <rect x="200" y="30" width="180" height="180" rx="4" fill="#2F2F2F"/>
                <text x="215" y="55" fill="#EDEDED" font-size="14" font-weight="500">Page Content</text>
                <rect x="215" y="70" width="150" height="6" rx="1" fill="#4A4A4A"/>
                <rect x="215" y="85" width="140" height="6" rx="1" fill="#4A4A4A"/>
                <text x="30" y="220" fill="#9B9A97" font-size="8">Consistent typography patterns throughout</text>
            </svg>
        `,
        // ============ LINEAR VARIANTS ============
        'linear': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A0A0A"/>
                <rect x="0" y="0" width="60" height="240" fill="#111"/>
                <circle cx="30" cy="30" r="8" fill="#5E6AD2"/>
                <rect x="15" y="50" width="30" height="4" rx="1" fill="#333"/>
                <rect x="15" y="60" width="30" height="4" rx="1" fill="#333"/>
                <text x="80" y="30" fill="#EDEDED" font-size="12" font-weight="600">Issues</text>
                <rect x="80" y="50" width="300" height="50" rx="6" fill="#1A1A1A"/>
                <circle cx="100" cy="75" r="8" fill="#5E6AD2"/>
                <text x="118" y="70" fill="#EDEDED" font-size="11" font-weight="500">Add user authentication</text>
                <text x="118" y="85" fill="#5C5C5C" font-size="9">ENG-142 · High priority</text>
                <rect x="320" y="65" width="45" height="18" rx="4" fill="#5E6AD2" fill-opacity="0.2"/>
                <text x="330" y="77" fill="#5E6AD2" font-size="8">In Progress</text>
                <rect x="80" y="110" width="300" height="50" rx="6" fill="#1A1A1A"/>
                <circle cx="100" cy="135" r="8" fill="#F2C94C"/>
                <text x="118" y="130" fill="#EDEDED" font-size="11" font-weight="500">Fix dashboard loading</text>
                <text x="118" y="145" fill="#5C5C5C" font-size="9">ENG-143 · Medium</text>
            </svg>
        `,
        'linear-weight': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A0A0A"/>
                <text x="30" y="35" fill="#EDEDED" font-size="14" font-weight="600">Project Alpha</text>
                <text x="150" y="37" fill="#5E6AD2" font-size="8">semibold (600)</text>
                <text x="30" y="60" fill="#5C5C5C" font-size="10">Building the next generation platform</text>
                <text x="250" y="62" fill="#5E6AD2" font-size="8">regular (400)</text>
                <rect x="30" y="80" width="340" height="1" fill="#1A1A1A"/>
                <rect x="30" y="100" width="340" height="45" rx="4" fill="#1A1A1A"/>
                <text x="45" y="120" fill="#EDEDED" font-size="11" font-weight="700">Key Feature</text>
                <text x="140" y="122" fill="#5E6AD2" font-size="8">bold for emphasis</text>
                <text x="45" y="135" fill="#5C5C5C" font-size="9">Description text in regular weight</text>
                <text x="30" y="175" fill="#5C5C5C" font-size="9">Weight creates hierarchy without size changes</text>
            </svg>
        `,
        'linear-color': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A0A0A"/>
                <text x="30" y="30" fill="#EDEDED" font-size="11">Color Hierarchy</text>
                <rect x="30" y="45" width="100" height="30" rx="4" fill="#1A1A1A"/>
                <text x="45" y="65" fill="#EDEDED" font-size="10">#EDEDED</text>
                <rect x="145" y="45" width="100" height="30" rx="4" fill="#1A1A1A"/>
                <text x="160" y="65" fill="#A1A1A1" font-size="10">#A1A1A1</text>
                <rect x="260" y="45" width="100" height="30" rx="4" fill="#1A1A1A"/>
                <text x="275" y="65" fill="#5C5C5C" font-size="10">#5C5C5C</text>
                <text x="30" y="105" fill="#5C5C5C" font-size="9">Status colors:</text>
                <circle cx="45" cy="125" r="8" fill="#5E6AD2"/>
                <text x="60" y="128" fill="#5E6AD2" font-size="9">In Progress</text>
                <circle cx="155" cy="125" r="8" fill="#F2C94C"/>
                <text x="170" y="128" fill="#F2C94C" font-size="9">Review</text>
                <circle cx="250" cy="125" r="8" fill="#27AE60"/>
                <text x="265" y="128" fill="#27AE60" font-size="9">Done</text>
                <text x="30" y="170" fill="#5C5C5C" font-size="9">All colors pass WCAG AA on dark background</text>
            </svg>
        `,
        'linear-anim': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A0A0A"/>
                <text x="30" y="30" fill="#EDEDED" font-size="11">State Transitions</text>
                <rect x="30" y="50" width="340" height="40" rx="4" fill="#1A1A1A"/>
                <text x="45" y="70" fill="#5C5C5C" font-size="9">Status change: 150ms ease</text>
                <rect x="280" y="60" width="70" height="20" rx="4" fill="#5E6AD2" fill-opacity="0.3"/>
                <text x="293" y="73" fill="#5E6AD2" font-size="8">Todo → Done</text>
                <rect x="30" y="110" width="340" height="40" rx="4" fill="#1A1A1A"/>
                <text x="45" y="130" fill="#5C5C5C" font-size="9">Hover: opacity transition</text>
                <text x="280" y="132" fill="#EDEDED" font-size="9" opacity="0.5">0.5 → 1.0</text>
                <text x="30" y="180" fill="#5C5C5C" font-size="9">Smooth transitions make updates feel responsive</text>
                <text x="30" y="200" fill="#5C5C5C" font-size="9">without distracting from content</text>
            </svg>
        `,
        // ============ MATERIAL DESIGN VARIANTS ============
        'material': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#121212"/>
                <rect x="0" y="0" width="400" height="50" fill="#1F1F1F"/>
                <text x="20" y="32" fill="#E0E0E0" font-size="14" font-weight="500">Material Design</text>
                <text x="30" y="80" fill="#FFFFFF" font-size="32" font-weight="400">Display Large</text>
                <text x="30" y="110" fill="#E0E0E0" font-size="20" font-weight="500">Headline Medium</text>
                <text x="30" y="135" fill="#BDBDBD" font-size="14">Body Large - comfortable reading</text>
                <text x="30" y="155" fill="#9E9E9E" font-size="12">Body Medium</text>
                <text x="30" y="175" fill="#757575" font-size="11" letter-spacing="1">LABEL SMALL</text>
                <rect x="280" y="70" width="100" height="130" rx="8" fill="#BB86FC" fill-opacity="0.2"/>
                <text x="300" y="140" fill="#BB86FC" font-size="10">1.25 ratio</text>
            </svg>
        `,
        'material-sys': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#121212"/>
                <text x="30" y="30" fill="#E0E0E0" font-size="11">Material Type System</text>
                <rect x="30" y="45" width="160" height="100" rx="4" fill="#1F1F1F"/>
                <text x="45" y="65" fill="#757575" font-size="8">Display</text>
                <text x="45" y="85" fill="#FFF" font-size="16">57px / 64px</text>
                <text x="45" y="105" fill="#757575" font-size="8">Headline</text>
                <text x="45" y="120" fill="#FFF" font-size="12">32px / 40px</text>
                <text x="45" y="135" fill="#757575" font-size="8">Body</text>
                <rect x="210" y="45" width="160" height="100" rx="4" fill="#1F1F1F"/>
                <text x="225" y="65" fill="#757575" font-size="8">13 text styles</text>
                <text x="225" y="85" fill="#BB86FC" font-size="9">Display: L, M, S</text>
                <text x="225" y="100" fill="#BB86FC" font-size="9">Headline: L, M, S</text>
                <text x="225" y="115" fill="#BB86FC" font-size="9">Body: L, M, S</text>
                <text x="225" y="130" fill="#BB86FC" font-size="9">Label: L, M, S</text>
                <text x="30" y="175" fill="#757575" font-size="9">Systematic approach covers all use cases</text>
            </svg>
        `,
        // ============ TAILWIND VARIANTS ============
        'tailwind': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0F172A"/>
                <text x="30" y="35" fill="#38BDF8" font-size="12" font-weight="600">tailwindcss</text>
                <text x="30" y="70" fill="#F8FAFC" font-size="9">Font Size Scale:</text>
                <rect x="30" y="85" width="340" height="80" rx="4" fill="#1E293B"/>
                <text x="45" y="105" fill="#94A3B8" font-size="8">text-xs</text><text x="100" y="105" fill="#F8FAFC" font-size="8">12px</text>
                <text x="45" y="120" fill="#94A3B8" font-size="9">text-sm</text><text x="100" y="120" fill="#F8FAFC" font-size="9">14px</text>
                <text x="45" y="137" fill="#94A3B8" font-size="10">text-base</text><text x="110" y="137" fill="#F8FAFC" font-size="10">16px</text>
                <text x="45" y="155" fill="#94A3B8" font-size="12">text-lg</text><text x="100" y="155" fill="#F8FAFC" font-size="12">18px</text>
                <text x="200" y="105" fill="#94A3B8" font-size="14">text-xl</text><text x="260" y="105" fill="#F8FAFC" font-size="10">20px</text>
                <text x="200" y="125" fill="#94A3B8" font-size="16">text-2xl</text><text x="275" y="125" fill="#F8FAFC" font-size="10">24px</text>
                <text x="200" y="150" fill="#94A3B8" font-size="20">text-3xl</text><text x="290" y="150" fill="#F8FAFC" font-size="10">30px</text>
                <text x="30" y="195" fill="#94A3B8" font-size="9">9 predefined sizes with clear naming</text>
            </svg>
        `,
        'tailwind-sys': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0F172A"/>
                <text x="30" y="30" fill="#38BDF8" font-size="11">Tailwind Typography Plugin</text>
                <rect x="30" y="45" width="340" height="100" rx="4" fill="#1E293B"/>
                <text x="45" y="70" fill="#F8FAFC" font-size="16" font-weight="600">Prose Defaults</text>
                <text x="45" y="95" fill="#94A3B8" font-size="10">Optimized line-height and spacing</text>
                <text x="45" y="115" fill="#94A3B8" font-size="10">for long-form content reading</text>
                <text x="45" y="135" fill="#64748B" font-size="9">prose-lg • prose-xl • prose-2xl</text>
                <text x="30" y="175" fill="#94A3B8" font-size="9">Customizable scale with semantic classes</text>
                <text x="30" y="195" fill="#38BDF8" font-size="9">@tailwindcss/typography</text>
            </svg>
        `,
        // ============ CARBON VARIANTS ============
        'carbon': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#161616"/>
                <rect x="0" y="0" width="400" height="40" fill="#262626"/>
                <text x="20" y="26" fill="#F4F4F4" font-size="11" font-weight="500">IBM Carbon</text>
                <text x="30" y="70" fill="#F4F4F4" font-size="9">Type Scale Comparison:</text>
                <rect x="30" y="85" width="160" height="100" rx="4" fill="#262626"/>
                <text x="45" y="105" fill="#78A9FF" font-size="9">Expressive (1.25)</text>
                <text x="45" y="130" fill="#F4F4F4" font-size="20">Display</text>
                <text x="45" y="155" fill="#C6C6C6" font-size="12">Heading</text>
                <text x="45" y="172" fill="#8D8D8D" font-size="10">Body</text>
                <rect x="210" y="85" width="160" height="100" rx="4" fill="#262626"/>
                <text x="225" y="105" fill="#78A9FF" font-size="9">Productive (1.125)</text>
                <text x="225" y="128" fill="#F4F4F4" font-size="14">Display</text>
                <text x="225" y="148" fill="#C6C6C6" font-size="11">Heading</text>
                <text x="225" y="168" fill="#8D8D8D" font-size="10">Body</text>
                <text x="30" y="215" fill="#8D8D8D" font-size="9">Two scales for marketing vs. dense UIs</text>
            </svg>
        `,
        'carbon-sys': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#161616"/>
                <text x="30" y="30" fill="#F4F4F4" font-size="11">Carbon Type System</text>
                <rect x="30" y="45" width="340" height="70" rx="4" fill="#262626"/>
                <text x="45" y="70" fill="#78A9FF" font-size="9">Productive</text>
                <text x="45" y="90" fill="#C6C6C6" font-size="9">Tight scale for data-dense interfaces</text>
                <text x="45" y="105" fill="#8D8D8D" font-size="8">Dashboards, tables, forms</text>
                <rect x="30" y="125" width="340" height="70" rx="4" fill="#262626"/>
                <text x="45" y="150" fill="#78A9FF" font-size="9">Expressive</text>
                <text x="45" y="170" fill="#C6C6C6" font-size="9">Open scale for marketing impact</text>
                <text x="45" y="185" fill="#8D8D8D" font-size="8">Landing pages, promotional content</text>
                <text x="30" y="220" fill="#8D8D8D" font-size="9">Both scales share the same base tokens</text>
            </svg>
        `,
        // ============ SUBSTACK VARIANTS ============
        'substack': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="100" y="20" width="200" height="200" fill="#FAFAFA" stroke="#E0E0E0" stroke-dasharray="4"/>
                <text x="200" y="55" fill="#FF6719" font-size="14" font-weight="600" text-anchor="middle">Newsletter Title</text>
                <text x="200" y="80" fill="#666" font-size="10" text-anchor="middle">By Author Name</text>
                <rect x="120" y="100" width="160" height="6" rx="1" fill="#333"/>
                <rect x="120" y="115" width="150" height="6" rx="1" fill="#333"/>
                <rect x="120" y="130" width="155" height="6" rx="1" fill="#333"/>
                <rect x="120" y="145" width="145" height="6" rx="1" fill="#333"/>
                <text x="200" y="185" fill="#999" font-size="8" text-anchor="middle">~55 characters per line</text>
                <text x="200" y="200" fill="#999" font-size="8" text-anchor="middle">600px centered column</text>
            </svg>
        `,
        'substack-ed': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="80" y="20" width="240" height="200" fill="#FAFAFA"/>
                <text x="200" y="55" fill="#333" font-size="18" font-weight="600" text-anchor="middle">Editorial Style</text>
                <text x="200" y="80" fill="#666" font-size="10" text-anchor="middle">Optimized for newsletter reading</text>
                <rect x="100" y="100" width="200" height="6" rx="1" fill="#333"/>
                <rect x="100" y="118" width="190" height="6" rx="1" fill="#333"/>
                <rect x="100" y="136" width="195" height="6" rx="1" fill="#333"/>
                <text x="320" y="115" fill="#FF6719" font-size="7">18px body</text>
                <text x="320" y="130" fill="#FF6719" font-size="7">1.7 leading</text>
                <text x="100" y="180" fill="#999" font-size="8">Long-form optimized: large text, generous spacing</text>
            </svg>
        `,
        // ============ SPOTIFY VARIANTS ============
        'spotify': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#121212"/>
                <rect x="0" y="0" width="60" height="240" fill="#000"/>
                <circle cx="30" cy="30" r="12" fill="#1DB954"/>
                <rect x="80" y="20" width="300" height="40" rx="4" fill="#282828"/>
                <text x="95" y="45" fill="#FFF" font-size="11">Search</text>
                <text x="80" y="90" fill="#FFF" font-size="16" font-weight="700">Good Morning</text>
                <rect x="80" y="110" width="140" height="50" rx="4" fill="#282828"/>
                <text x="95" y="140" fill="#FFF" font-size="11" font-weight="700">Album Title</text>
                <rect x="240" y="110" width="140" height="50" rx="4" fill="#282828"/>
                <text x="255" y="140" fill="#FFF" font-size="11" font-weight="700">Playlist</text>
                <text x="80" y="195" fill="#B3B3B3" font-size="9">Bold (700) for titles, medium for nav, regular for metadata</text>
            </svg>
        `,
        'spotify-mobile': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#121212"/>
                <rect x="140" y="20" width="120" height="200" rx="8" fill="#000"/>
                <text x="200" y="55" fill="#FFF" font-size="10" font-weight="700" text-anchor="middle">Now Playing</text>
                <rect x="160" y="70" width="80" height="80" rx="4" fill="#282828"/>
                <text x="200" y="170" fill="#FFF" font-size="9" font-weight="700" text-anchor="middle">Song Title</text>
                <text x="200" y="185" fill="#B3B3B3" font-size="7" text-anchor="middle">Artist Name</text>
                <rect x="160" y="195" width="80" height="4" rx="2" fill="#404040"/>
                <rect x="160" y="195" width="30" height="4" rx="2" fill="#1DB954"/>
                <text x="30" y="100" fill="#B3B3B3" font-size="9">Large touch</text>
                <text x="30" y="115" fill="#B3B3B3" font-size="9">targets</text>
                <text x="30" y="145" fill="#B3B3B3" font-size="9">High contrast</text>
                <text x="30" y="175" fill="#B3B3B3" font-size="9">Scannable</text>
            </svg>
        `,
        // ============ SLACK VARIANTS ============
        'slack': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1A1D21"/>
                <rect x="0" y="0" width="70" height="240" fill="#19171D"/>
                <circle cx="35" cy="30" r="12" fill="#611f69"/>
                <rect x="15" y="55" width="40" height="8" rx="2" fill="#350D36"/>
                <rect x="15" y="70" width="40" height="8" rx="2" fill="#350D36"/>
                <rect x="70" y="0" width="120" height="240" fill="#222529"/>
                <text x="85" y="30" fill="#FFF" font-size="11" font-weight="700">Channels</text>
                <text x="85" y="55" fill="#ABABAD" font-size="10"># general</text>
                <text x="85" y="75" fill="#FFF" font-size="10" font-weight="600"># design</text>
                <text x="85" y="95" fill="#ABABAD" font-size="10"># random</text>
                <rect x="200" y="20" width="180" height="200" fill="#1A1D21"/>
                <text x="210" y="45" fill="#FFF" font-size="11" font-weight="700">Sarah</text>
                <text x="250" y="45" fill="#ABABAD" font-size="9">10:30 AM</text>
                <text x="210" y="65" fill="#D1D2D3" font-size="10">Here's the latest update</text>
            </svg>
        `,
        'slack-dark': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1A1D21"/>
                <text x="30" y="30" fill="#FFF" font-size="11">Dark Mode Adjustments</text>
                <rect x="30" y="50" width="160" height="80" rx="4" fill="#222529"/>
                <text x="45" y="75" fill="#E8E8E8" font-size="10">Text: #E8E8E8</text>
                <text x="45" y="95" fill="#ABABAD" font-size="10">Muted: #ABABAD</text>
                <text x="45" y="115" fill="#616061" font-size="10">Disabled: #616061</text>
                <rect x="210" y="50" width="160" height="80" rx="4" fill="#222529"/>
                <text x="225" y="70" fill="#ABABAD" font-size="9">Reduced weight</text>
                <text x="225" y="90" fill="#E8E8E8" font-size="10" font-weight="400">Not bold white</text>
                <text x="225" y="110" fill="#ABABAD" font-size="9">Softer on eyes</text>
                <text x="30" y="160" fill="#ABABAD" font-size="9">Adjusted hierarchy maintains readability</text>
                <text x="30" y="180" fill="#ABABAD" font-size="9">without harsh white-on-black contrast</text>
            </svg>
        `,
        'slack-app': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1A1D21"/>
                <rect x="0" y="0" width="200" height="240" fill="#222529"/>
                <text x="15" y="30" fill="#FFF" font-size="11" font-weight="700">Workspace</text>
                <rect x="15" y="45" width="170" height="30" rx="4" fill="#350D36"/>
                <text x="25" y="65" fill="#FFF" font-size="9"># channel-name</text>
                <rect x="15" y="85" width="170" height="25" rx="4" fill="#1A1D21"/>
                <text x="25" y="102" fill="#ABABAD" font-size="9"># another-channel</text>
                <rect x="210" y="20" width="170" height="200" fill="#1A1D21"/>
                <text x="220" y="45" fill="#FFF" font-size="10" font-weight="700">Messages</text>
                <rect x="220" y="60" width="150" height="40" rx="4" fill="#222529"/>
                <text x="230" y="80" fill="#D1D2D3" font-size="9">Consistent patterns</text>
                <text x="230" y="92" fill="#ABABAD" font-size="8">throughout the app</text>
            </svg>
        `,
        // ============ SQUARESPACE VARIANTS ============
        'squarespace': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="200" y="30" fill="#111" font-size="9" letter-spacing="3" text-anchor="middle">SQUARESPACE</text>
                <text x="200" y="100" fill="#111" font-size="28" font-weight="300" text-anchor="middle">Design with style</text>
                <text x="200" y="130" fill="#767676" font-size="11" text-anchor="middle">Create a beautiful website</text>
                <rect x="150" y="150" width="100" height="36" rx="0" fill="#111"/>
                <text x="200" y="173" fill="#FFF" font-size="10" letter-spacing="1" text-anchor="middle">START</text>
                <text x="30" y="220" fill="#767676" font-size="8">Uppercase + tracking = signature brand style</text>
            </svg>
        `,
        'squarespace-pair': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="30" y="30" fill="#111" font-size="11">Template Pairings</text>
                <rect x="30" y="50" width="160" height="80" rx="4" fill="#F5F5F5"/>
                <text x="110" y="80" fill="#111" font-size="14" font-family="serif" text-anchor="middle">Elegant Serif</text>
                <text x="110" y="100" fill="#767676" font-size="9" text-anchor="middle" letter-spacing="2">MINIMAL SANS</text>
                <rect x="210" y="50" width="160" height="80" rx="4" fill="#F5F5F5"/>
                <text x="290" y="80" fill="#111" font-size="14" font-weight="700" text-anchor="middle">Bold Sans</text>
                <text x="290" y="100" fill="#767676" font-size="9" text-anchor="middle">Light body text</text>
                <text x="30" y="160" fill="#767676" font-size="9">Contrasting pairs create clear hierarchy</text>
                <text x="30" y="180" fill="#767676" font-size="9">Each template demonstrates different moods</text>
            </svg>
        `,
        // ============ ADDITIONAL TOOLS & PLATFORMS ============
        'utopia': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1A1A2E"/>
                <text x="30" y="35" fill="#E94560" font-size="14" font-weight="600">Utopia.fyi</text>
                <text x="30" y="60" fill="#FFF" font-size="10">Fluid Type Scale Generator</text>
                <rect x="30" y="80" width="340" height="80" rx="4" fill="#16213E"/>
                <text x="45" y="105" fill="#E94560" font-size="9">Min: 320px → 16px</text>
                <text x="45" y="125" fill="#E94560" font-size="9">Max: 1240px → 20px</text>
                <line x1="200" y1="95" x2="200" y2="140" stroke="#E94560" stroke-dasharray="4"/>
                <text x="210" y="120" fill="#FFF" font-size="9">Smooth interpolation</text>
                <text x="30" y="190" fill="#A0A0A0" font-size="9">clamp(1rem, 0.5rem + 2vw, 1.25rem)</text>
            </svg>
        `,
        'csstricks': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1D1F21"/>
                <text x="30" y="35" fill="#E18728" font-size="14" font-weight="600">CSS-Tricks</text>
                <text x="30" y="65" fill="#FFF" font-size="18" font-weight="600">Fluid Typography</text>
                <rect x="30" y="85" width="340" height="6" rx="1" fill="#C5C5C5"/>
                <rect x="30" y="100" width="320" height="6" rx="1" fill="#C5C5C5"/>
                <rect x="30" y="115" width="330" height="6" rx="1" fill="#C5C5C5"/>
                <rect x="30" y="145" width="340" height="50" rx="4" fill="#282A2E"/>
                <text x="45" y="170" fill="#E18728" font-family="monospace" font-size="9">font-size: clamp(1rem, 2vw, 2rem);</text>
                <text x="30" y="220" fill="#888" font-size="9">Articles use fluid typography - resize to see</text>
            </svg>
        `,
        'csstricks-perf': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1D1F21"/>
                <text x="30" y="30" fill="#E18728" font-size="11">Font Performance</text>
                <rect x="30" y="50" width="340" height="60" rx="4" fill="#282A2E"/>
                <text x="45" y="75" fill="#FFF" font-size="10">rel="preload" as="font"</text>
                <text x="45" y="95" fill="#888" font-size="9">Critical fonts loaded first</text>
                <rect x="30" y="125" width="340" height="60" rx="4" fill="#282A2E"/>
                <text x="45" y="150" fill="#FFF" font-size="10">font-display: swap</text>
                <text x="45" y="170" fill="#888" font-size="9">Show fallback immediately, swap when ready</text>
                <text x="30" y="215" fill="#888" font-size="9">Subset to Latin for smaller file size</text>
            </svg>
        `,
        'everylayout': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#232946"/>
                <text x="30" y="35" fill="#FFFFFE" font-size="14" font-weight="600">Every Layout</text>
                <text x="30" y="60" fill="#B8C1EC" font-size="10">Intrinsic Design Principles</text>
                <rect x="30" y="80" width="340" height="100" rx="4" fill="#121629"/>
                <text x="45" y="105" fill="#EEBBC3" font-size="10">Fluid everything:</text>
                <text x="45" y="130" fill="#FFFFFE" font-size="9">• No fixed breakpoints</text>
                <text x="45" y="150" fill="#FFFFFE" font-size="9">• Intrinsic sizing with clamp()</text>
                <text x="45" y="170" fill="#FFFFFE" font-size="9">• Content determines layout</text>
                <text x="30" y="210" fill="#B8C1EC" font-size="9">Works at any viewport size</text>
            </svg>
        `,
        // ============ DESIGN SYSTEMS ============
        'atlassian': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0052CC"/>
                <text x="30" y="35" fill="#FFF" font-size="14" font-weight="600">Atlassian Design</text>
                <rect x="30" y="55" width="340" height="80" rx="4" fill="#0747A6"/>
                <text x="45" y="80" fill="#B3D4FF" font-size="9">Visual Tokens</text>
                <text x="45" y="100" fill="#FFF" font-size="10">heading.medium: 20px / 600</text>
                <text x="45" y="118" fill="#FFF" font-size="10">body.default: 14px / 400</text>
                <rect x="30" y="150" width="340" height="50" rx="4" fill="#0747A6"/>
                <text x="45" y="175" fill="#B3D4FF" font-size="9">Voice Guidelines</text>
                <text x="45" y="190" fill="#FFF" font-size="9">Tone varies by context and urgency</text>
            </svg>
        `,
        'polaris': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#F6F6F7"/>
                <text x="30" y="35" fill="#202223" font-size="14" font-weight="600">Shopify Polaris</text>
                <rect x="30" y="55" width="160" height="80" rx="4" fill="#FFF" stroke="#E1E3E5"/>
                <text x="45" y="80" fill="#6D7175" font-size="9">Text Component</text>
                <text x="45" y="100" fill="#202223" font-size="11">DisplayLarge</text>
                <text x="45" y="115" fill="#202223" font-size="10">HeadingMd</text>
                <text x="45" y="128" fill="#6D7175" font-size="9">BodyMd</text>
                <rect x="210" y="55" width="160" height="80" rx="4" fill="#FFF" stroke="#E1E3E5"/>
                <text x="225" y="80" fill="#6D7175" font-size="9">A11y</text>
                <text x="225" y="100" fill="#202223" font-size="9">AA contrast required</text>
                <text x="225" y="118" fill="#202223" font-size="9">200% zoom support</text>
                <text x="30" y="170" fill="#6D7175" font-size="9">Usage guidelines with code examples</text>
            </svg>
        `,
        'vercel-sys': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#000"/>
                <text x="30" y="35" fill="#FFF" font-size="14" font-weight="600">Vercel Design</text>
                <text x="30" y="60" fill="#888" font-size="10">Minimal Type System - 6 Styles</text>
                <rect x="30" y="80" width="160" height="120" rx="4" fill="#111"/>
                <text x="45" y="105" fill="#FFF" font-size="16" font-weight="600">Display</text>
                <text x="45" y="125" fill="#FFF" font-size="13" font-weight="500">Heading</text>
                <text x="45" y="142" fill="#FFF" font-size="11">Body</text>
                <text x="45" y="158" fill="#888" font-size="10">Label</text>
                <text x="45" y="172" fill="#666" font-size="9">Caption</text>
                <text x="45" y="188" fill="#FFF" font-size="10" font-family="monospace">Code</text>
                <rect x="210" y="80" width="160" height="120" rx="4" fill="#111"/>
                <text x="225" y="105" fill="#888" font-size="9">That's it.</text>
                <text x="225" y="130" fill="#888" font-size="9">6 styles cover</text>
                <text x="225" y="150" fill="#888" font-size="9">all product and</text>
                <text x="225" y="170" fill="#888" font-size="9">marketing needs.</text>
            </svg>
        `,
        'primer': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0D1117"/>
                <text x="30" y="35" fill="#FFF" font-size="14" font-weight="600">GitHub Primer</text>
                <text x="30" y="55" fill="#8B949E" font-size="10">Open Source Design System</text>
                <rect x="30" y="75" width="160" height="70" rx="4" fill="#161B22"/>
                <text x="45" y="95" fill="#8B949E" font-size="9">Primitive Tokens</text>
                <text x="45" y="115" fill="#C9D1D9" font-size="9">font-size-1: 12px</text>
                <text x="45" y="130" fill="#C9D1D9" font-size="9">font-size-2: 14px</text>
                <rect x="210" y="75" width="160" height="70" rx="4" fill="#161B22"/>
                <text x="225" y="95" fill="#8B949E" font-size="9">Semantic Tokens</text>
                <text x="225" y="115" fill="#C9D1D9" font-size="9">text-body-size</text>
                <text x="225" y="130" fill="#C9D1D9" font-size="9">text-heading-size</text>
                <text x="30" y="175" fill="#8B949E" font-size="9">Three-tier: Global → Alias → Component</text>
            </svg>
        `,
        'lightning': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#16325C"/>
                <text x="30" y="35" fill="#FFF" font-size="14" font-weight="600">Salesforce Lightning</text>
                <rect x="30" y="55" width="340" height="80" rx="4" fill="#0D2B4E"/>
                <text x="45" y="80" fill="#1B96FF" font-size="9">Token Architecture</text>
                <text x="45" y="100" fill="#FFF" font-size="9">Global → Alias → Component</text>
                <text x="45" y="120" fill="#B0C4DE" font-size="9">$font-size-medium → $heading-size → $card-title</text>
                <text x="30" y="165" fill="#B0C4DE" font-size="9">Three-tier system for enterprise scale</text>
                <text x="30" y="185" fill="#B0C4DE" font-size="9">Enables theming and white-labeling</text>
            </svg>
        `,
        'spectrum': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1D1D1D"/>
                <text x="30" y="35" fill="#FFF" font-size="14" font-weight="600">Adobe Spectrum</text>
                <rect x="30" y="55" width="160" height="70" rx="4" fill="#2C2C2C"/>
                <text x="45" y="80" fill="#FFF" font-size="9">Light Theme</text>
                <text x="45" y="100" fill="#323232" font-size="9">Dark text on light</text>
                <text x="45" y="115" fill="#6E6E6E" font-size="9">Muted secondary</text>
                <rect x="210" y="55" width="160" height="70" rx="4" fill="#323232"/>
                <text x="225" y="80" fill="#FFF" font-size="9">Dark Theme</text>
                <text x="225" y="100" fill="#FFF" font-size="9">Light text on dark</text>
                <text x="225" y="115" fill="#B3B3B3" font-size="9">Adjusted contrast</text>
                <text x="30" y="155" fill="#B3B3B3" font-size="9">Same semantic tokens, different theme values</text>
            </svg>
        `,
        // ============ ACCESSIBILITY EXAMPLES ============
        'govuk': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="0" y="0" width="400" height="10" fill="#0B0C0C"/>
                <text x="30" y="40" fill="#0B0C0C" font-size="14" font-weight="700">GOV.UK</text>
                <text x="100" y="40" fill="#505A5F" font-size="10">Accessibility Gold Standard</text>
                <rect x="30" y="60" width="340" height="100" rx="4" fill="#F3F2F1"/>
                <text x="45" y="85" fill="#0B0C0C" font-size="13">Body text: 19px</text>
                <text x="45" y="105" fill="#0B0C0C" font-size="11">Line height: 1.5</text>
                <text x="45" y="125" fill="#0B0C0C" font-size="11">Max width: 75 characters</text>
                <text x="45" y="145" fill="#505A5F" font-size="10">No text smaller than 14px</text>
                <text x="30" y="190" fill="#505A5F" font-size="9">Tested with users who have various accessibility needs</text>
            </svg>
        `,
        'bbc': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="30" y="20" width="60" height="25" rx="2" fill="#000"/>
                <text x="42" y="38" fill="#FFF" font-size="12" font-weight="700">BBC</text>
                <text x="30" y="70" fill="#000" font-size="18" font-weight="700">News Headline Here</text>
                <text x="30" y="95" fill="#404040" font-size="11">High contrast text for universal readability</text>
                <rect x="30" y="115" width="340" height="6" rx="1" fill="#222"/>
                <rect x="30" y="130" width="320" height="6" rx="1" fill="#222"/>
                <rect x="30" y="145" width="330" height="6" rx="1" fill="#222"/>
                <text x="30" y="185" fill="#606060" font-size="9">Clear hierarchy, resizable text, semantic headings</text>
                <text x="30" y="205" fill="#606060" font-size="9">Tested across diverse audiences globally</text>
            </svg>
        `,
        'a11y': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1B1B1B"/>
                <text x="30" y="35" fill="#FFF" font-size="14" font-weight="600">A11y Project</text>
                <rect x="30" y="55" width="340" height="80" rx="4" fill="#2A2A2A"/>
                <text x="45" y="80" fill="#4CAF50" font-size="10">✓ Focus indicators visible</text>
                <text x="45" y="100" fill="#4CAF50" font-size="10">✓ Skip links for navigation</text>
                <text x="45" y="120" fill="#4CAF50" font-size="10">✓ Semantic heading structure</text>
                <rect x="30" y="150" width="340" height="40" rx="4" fill="#2A2A2A"/>
                <text x="45" y="175" fill="#FFF" font-size="10">WCAG AA: 4.5:1 contrast minimum</text>
                <text x="30" y="220" fill="#888" font-size="9">Practices what it preaches</text>
            </svg>
        `,
        // ============ I18N & VARIABLE FONTS ============
        'noto': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="30" y="35" fill="#4285F4" font-size="14" font-weight="600">Google Noto</text>
                <text x="150" y="35" fill="#666" font-size="10">"No more tofu"</text>
                <rect x="30" y="55" width="100" height="50" rx="4" fill="#F5F5F5"/>
                <text x="50" y="85" fill="#333" font-size="11">Latin ABC</text>
                <rect x="145" y="55" width="100" height="50" rx="4" fill="#F5F5F5"/>
                <text x="165" y="85" fill="#333" font-size="11">日本語</text>
                <rect x="260" y="55" width="100" height="50" rx="4" fill="#F5F5F5"/>
                <text x="290" y="85" fill="#333" font-size="11">العربية</text>
                <text x="30" y="140" fill="#666" font-size="10">Covers 800+ languages with consistent design</text>
                <text x="30" y="160" fill="#666" font-size="10">Eliminates missing character boxes (tofu)</text>
                <text x="30" y="190" fill="#4285F4" font-size="9">fonts.google.com/noto</text>
            </svg>
        `,
        'twitter-i18n': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#15202B"/>
                <text x="30" y="35" fill="#FFF" font-size="14" font-weight="600">X/Twitter i18n</text>
                <rect x="30" y="55" width="160" height="60" rx="4" fill="#192734"/>
                <text x="45" y="80" fill="#8899A6" font-size="9">English (LTR)</text>
                <text x="45" y="100" fill="#FFF" font-size="10">Hello, world!</text>
                <rect x="210" y="55" width="160" height="60" rx="4" fill="#192734"/>
                <text x="345" y="80" fill="#8899A6" font-size="9" text-anchor="end">العربية (RTL)</text>
                <text x="345" y="100" fill="#FFF" font-size="10" text-anchor="end">!مرحبا بالعالم</text>
                <text x="30" y="150" fill="#8899A6" font-size="9">Script detection: auto</text>
                <text x="30" y="170" fill="#8899A6" font-size="9">Dynamic alignment based on content</text>
                <text x="30" y="190" fill="#8899A6" font-size="9">Font fallbacks for all writing systems</text>
            </svg>
        `,
        'twitter-dark': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#000"/>
                <text x="30" y="30" fill="#FFF" font-size="11">X Dark Modes</text>
                <rect x="30" y="50" width="100" height="70" rx="4" fill="#15202B"/>
                <text x="50" y="75" fill="#8899A6" font-size="8">Dim</text>
                <text x="50" y="95" fill="#FFF" font-size="9">#15202B</text>
                <text x="50" y="110" fill="#8899A6" font-size="8">Soft blue</text>
                <rect x="150" y="50" width="100" height="70" rx="4" fill="#000" stroke="#333"/>
                <text x="170" y="75" fill="#8899A6" font-size="8">Lights out</text>
                <text x="170" y="95" fill="#FFF" font-size="9">#000000</text>
                <text x="170" y="110" fill="#8899A6" font-size="8">Pure black</text>
                <rect x="270" y="50" width="100" height="70" rx="4" fill="#FFF"/>
                <text x="290" y="75" fill="#666" font-size="8">Light</text>
                <text x="290" y="95" fill="#333" font-size="9">#FFFFFF</text>
                <text x="30" y="155" fill="#8899A6" font-size="9">Text colors adapt to each darkness level</text>
            </svg>
        `,
        'gfonts-var': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="30" y="35" fill="#4285F4" font-size="14" font-weight="600">Google Fonts</text>
                <text x="140" y="35" fill="#666" font-size="10">Variable Fonts</text>
                <rect x="30" y="55" width="340" height="80" rx="4" fill="#F8F9FA"/>
                <text x="45" y="80" fill="#333" font-size="10">Roboto Flex</text>
                <text x="45" y="100" fill="#333" font-size="10" font-weight="100">Thin 100</text>
                <text x="120" y="100" fill="#333" font-size="10" font-weight="400">Regular</text>
                <text x="200" y="100" fill="#333" font-size="10" font-weight="700">Bold 700</text>
                <text x="270" y="100" fill="#333" font-size="10" font-weight="900">Black</text>
                <text x="45" y="125" fill="#666" font-size="9">One file, infinite weights</text>
                <text x="30" y="165" fill="#666" font-size="9">Single file download includes all weights</text>
                <text x="30" y="185" fill="#666" font-size="9">Smaller total size than multiple static fonts</text>
            </svg>
        `,
        'sf-var': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#000"/>
                <text x="30" y="35" fill="#FFF" font-size="14" font-weight="600">San Francisco</text>
                <text x="150" y="35" fill="#86868B" font-size="10">Apple's system font</text>
                <rect x="30" y="55" width="340" height="100" rx="4" fill="#1C1C1E"/>
                <text x="45" y="80" fill="#86868B" font-size="9">Variable Axes:</text>
                <text x="45" y="105" fill="#FFF" font-size="10">Weight: 100–900</text>
                <text x="45" y="125" fill="#FFF" font-size="10">Width: Compressed → Extended</text>
                <text x="45" y="145" fill="#FFF" font-size="10">Optical sizing: auto-adjusts</text>
                <text x="30" y="185" fill="#86868B" font-size="9">Optimized for Apple displays and interfaces</text>
            </svg>
        `,
        // ============ ADDITIONAL BRANDS ============
        'webdev': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="30" y="35" fill="#1A73E8" font-size="14" font-weight="600">web.dev</text>
                <text x="100" y="35" fill="#666" font-size="10">by Google</text>
                <rect x="30" y="55" width="340" height="60" rx="4" fill="#F8F9FA"/>
                <text x="45" y="80" fill="#333" font-size="10">System font stack</text>
                <text x="45" y="100" fill="#666" font-size="9">-apple-system, BlinkMacSystemFont, sans-serif</text>
                <text x="30" y="145" fill="#666" font-size="10">Zero custom font requests</text>
                <text x="30" y="165" fill="#666" font-size="10">Instant text rendering</text>
                <text x="30" y="195" fill="#1A73E8" font-size="9">Performance-first typography choice</text>
            </svg>
        `,
        'smashing': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#D33A2C"/>
                <text x="30" y="40" fill="#FFF" font-size="16" font-weight="700">Smashing Magazine</text>
                <rect x="30" y="60" width="340" height="100" rx="4" fill="#B8302A"/>
                <text x="45" y="85" fill="#FFF" font-size="10">Font Performance Case Study</text>
                <text x="45" y="110" fill="#FFE4E1" font-size="9">✓ Critical CSS inline</text>
                <text x="45" y="130" fill="#FFE4E1" font-size="9">✓ Fonts loaded async</text>
                <text x="45" y="150" fill="#FFE4E1" font-size="9">✓ 50% faster LCP</text>
                <text x="30" y="195" fill="#FFE4E1" font-size="9">Real-world optimization impact documented</text>
            </svg>
        `,
        'headspace': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FF8C69"/>
                <circle cx="200" cy="80" r="40" fill="#FFAE87"/>
                <text x="200" y="150" fill="#2E2A40" font-size="20" font-weight="500" text-anchor="middle">Breathe</text>
                <text x="200" y="180" fill="#2E2A40" font-size="11" text-anchor="middle">Rounded, friendly typography</text>
                <text x="200" y="200" fill="#5C4D6A" font-size="9" text-anchor="middle">Makes meditation approachable</text>
            </svg>
        `,
        'mailchimp': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFE01B"/>
                <text x="30" y="50" fill="#241C15" font-size="28" font-weight="700" font-style="italic">Hello!</text>
                <text x="30" y="90" fill="#241C15" font-size="12">Playful display meets professional body</text>
                <rect x="30" y="110" width="340" height="80" rx="8" fill="#FFFFFF"/>
                <text x="45" y="140" fill="#241C15" font-size="11" font-weight="600">Email Campaign</text>
                <text x="45" y="165" fill="#6B6B6B" font-size="10">Clean, readable body text for</text>
                <text x="45" y="180" fill="#6B6B6B" font-size="10">professional email marketing</text>
                <text x="30" y="220" fill="#241C15" font-size="9">Friendly yet capable brand personality</text>
            </svg>
        `,
        'instagram': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FAFAFA"/>
                <rect x="140" y="20" width="120" height="200" rx="12" fill="#FFF" stroke="#DBDBDB"/>
                <text x="200" y="50" fill="#262626" font-size="12" font-weight="600" text-anchor="middle">username</text>
                <rect x="155" y="65" width="90" height="90" fill="#EFEFEF"/>
                <text x="200" y="175" fill="#262626" font-size="9" font-weight="600" text-anchor="middle">caption here</text>
                <text x="200" y="190" fill="#8E8E8E" font-size="8" text-anchor="middle">View all comments</text>
                <text x="30" y="100" fill="#8E8E8E" font-size="9">System fonts</text>
                <text x="30" y="120" fill="#8E8E8E" font-size="9">for performance</text>
                <text x="30" y="150" fill="#8E8E8E" font-size="9">Clear hierarchy</text>
            </svg>
        `,
        'uber': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#000"/>
                <text x="30" y="50" fill="#FFF" font-size="28" font-weight="700">Uber</text>
                <text x="30" y="100" fill="#FFF" font-size="32" font-weight="700">$24.50</text>
                <text x="30" y="130" fill="#6B6B6B" font-size="12">Estimated fare</text>
                <rect x="30" y="160" width="340" height="50" rx="8" fill="#276EF1"/>
                <text x="200" y="190" fill="#FFF" font-size="14" font-weight="600" text-anchor="middle">Confirm pickup</text>
                <text x="280" y="50" fill="#6B6B6B" font-size="9">Extra large text</text>
                <text x="280" y="70" fill="#6B6B6B" font-size="9">Maximum contrast</text>
                <text x="280" y="90" fill="#6B6B6B" font-size="9">Glanceable info</text>
            </svg>
        `,
        'dropbox': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="30" y="50" fill="#0061FF" font-size="22" font-weight="700">Dropbox</text>
                <text x="30" y="90" fill="#1E1919" font-size="14" font-weight="600">Sharp Grotesk</text>
                <text x="150" y="90" fill="#637282" font-size="10">for headlines</text>
                <text x="30" y="120" fill="#1E1919" font-size="12">Atlas Grotesk for body</text>
                <text x="180" y="120" fill="#637282" font-size="10">comfortable reading</text>
                <rect x="30" y="145" width="340" height="60" rx="8" fill="#F7F5F2"/>
                <text x="45" y="175" fill="#637282" font-size="10">Both grotesque family - similar category</text>
                <text x="45" y="195" fill="#637282" font-size="10">but distinct enough for clear hierarchy</text>
            </svg>
        `,
        'amazon': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="0" y="0" width="400" height="40" fill="#131921"/>
                <text x="20" y="27" fill="#FF9900" font-size="14" font-weight="700">amazon</text>
                <rect x="30" y="60" width="120" height="100" rx="4" fill="#F5F5F5"/>
                <text x="50" y="175" fill="#0F1111" font-size="10" font-weight="700">Product Name Here</text>
                <text x="50" y="195" fill="#CC0C39" font-size="14" font-weight="700">$29.99</text>
                <text x="110" y="195" fill="#565959" font-size="9">list: $39.99</text>
                <text x="50" y="215" fill="#007185" font-size="9">★★★★☆ (2,453)</text>
                <text x="200" y="90" fill="#565959" font-size="9">Price: largest, bold</text>
                <text x="200" y="110" fill="#565959" font-size="9">Title: consistent</text>
                <text x="200" y="130" fill="#565959" font-size="9">Reviews: high visibility</text>
            </svg>
        `,
        'shopify-themes': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#F6F6F7"/>
                <text x="30" y="35" fill="#5C6AC4" font-size="14" font-weight="600">Shopify Themes</text>
                <rect x="30" y="55" width="160" height="100" rx="8" fill="#FFF" stroke="#E1E3E5"/>
                <rect x="50" y="75" width="120" height="40" fill="#E4E4E4"/>
                <text x="110" y="135" fill="#202223" font-size="10" font-weight="600" text-anchor="middle">$49.00</text>
                <rect x="60" y="145" width="100" height="20" rx="4" fill="#008060"/>
                <text x="110" y="159" fill="#FFF" font-size="8" text-anchor="middle">Add to cart</text>
                <rect x="210" y="55" width="160" height="100" rx="8" fill="#FFF" stroke="#E1E3E5"/>
                <text x="290" y="90" fill="#202223" font-size="11" font-weight="600" text-anchor="middle">Clear CTAs</text>
                <text x="290" y="110" fill="#6D7175" font-size="9" text-anchor="middle">Trust signals</text>
                <text x="290" y="130" fill="#6D7175" font-size="9" text-anchor="middle">Scannable cards</text>
            </svg>
        `,
        'stratechery': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="200" y="40" fill="#333" font-size="16" font-weight="700" text-anchor="middle">Stratechery</text>
                <rect x="60" y="60" width="280" height="150" fill="#FAFAFA"/>
                <text x="200" y="95" fill="#333" font-size="14" font-weight="600" text-anchor="middle">Article Title Here</text>
                <rect x="80" y="115" width="240" height="6" rx="1" fill="#333"/>
                <rect x="80" y="130" width="220" height="6" rx="1" fill="#333"/>
                <rect x="80" y="145" width="230" height="6" rx="1" fill="#333"/>
                <rect x="80" y="160" width="210" height="6" rx="1" fill="#333"/>
                <rect x="80" y="175" width="225" height="6" rx="1" fill="#333"/>
                <text x="30" y="230" fill="#999" font-size="8">Minimal design, focus on content, perfect readability</text>
            </svg>
        `,
        'things': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="30" y="35" fill="#1BADF8" font-size="14" font-weight="600">Things</text>
                <rect x="30" y="55" width="340" height="40" rx="8" fill="#F5F5F7"/>
                <circle cx="55" cy="75" r="10" stroke="#1BADF8" stroke-width="2" fill="none"/>
                <text x="80" y="80" fill="#333" font-size="12">Complete design review</text>
                <rect x="30" y="105" width="340" height="40" rx="8" fill="#F5F5F7"/>
                <circle cx="55" cy="125" r="10" stroke="#4CD964" stroke-width="2" fill="#4CD964"/>
                <text x="80" y="130" fill="#999" font-size="12" text-decoration="line-through">Ship new feature</text>
                <text x="30" y="180" fill="#999" font-size="9">Typography-first design</text>
                <text x="30" y="200" fill="#999" font-size="9">Minimal chrome, focus on content</text>
            </svg>
        `,
        'polypane': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1E1E2E"/>
                <text x="30" y="35" fill="#89B4FA" font-size="14" font-weight="600">Polypane</text>
                <rect x="30" y="55" width="100" height="120" rx="4" fill="#313244"/>
                <text x="45" y="80" fill="#CDD6F4" font-size="8">Desktop</text>
                <rect x="40" y="90" width="80" height="70" fill="#45475A"/>
                <rect x="145" y="55" width="70" height="120" rx="4" fill="#313244"/>
                <text x="155" y="80" fill="#CDD6F4" font-size="8">Tablet</text>
                <rect x="155" y="90" width="50" height="70" fill="#45475A"/>
                <rect x="230" y="55" width="50" height="120" rx="4" fill="#313244"/>
                <text x="235" y="80" fill="#CDD6F4" font-size="6">Mobile</text>
                <rect x="240" y="90" width="30" height="70" fill="#45475A"/>
                <rect x="300" y="55" width="70" height="120" rx="4" fill="#313244"/>
                <text x="310" y="80" fill="#89B4FA" font-size="8">A11y</text>
                <text x="310" y="100" fill="#CDD6F4" font-size="7">Contrast</text>
                <text x="310" y="115" fill="#CDD6F4" font-size="7">Headings</text>
                <text x="30" y="200" fill="#6C7086" font-size="9">Multi-viewport testing for responsive typography</text>
            </svg>
        `,
        'browserstack': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <text x="30" y="35" fill="#F5811F" font-size="14" font-weight="600">BrowserStack</text>
                <rect x="30" y="55" width="160" height="80" rx="4" fill="#F5F5F5"/>
                <text x="45" y="80" fill="#333" font-size="10" font-weight="600">Chrome / Mac</text>
                <rect x="45" y="90" width="130" height="35" fill="#E5E5E5"/>
                <text x="60" y="112" fill="#666" font-size="9">Font renders here</text>
                <rect x="210" y="55" width="160" height="80" rx="4" fill="#F5F5F5"/>
                <text x="225" y="80" fill="#333" font-size="10" font-weight="600">Safari / iOS</text>
                <rect x="225" y="90" width="130" height="35" fill="#E5E5E5"/>
                <text x="240" y="112" fill="#666" font-size="9">Font renders here</text>
                <text x="30" y="165" fill="#666" font-size="9">Cross-browser testing reveals font rendering differences</text>
                <text x="30" y="185" fill="#666" font-size="9">Real devices for accurate typography preview</text>
            </svg>
        `,
        'economist': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#FFFFFF"/>
                <rect x="0" y="0" width="400" height="10" fill="#E3120B"/>
                <text x="200" y="45" fill="#000" font-size="18" font-weight="700" text-anchor="middle" font-family="serif">The Economist</text>
                <rect x="30" y="70" width="150" height="120" fill="#F5F5F5"/>
                <rect x="40" y="80" width="130" height="5" rx="1" fill="#333"/>
                <rect x="40" y="90" width="125" height="5" rx="1" fill="#333"/>
                <rect x="40" y="100" width="130" height="5" rx="1" fill="#333"/>
                <rect x="40" y="110" width="120" height="5" rx="1" fill="#333"/>
                <rect x="40" y="120" width="128" height="5" rx="1" fill="#333"/>
                <text x="45" y="175" fill="#666" font-size="8">Justified + hyphens</text>
                <rect x="220" y="70" width="150" height="120" fill="#F5F5F5"/>
                <text x="230" y="95" fill="#000" font-size="11" font-weight="700">Headlines: left</text>
                <rect x="230" y="110" width="130" height="4" rx="1" fill="#333"/>
                <rect x="230" y="120" width="125" height="4" rx="1" fill="#333"/>
                <text x="230" y="145" fill="#666" font-size="8">Wide columns</text>
                <text x="230" y="160" fill="#666" font-size="8">reduce "rivers"</text>
            </svg>
        `,
        // ============ CAPSTONE EXAMPLES ============
        'portfolio': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0A0A0A"/>
                <text x="30" y="40" fill="#FFF" font-size="16" font-weight="600">Your Portfolio</text>
                <rect x="30" y="60" width="340" height="100" rx="8" fill="#1A1A1A"/>
                <text x="45" y="90" fill="#A78BFA" font-size="11">Type System Case Study</text>
                <text x="45" y="115" fill="#EDEDED" font-size="10">Document your decisions</text>
                <text x="45" y="135" fill="#EDEDED" font-size="10">Show component examples</text>
                <text x="45" y="155" fill="#EDEDED" font-size="10">Include rationale for choices</text>
                <text x="30" y="195" fill="#707070" font-size="9">Demonstrates systematic thinking</text>
                <text x="30" y="215" fill="#707070" font-size="9">and practical design skills</text>
            </svg>
        `,
        'opensource': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#0D1117"/>
                <text x="30" y="35" fill="#FFF" font-size="14" font-weight="600">Open Source It</text>
                <rect x="30" y="55" width="340" height="120" rx="8" fill="#161B22"/>
                <text x="45" y="85" fill="#8B949E" font-size="10">README.md</text>
                <text x="45" y="110" fill="#C9D1D9" font-size="11"># My Type System</text>
                <text x="45" y="135" fill="#8B949E" font-size="10">Usage instructions</text>
                <text x="45" y="155" fill="#8B949E" font-size="10">Token files (CSS/JSON)</text>
                <text x="45" y="175" fill="#8B949E" font-size="10">Example code</text>
                <text x="30" y="210" fill="#8B949E" font-size="9">Contribute to design community, reinforce expertise</text>
            </svg>
        `,
        'realworld': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1A1A1A"/>
                <text x="30" y="40" fill="#FFF" font-size="16" font-weight="600">Apply It</text>
                <rect x="30" y="60" width="160" height="80" rx="8" fill="#262626"/>
                <text x="50" y="90" fill="#22C55E" font-size="10">✓ Test in production</text>
                <text x="50" y="115" fill="#22C55E" font-size="10">✓ Iterate on feedback</text>
                <text x="50" y="140" fill="#22C55E" font-size="10">✓ Refine over time</text>
                <rect x="210" y="60" width="160" height="80" rx="8" fill="#262626"/>
                <text x="230" y="90" fill="#EDEDED" font-size="10">Real-world use</text>
                <text x="230" y="115" fill="#707070" font-size="9">is the true test</text>
                <text x="230" y="140" fill="#707070" font-size="9">of a good system</text>
                <text x="30" y="180" fill="#707070" font-size="9">Use your system in your next project</text>
                <text x="30" y="200" fill="#707070" font-size="9">Real application validates and improves it</text>
            </svg>
        `,
        // Default mockup for others
        'default': `
            <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="240" fill="#1A1A1A"/>
                <rect x="30" y="30" width="340" height="40" rx="6" fill="#262626"/>
                <rect x="30" y="90" width="160" height="120" rx="6" fill="#262626"/>
                <rect x="210" y="90" width="160" height="120" rx="6" fill="#262626"/>
                <rect x="50" y="45" width="100" height="12" rx="2" fill="#525252"/>
                <rect x="50" y="110" width="120" height="10" rx="1" fill="#525252"/>
                <rect x="50" y="130" width="100" height="8" rx="1" fill="#404040"/>
                <rect x="230" y="110" width="120" height="10" rx="1" fill="#525252"/>
                <rect x="230" y="130" width="100" height="8" rx="1" fill="#404040"/>
            </svg>
        `
    };

    // Get mockup SVG or use default
    let svg = mockups[mockupType] || mockups['default'];

    return svg;
}

// Show lesson view
function showLesson(dayNumber) {
    currentDay = dayNumber;
    const day = courseData.find(d => d.day === dayNumber);
    const isCompleted = completedDays.includes(dayNumber);

    const container = document.getElementById('lessonView');
    container.innerHTML = `
        <div class="lesson-nav">
            <button class="btn" onclick="showCalendar()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
                All Lessons
            </button>
            <div style="display: flex; gap: 8px;">
                <button class="btn btn-nav" onclick="showLesson(${dayNumber - 1})" ${dayNumber === 1 ? 'disabled' : ''}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                    Prev
                </button>
                <button class="btn btn-nav" onclick="showLesson(${dayNumber + 1})" ${dayNumber === 30 ? 'disabled' : ''}>
                    Next
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
        </div>

        <div class="lesson-header">
            <div class="lesson-badge">
                Day ${dayNumber}
                <span></span>
                ${day.category}
            </div>
            <h1 class="lesson-title">${day.title}</h1>
            <div class="lesson-meta">
                <div class="lesson-meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    ${day.duration}
                </div>
                <div class="lesson-meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                    </svg>
                    Lesson ${dayNumber} of 30
                </div>
            </div>
        </div>

        <div class="content-section">
            <div class="section-header">
                <div class="section-icon">📖</div>
                <h2 class="section-title">Today's Lesson</h2>
            </div>
            ${day.lesson}
        </div>

        <div class="content-section">
            <div class="section-header">
                <div class="section-icon">🎯</div>
                <h2 class="section-title">Real-World Examples</h2>
            </div>
            ${day.examples.map((ex, i) => `
                <div class="example-card">
                    <div class="example-preview">
                        <div class="example-mockup">
                            ${generateMockup(ex.mockup, ex.annotations)}
                        </div>
                        ${ex.annotations.map(ann => `
                            <div class="annotation-marker" style="left: ${ann.x}%; top: ${ann.y}%">${ann.label}</div>
                            <div class="annotation-tooltip" style="left: ${ann.x + 3}%; top: ${ann.y - 5}%">${ann.text}</div>
                        `).join('')}
                    </div>
                    <div class="example-info">
                        <div class="example-name">
                            <div class="example-logo">${ex.name[0]}</div>
                            ${ex.name}
                        </div>
                        <p class="example-desc">${ex.desc}</p>
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="content-section practice-section">
            <div class="section-header">
                <div class="section-icon">✏️</div>
                <h2 class="section-title">Practice Exercises</h2>
            </div>
            ${day.practice.map((p, i) => `
                <div class="practice-item">
                    <div class="practice-title">
                        <span class="practice-number">${i + 1}</span>
                        ${p.title}
                    </div>
                    <p class="practice-desc">${p.desc}</p>
                </div>
            `).join('')}
        </div>

        <div class="completion-section">
            <button class="btn btn-complete ${isCompleted ? 'btn-success' : 'btn-primary'}" onclick="toggleComplete(${dayNumber})">
                ${isCompleted ? `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    Completed — Click to Undo
                ` : `
                    Mark Day ${dayNumber} Complete
                `}
            </button>
        </div>
    `;

    document.getElementById('calendarView').style.display = 'none';
    container.classList.add('active');
    document.querySelectorAll('.nav-tab').forEach((btn, i) => {
        btn.classList.toggle('active', i === 1);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show calendar view
function showCalendar() {
    document.getElementById('calendarView').style.display = 'block';
    document.getElementById('lessonView').classList.remove('active');
    document.querySelectorAll('.nav-tab').forEach((btn, i) => {
        btn.classList.toggle('active', i === 0);
    });
}

// Continue learning - show next incomplete day
function showCurrentLesson() {
    let nextDay = 1;
    for (let i = 1; i <= 30; i++) {
        if (!completedDays.includes(i)) {
            nextDay = i;
            break;
        }
    }
    if (completedDays.length === 30) nextDay = 30;
    showLesson(nextDay);
}

// Toggle completion status
function toggleComplete(dayNumber) {
    if (completedDays.includes(dayNumber)) {
        completedDays = completedDays.filter(d => d !== dayNumber);
    } else {
        completedDays.push(dayNumber);
    }
    localStorage.setItem('typographyCourseProgress', JSON.stringify(completedDays));
    updateProgress();
    renderCalendar();
    showLesson(dayNumber);
}

// Update progress display
function updateProgress() {
    const percentage = (completedDays.length / 30) * 100;
    document.getElementById('progressBar').style.width = `${percentage}%`;
    document.getElementById('completedCount').textContent = completedDays.length;
}

// Initialize on load
init();

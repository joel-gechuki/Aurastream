<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AuraStream | Next-Gen AI Analytics</title>
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />
    <style>
        :root {
            --navy: #0a0f1e;
            --navy2: #0f172a;
            --sky: #38bdf8;
            --cyan: #06b6d4;
            --white: #f1f5f9;
            --muted: #64748b;
            --card-bg: #111827;
            --border: rgba(56,189,248,0.15);
        }

        *, *::before, *::after {
            margin:0;
            padding:0;
            box-sizing:border-box;
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            background: var(--navy);
            color: var(--white);
            font-family: 'DM Mono', monospace;
            overflow-x: hidden;
        }

        /* ─── NAV ─── */
        nav {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 100;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.2rem 6%;
            background: rgba(10,15,30,0.85);
            backdrop-filter: blur(14px);
            border-bottom: 1px solid var(--border);
        }

        .logo {
            font-family: 'Syne', sans-serif;
            font-size: 1.5rem;
            font-weight: 800;
            letter-spacing: 2px;
        }

        .logo span {
            color: var(--sky);
        }

        .nav-links {
            display: flex;
            gap: 2.5rem;
            font-size: 0.8rem;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .nav-links a {
            color: var(--muted);
            text-decoration: none;
            transition: color 0.3s;
        }

        .nav-links a:hover {
            color: var(--sky);
        }

        /* ─── HERO ─── */
        .hero {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 120px 6% 80px;
            position: relative;
            background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(56,189,248,0.12) 0%, transparent 70%), linear-gradient(180deg, #0a0f1e 0%, #0f172a 100%);
            overflow: hidden;
        }

        .hero::before {
            content: '';
            position: absolute;
            inset: 0;
            background-image: repeating-linear-gradient(
                0deg,
                transparent,
                transparent 59px,
                rgba(56,189,248,0.04) 60px
            ),
            repeating-linear-gradient(
                90deg,
                transparent,
                transparent 59px,
                rgba(56,189,248,0.04) 60px
            );
        }

        .report-id {
            font-size: 0.7rem;
            letter-spacing: 3px;
            color: var(--sky);
            margin-bottom: 1.5rem;
            opacity: 0.8;
            animation: fadeUp 0.6s ease both;
        }

        .hero h1 {
            font-family: 'Syne', sans-serif;
            font-size: clamp(2.8rem, 6vw, 5.5rem);
            font-weight: 800;
            line-height: 1.05;
            margin-bottom: 1.5rem;
            animation: fadeUp 0.7s 0.1s ease both;
        }

        .hero h1 em {
            font-style: normal;
            color: var(--sky);
        }

        .hero p {
            max-width: 620px;
            font-size: 1rem;
            color: var(--muted);
            margin-bottom: 2.5rem;
            line-height: 1.8;
            animation: fadeUp 0.7s 0.2s ease both;
        }

        .hero-btns {
            display: flex;
            gap: 1rem;
            animation: fadeUp 0.7s 0.3s ease both;
        }

        .btn-primary {
            background: var(--sky);
            color: var(--navy);
            padding: 0.9rem 2rem;
            border-radius: 6px;
            font-family: 'Syne', sans-serif;
            font-weight: 700;
            text-decoration: none;
            font-size: 0.9rem;
            letter-spacing: 1px;
            transition: transform 0.2s, box-shadow 0.2s;
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 0 24px rgba(56,189,248,0.4);
        }

        .btn-outline {
            border: 1px solid var(--border);
            color: var(--white);
            padding: 0.9rem 2rem;
            border-radius: 6px;
            font-family: 'Syne', sans-serif;
            font-weight: 700;
            text-decoration: none;
            font-size: 0.9rem;
            letter-spacing: 1px;
            transition: border-color 0.2s, color 0.2s;
        }

        .btn-outline:hover {
            border-color: var(--sky);
            color: var(--sky);
        }

        /* ─── SECTION WRAPPER ─── */
        section {
            padding: 100px 6%;
        }

        .section-label {
            font-size: 0.7rem;
            letter-spacing: 3px;
            color: var(--sky);
            text-transform: uppercase;
            margin-bottom: 0.8rem;
        }

        h2 {
            font-family: 'Syne', sans-serif;
            font-size: clamp(1.8rem, 3.5vw, 2.8rem);
            font-weight: 800;
            margin-bottom: 1rem;
        }

        .sub {
            color: var(--muted);
            font-size: 0.95rem;
            max-width: 580px;
            line-height: 1.8;
            margin-bottom: 3rem;
        }

        /* ─── EXECUTIVE SUMMARY ─── */
        #summary {
            background: var(--navy2);
            border-top: 1px solid var(--border);
            border-bottom: 1px solid var(--border);
        }

        .summary-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
        }

        .summary-text p {
            color: var(--muted);
            line-height: 1.9;
            font-size: 0.95rem;
        }

        .highlight-box {
            border: 1px solid var(--border);
            border-left: 3px solid var(--sky);
            border-radius: 8px;
            padding: 2rem;
            background: rgba(56,189,248,0.04);
        }

        .highlight-box h3 {
            font-family: 'Syne', sans-serif;
            font-size: 1.2rem;
            margin-bottom: 1rem;
            color: var(--sky);
        }

        .highlight-box p {
            color: var(--muted);
            font-size: 0.9rem;
            line-height: 1.8;
        }

        /* ─── TECH ARCHITECTURE ─── */
        #architecture {
            background: var(--navy);
        }

        .arch-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.88rem;
            margin-top: 1rem;
        }

        .arch-table thead th {
            font-family: 'Syne', sans-serif;
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: var(--sky);
            padding: 0.8rem 1.2rem;
            border-bottom: 1px solid var(--border);
            text-align: left;
        }

        .arch-table tbody tr {
            border-bottom: 1px solid rgba(56,189,248,0.07);
            transition: background 0.2s;
        }

        .arch-table tbody tr:hover {
            background: rgba(56,189,248,0.05);
        }

        .arch-table td {
            padding: 1.1rem 1.2rem;
            color: var(--muted);
        }

        .arch-table td:first-child {
            font-family: 'Syne', sans-serif;
            color: var(--white);
            font-weight: 700;
        }

        .tag {
            display: inline-block;
            background: rgba(56,189,248,0.12);
            color: var(--sky);
            border-radius: 4px;
            padding: 0.2rem 0.6rem;
            font-size: 0.78rem;
            letter-spacing: 1px;
        }

        /* ─── FEATURES CARDS ─── */
        #features {
            background: var(--navy2);
            border-top: 1px solid var(--border);
        }

        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 1.5rem;
        }

        .feat-card {
            background: var(--card-bg);
            border: 1px solid var(--border);
            border-top: 3px solid var(--sky);
            border-radius: 10px;
            padding: 2rem;
            transition: transform 0.25s, box-shadow 0.25s;
        }

        .feat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 40px rgba(0,0,0,0.4);
        }

        .feat-icon {
            font-size: 2rem;
            margin-bottom: 1rem;
        }

        .feat-card h3 {
            font-family: 'Syne', sans-serif;
            font-size: 1.1rem;
            margin-bottom: 0.6rem;
        }

        .feat-card p {
            color: var(--muted);
            font-size: 0.88rem;
            line-height: 1.7;
        }

        /* ─── FINANCIAL PROJECTIONS ─── */
        #financials {
            background: var(--navy);
        }

        .fin-grid {
            display: grid;
            grid-template-columns: 1fr 1.6fr;
            gap: 3rem;
            align-items: start;
        }

        .kpi-box {
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
        }

        .kpi {
            background: var(--card-bg);
            border: 1px solid var(--border);
            border-radius: 10px;
            padding: 1.5rem;
        }

        .kpi .label {
            font-size: 0.72rem;
            letter-spacing: 2px;
            text-transform: uppercase;
            color: var(--muted);
            margin-bottom: 0.4rem;
        }

        .kpi .value {
            font-family: 'Syne', sans-serif;
            font-size: 2rem;
            font-weight: 800;
            color: var(--sky);
        }

        .kpi .note {
            font-size: 0.78rem;
            color: var(--muted);
            margin-top: 0.3rem;
        }

        /* Chart */
        .chart-wrap {
            background: var(--card-bg);
            border: 1px solid var(--border);
            border-radius: 10px;
            padding: 2rem;
        }

        .chart-title {
            font-family: 'Syne', sans-serif;
            font-size: 1rem;
            margin-bottom: 1.5rem;
        }

        .bar-chart {
            display: flex;
            align-items: flex-end;
            gap: 12px;
            height: 180px;
        }

        .bar-group {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 6px;
            flex: 1;
        }

        .bar-wrap {
            width: 100%;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            height: 160px;
        }

        .bar {
            width: 100%;
            border-radius: 4px 4px 0 0;
            background: linear-gradient(180deg, var(--sky) 0%, var(--cyan) 100%);
            transition: opacity 0.2s;
            animation: growUp 1s ease both;
        }

        .bar:hover {
            opacity: 0.8;
        }

        .bar-label {
            font-size: 0.7rem;
            color: var(--muted);
        }

        .bar-val {
            font-size: 0.68rem;
            color: var(--sky);
            font-family: 'Syne', sans-serif;
        }

        @keyframes growUp {
            from {
                height: 0 !important;
            }
            to {
            }
        }

        .proj-table-wrap {
            margin-top: 2.5rem;
            overflow-x: auto;
        }

        .proj-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.85rem;
        }

        .proj-table thead th {
            font-family: 'Syne', sans-serif;
            font-size: 0.72rem;
            letter-spacing: 2px;
            text-transform: uppercase;
            color: var(--sky);
            padding: 0.8rem 1rem;
            border-bottom: 1px solid var(--border);
            text-align: left;
        }

        .proj-table tbody tr {
            border-bottom: 1px solid rgba(56,189,248,0.07);
        }

        .proj-table tbody tr:hover {
            background: rgba(56,189,248,0.04);
        }

        .proj-table td {
            padding: 0.9rem 1rem;
            color: var(--muted);
        }

        .proj-table td:first-child {
            color: var(--white);
            font-weight: 500;
        }

        .proj-table .profit {
            color: #4ade80;
        }

        .proj-table .growth {
            color: var(--sky);
        }

        .proj-table tfoot td {
            color: var(--white);
            border-top: 1px solid var(--border);
            padding-top: 1rem;
            font-family: 'Syne', sans-serif;
            font-size: 0.8rem;
        }

        /* ─── FOOTER ─── */
        footer {
            background: #000;
            border-top: 1px solid var(--border);
            padding: 3rem 6%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
        }

        .footer-logo {
            font-family: 'Syne', sans-serif;
            font-size: 1.2rem;
            font-weight: 800;
            letter-spacing: 2px;
        }

        .footer-logo span {
            color: var(--sky);
        }

        footer p {
            font-size: 0.78rem;
            color: var(--muted);
        }

        /* ─── ANIMATIONS ─── */
        @keyframes fadeUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* ─── RESPONSIVE ─── */
        @media(max-width: 768px) {
            .summary-grid, .fin-grid {
                grid-template-columns: 1fr;
                gap: 2rem;
            }

            .nav-links {
                display: none;
            }

            .hero-btns {
                flex-direction: column;
            }

            footer {
                flex-direction: column;
                text-align: center;
            }
        }
    </style>
</head>
<body>
    <!-- NAV -->
    <nav>
        <div class="logo">AURA<span>STREAM</span></div>
        <div class="nav-links">
            <a href="#summary">Summary</a>
            <a href="#architecture">Architecture</a>
            <a href="#features">Features</a>
            <a href="#financials">Financials</a>
        </div>
    </nav>
    <!-- HERO -->
    <div class="hero">
        <p class="report-id">REPORT ID: AS-2026-001 &nbsp;·&nbsp; STRATEGIC LEAD: IT OPERATIONS</p>
        <h1>Intelligence in<br/><em>Every Stream.</em></h1>
        <p>AuraStream leverages high-fidelity data processing to turn fragmented assets into actionable financial insights — powering the next generation of automation.</p>
        <div class="hero-btns">
            <a href="#summary" class="btn-primary">View Proposal</a>
            <a href="#financials" class="btn-outline">See Projections</a>
        </div>
    </div>
    <!-- EXECUTIVE SUMMARY -->
    <section id="summary">
        <div class="summary-grid">
            <div class="summary-text">
                <p class="section-label">I. Executive Summary</p>
                <h2>The AuraStream Vision</h2>
                <p>AuraStream represents the pinnacle of modern IT integration. By merging sophisticated financial modeling with high-end digital branding, the project aims to establish a dominant market presence in the automation sector.</p>
                <br/>
                <p>This proposal outlines the transition from raw data to a scalable, revenue-generating engine — one built for precision, growth, and operational excellence.</p>
            </div>
            <div class="highlight-box">
                <h3>Strategic Objective</h3>
                <p>Achieve high-margin operational efficiency through automation of key data streams. The primary result: a significant reduction in manual oversight while maintaining pinpoint accuracy in financial reporting — without sacrificing agility or scale.</p>
            </div>
        </div>
    </section>
    <!-- ARCHITECTURE -->
    <section id="architecture">
        <p class="section-label">II. Technical Architecture</p>
        <h2>How It's Built</h2>
        <p class="sub">A decoupled system ensuring the financial backend remains robust while the frontend web portal delivers a world-class client experience.</p>
        <table class="arch-table">
            <thead>
                <tr>
                    <th>Module</th>
                    <th>Purpose</th>
                    <th>Core Technology</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Financial Hub</td>
                    <td>Revenue Forecasting &amp; Data Logic</td>
                    <td><span class="tag">MS Excel</span> <span class="tag">Data Logic</span></td>
                </tr>
                <tr>
                    <td>Visual ID</td>
                    <td>Brand Recognition &amp; Graphic Design</td>
                    <td><span class="tag">Canva</span> <span class="tag">Graphic Arts</span></td>
                </tr>
                <tr>
                    <td>Access Point</td>
                    <td>Client Interaction &amp; Web Portal</td>
                    <td><span class="tag">HTML5</span> <span class="tag">CSS3</span></td>
                </tr>
            </tbody>
        </table>
    </section>
    <!-- FEATURES -->
    <section id="features">
        <p class="section-label">Platform Capabilities</p>
        <h2>What AuraStream Delivers</h2>
        <p class="sub">Three pillars that make the platform a class apart — built for scale, speed, and accuracy.</p>
        <div class="features-grid">
            <div class="feat-card">
                <div class="feat-icon">📈</div>
                <h3>Predictive Analysis</h3>
                <p>Real-time forecasting using modern IT logic and automated data pipelines — turning raw numbers into strategic insight.</p>
            </div>
            <div class="feat-card">
                <div class="feat-icon">☁️</div>
                <h3>Cloud Scale</h3>
                <p>Architected for seamless infrastructure growth. From startup load to enterprise volume — AuraStream scales without friction.</p>
            </div>
            <div class="feat-card">
                <div class="feat-icon">⚙️</div>
                <h3>Silent Automation</h3>
                <p>Optimizing workflows with pinpoint accuracy. Reduce manual oversight while maintaining the precision your operations demand.</p>
            </div>
        </div>
    </section>
    <!-- FINANCIALS -->
    <section id="financials">
        <p class="section-label">III. Financial Projections · H1 2026</p>
        <h2>Revenue Outlook</h2>
        <p class="sub">Six-month projected growth trajectory based on current operational modeling and cost analysis.</p>
        <div class="fin-grid">
            <!-- KPIs -->
            <div class="kpi-box">
                <div class="kpi">
                    <div class="label">Total Projected Revenue</div>
                    <div class="value">$129,500</div>
                    <div class="note">Jan – Jun 2026</div>
                </div>
                <div class="kpi">
                    <div class="label">Peak Monthly Revenue</div>
                    <div class="value">$35,000</div>
                    <div class="note">June 2026</div>
                </div>
                <div class="kpi">
                    <div class="label">Avg Profit Margin</div>
                    <div class="value">~34%</div>
                    <div class="note">Net of operating costs</div>
                </div>
                <div class="kpi">
                    <div class="label">Revenue Growth</div>
                    <div class="value">+192%</div>
                    <div class="note">Jan to Jun trajectory</div>
                </div>
            </div>
            <!-- Chart + Table -->
            <div>
                <div class="chart-wrap">
                    <div class="chart-title">Monthly Projected Revenue (USD)</div>
                    <div class="bar-chart" id="barChart"></div>
                </div>
                <div class="proj-table-wrap">
                    <table class="proj-table">
                        <thead>
                            <tr>
                                <th>Month</th>
                                <th>Revenue</th>
                                <th>Op. Costs</th>
                                <th>Net Profit</th>
                                <th>Growth</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td>Jan</td><td>$12,000</td><td>$8,000</td><td class="profit">$4,000</td><td class="growth">—</td></tr>
                            <tr><td>Feb</td><td>$14,500</td><td>$8,200</td><td class="profit">$6,300</td><td class="growth">+20.8%</td></tr>
                            <tr><td>Mar</td><td>$18,000</td><td>$8,500</td><td class="profit">$9,500</td><td class="growth">+24.1%</td></tr>
                            <tr><td>Apr</td><td>$22,000</td><td>$9,000</td><td class="profit">$13,000</td><td class="growth">+22.2%</td></tr>
                            <tr><td>May</td><td>$28,000</td><td>$9,500</td><td class="profit">$18,500</td><td class="growth">+27.3%</td></tr>
                            <tr><td>Jun</td><td>$35,000</td><td>$10,500</td><td class="profit">$24,500</td><td class="growth">+25.0%</td></tr>
                        </tbody>
                        <tfoot>
                            <tr>
                                <td>TOTAL</td>
                                <td>$129,500</td>
                                <td>$53,700</td>
                                <td class="profit">$75,800</td>
                                <td class="growth">+192%</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </div>
    </section>
    <!-- FOOTER -->
    <footer>
        <div class="footer-logo">AURA<span>STREAM</span></div>
        <p>Confidential IT Sector Proposal &nbsp;·&nbsp; Report AS-2026-001</p>
        <p>&copy; 2026 AuraStream Systems. All Rights Reserved.</p>
    </footer>
    <script>
        // Build bar chart from financial data
        const data = [
            { month: 'Jan', revenue: 12000 },
            { month: 'Feb', revenue: 14500 },
            { month: 'Mar', revenue: 18000 },
            { month: 'Apr', revenue: 22000 },
            { month: 'May', revenue: 28000 },
            { month: 'Jun', revenue: 35000 },
        ];

        const max = Math.max(...data.map(d => d.revenue));
        const chart = document.getElementById('barChart');

        data.forEach((d, i) => {
            const pct = (d.revenue / max) * 100;
            const group = document.createElement('div');
            group.className = 'bar-group';
            group.innerHTML = `
                <div class="bar-wrap">
                    <div class="bar" style="height:${pct}%; animation-delay:${i * 0.1}s"></div>
                </div>
                <div class="bar-val">$${(d.revenue/1000).toFixed(0)}k</div>
                <div class="bar-label">${d.month}</div>
            `;
            chart.appendChild(group);
        });
    </script>
</body>
</html>
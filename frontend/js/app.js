
// ==========================================
// VYAPARAIQ - CONFIGURATION
// ==========================================

const API_URL = "http://127.0.0.1:8000";


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
        });

    });
}


// ==========================================
// DASHBOARD ELEMENTS
// ==========================================

const previewMain = document.getElementById("previewMain");
const previewPageTitle = document.getElementById("previewPageTitle");

const sidebarButtons = document.querySelectorAll(".side-item");

const overviewContent = previewMain
    ? previewMain.innerHTML
    : "";


// ==========================================
// ANALYTICS DASHBOARD
// ==========================================

const analyticsContent = `

    <div class="preview-heading">
        <div>
            <small>BUSINESS PULSE</small>
            <h3>Business Analytics</h3>
        </div>
        <span class="demo-tag">Live analysis</span>
    </div>

    <div class="analytics-intro">
        <div class="insight-icon">◷</div>
        <div>
            <small>BUSINESS PERFORMANCE</small>
            <p>
                Upload your business sales data to calculate
                revenue, expenses, profit and profit margins.
            </p>
        </div>
    </div>

    <div class="upload-panel">

        <h4>Upload your business data</h4>

        <p>
            Select a CSV file containing date, revenue and expenses.
        </p>

        <label for="csvFile" class="csv-upload-label">

            <span class="upload-symbol">↑</span>

            <strong>Choose CSV file</strong>

            <small>Click here to browse your files</small>

        </label>

        <input
            type="file"
            id="csvFile"
            accept=".csv,text/csv"
            hidden
        >

        <div id="selectedFile" class="selected-file">
            No file selected
        </div>

        <button
            type="button"
            id="analyseButton"
            class="analyse-button"
            disabled
        >
            Analyse business data →
        </button>

        <div
            id="analysisMessage"
            class="analysis-message"
            role="status"
        >
            Upload your CSV file to get started.
        </div>

    </div>

    <div
        id="analysisResults"
        class="analysis-results"
        aria-live="polite"
    ></div>

`;


// ==========================================
// OTHER DASHBOARD VIEWS
// ==========================================

const dashboardViews = {

    overview: {
        title: "VYAPARAIQ / BUSINESS OVERVIEW",
        content: overviewContent
    },

    analytics: {
        title: "VYAPARAIQ / BUSINESS ANALYTICS",
        content: analyticsContent
    },

    insights: {

        title: "VYAPARAIQ / AI INSIGHTS",

        content: `

            <div class="preview-heading">
                <div>
                    <small>PREDICTIVE INTELLIGENCE</small>
                    <h3>AI Business Insights</h3>
                </div>
                <span class="demo-tag">Insights module</span>
            </div>

            <div class="insight-card">
                <div class="insight-icon">✧</div>
                <div>
                    <small>INTELLIGENCE CENTRE</small>
                    <p>
                        Discover business patterns, explore sales
                        forecasts and identify unusual activity.
                    </p>
                </div>
            </div>

            <div class="chart-card">
                <div class="chart-heading">
                    <div>
                        <small>UPCOMING CAPABILITIES</small>
                        <h4>Predictive analysis</h4>
                    </div>
                </div>

                <p class="module-description">
                    Sales forecasting, demand estimation and
                    anomaly detection will be developed here.
                </p>
            </div>

        `
    },

    marketing: {

        title: "VYAPARAIQ / MARKETING STUDIO",

        content: `

            <div class="preview-heading">
                <div>
                    <small>AI MARKETING STUDIO</small>
                    <h3>Marketing Centre</h3>
                </div>
                <span class="demo-tag">Marketing module</span>
            </div>

            <div class="insight-card">
                <div class="insight-icon">◎</div>
                <div>
                    <small>SMART CAMPAIGNS</small>
                    <p>
                        Create marketing campaigns, promotional
                        messages and social media content.
                    </p>
                </div>
            </div>

            <div class="chart-card">
                <h4>Marketing opportunities</h4>
                <p class="module-description">
                    Campaign suggestions, promotional content and
                    marketing calendar features will be developed here.
                </p>
            </div>

        `
    },

    growth: {

        title: "VYAPARAIQ / GROWTH ACTIONS",

        content: `

            <div class="preview-heading">
                <div>
                    <small>GROWTH ACTION CENTRE</small>
                    <h3>Your next business moves</h3>
                </div>
                <span class="demo-tag">Growth module</span>
            </div>

            <div class="insight-card">
                <div class="insight-icon">↗</div>
                <div>
                    <small>SMART RECOMMENDATIONS</small>
                    <p>
                        Turn business performance insights into
                        practical actions and track their progress.
                    </p>
                </div>
            </div>

            <div class="chart-card">
                <h4>Growth opportunities</h4>
                <p class="module-description">
                    Data-backed recommendations, action priorities
                    and progress tracking will be developed here.
                </p>
            </div>

        `
    }

};


// ==========================================
// HELPER FUNCTIONS
// ==========================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}


function currency(value) {

    return new Intl.NumberFormat("en-IN", {

        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2

    }).format(Number(value) || 0);

}


// ==========================================
// CSV PARSER
// ==========================================

function parseCSV(text) {

    const rows = [];

    let row = [];
    let cell = "";
    let insideQuotes = false;

    for (let i = 0; i < text.length; i++) {

        const char = text[i];
        const next = text[i + 1];

        if (char === '"' && insideQuotes && next === '"') {

            cell += '"';
            i++;

        } else if (char === '"') {

            insideQuotes = !insideQuotes;

        } else if (char === "," && !insideQuotes) {

            row.push(cell.trim());
            cell = "";

        } else if (
            (char === "\n" || char === "\r") &&
            !insideQuotes
        ) {

            if (char === "\r" && next === "\n") {
                i++;
            }

            row.push(cell.trim());

            if (row.some(value => value !== "")) {
                rows.push(row);
            }

            row = [];
            cell = "";

        } else {

            cell += char;

        }

    }

    row.push(cell.trim());

    if (row.some(value => value !== "")) {
        rows.push(row);
    }

    if (insideQuotes) {
        throw new Error("CSV contains an unfinished quoted value.");
    }

    if (rows.length < 2) {
        throw new Error(
            "Your CSV must contain a header and at least one data row."
        );
    }

    const headers = rows[0].map(header =>
        header.replace(/^\uFEFF/, "").trim().toLowerCase()
    );

    const required = ["date", "revenue", "expenses"];

    for (const column of required) {

        if (!headers.includes(column)) {
            throw new Error(`Missing required column: ${column}`);
        }

    }

    const dateIndex = headers.indexOf("date");
    const revenueIndex = headers.indexOf("revenue");
    const expensesIndex = headers.indexOf("expenses");

    return rows.slice(1).map((values, index) => {

        const date = values[dateIndex];

        const revenue = Number(values[revenueIndex]);
        const expenses = Number(values[expensesIndex]);

        if (!date || !Number.isFinite(Date.parse(date))) {

            throw new Error(
                `Invalid date in CSV row ${index + 2}.`
            );

        }

        if (
            values[revenueIndex] === "" ||
            values[expensesIndex] === "" ||
            !Number.isFinite(revenue) ||
            !Number.isFinite(expenses)
        ) {

            throw new Error(
                `Invalid revenue or expenses in CSV row ${index + 2}.`
            );

        }

        return {
            date,
            revenue,
            expenses
        };

    });

}


// ==========================================
// ANALYTICS UPLOAD FUNCTIONALITY
// ==========================================

function setupAnalyticsUpload() {

    const fileInput = document.getElementById("csvFile");

    const selectedFile = document.getElementById("selectedFile");

    const analyseButton = document.getElementById("analyseButton");

    const message = document.getElementById("analysisMessage");

    const results = document.getElementById("analysisResults");

    if (
        !fileInput ||
        !selectedFile ||
        !analyseButton ||
        !message ||
        !results
    ) {
        return;
    }

    let currentFile = null;


    // FILE SELECTION

    fileInput.addEventListener("change", () => {

        currentFile = fileInput.files[0] || null;

        results.innerHTML = "";

        if (
            currentFile &&
            !currentFile.name.toLowerCase().endsWith(".csv")
        ) {

            currentFile = null;

            fileInput.value = "";

            selectedFile.textContent = "Please select a CSV file.";

            analyseButton.disabled = true;

            message.textContent = "Invalid file format.";

            message.className = "analysis-message error";

            return;

        }

        selectedFile.textContent = currentFile
            ? `Selected: ${currentFile.name}`
            : "No file selected";

        analyseButton.disabled = !currentFile;

        message.textContent = currentFile
            ? "Your file is ready for analysis."
            : "Upload your CSV file to get started.";

        message.className = "analysis-message";

    });


    // ANALYSE BUTTON

    analyseButton.addEventListener("click", async () => {

        if (!currentFile) return;

        const fileBeingAnalysed = currentFile;

        try {

            analyseButton.disabled = true;

            analyseButton.textContent = "Analysing your data...";

            message.textContent = "Reading your CSV file...";

            message.className = "analysis-message";

            const csvText = await fileBeingAnalysed.text();

            const records = parseCSV(csvText);

            message.textContent = "Connecting to VyaparaIQ backend...";


            // SEND DATA TO BACKEND

            const response = await fetch(`${API_URL}/api/analyse`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    records: records
                })

            });


            const data = await response.json();

            if (!response.ok) {

                throw new Error(
                    data.detail || "Business analysis failed."
                );

            }

            if (!data.success || !data.analysis) {

                throw new Error(
                    "The backend returned an invalid response."
                );

            }


            // DISPLAY RESULTS

            displayAnalysisResults(data.analysis);

            message.textContent =
                "Business analysis completed successfully!";

            message.className = "analysis-message success";


        } catch (error) {

            console.error("Analytics error:", error);

            message.textContent = error.message;

            message.className = "analysis-message error";

            results.innerHTML = "";


        } finally {

            analyseButton.disabled = !currentFile;

            analyseButton.textContent =
                "Analyse business data →";

        }

    });

}


// ==========================================
// DISPLAY INTERACTIVE ANALYTICS RESULTS
// ==========================================

function displayAnalysisResults(data) {

    const results = document.getElementById("analysisResults");

    if (!results) return;


    // MONTHLY PERFORMANCE DATA

    const monthly = Array.isArray(data.monthly_performance)
        ? data.monthly_performance
        : [];


    // ======================================
    // MONTHLY REVENUE GROWTH
    // ======================================

    const latestMonth = monthly[monthly.length - 1];

    const previousMonth = monthly[monthly.length - 2];

    let revenueGrowth = null;

    if (latestMonth && previousMonth) {

        const previousRevenue =
            Number(previousMonth.revenue) || 0;

        const latestRevenue =
            Number(latestMonth.revenue) || 0;

        if (previousRevenue !== 0) {

            revenueGrowth =
                ((latestRevenue - previousRevenue) /
                previousRevenue) * 100;

        }

    }


    const growthText = revenueGrowth === null
        ? "Not enough monthly data"
        : `${revenueGrowth >= 0 ? "+" : ""}${revenueGrowth.toFixed(2)}%`;


    // ======================================
    // BEST PERFORMING MONTH
    // ======================================

    const bestMonth = monthly.length
        ? monthly.reduce((best, item) =>

            Number(item.profit) > Number(best.profit)
                ? item
                : best

        )
        : null;


    const bestMonthText = bestMonth
        ? escapeHTML(bestMonth.month)
        : "No data available";


    // ======================================
    // CHART SCALING
    // ======================================

    const maxValue = Math.max(

        1,

        ...monthly.flatMap(item => [

            Number(item.revenue) || 0,

            Number(item.expenses) || 0

        ])

    );


    // ======================================
    // DYNAMIC REVENUE AND EXPENSE BARS
    // ======================================

    const chartBars = monthly.map(item => {

        const revenue = Number(item.revenue) || 0;

        const expenses = Number(item.expenses) || 0;

        const revenueHeight = Math.max(
            2,
            (revenue / maxValue) * 100
        );

        const expenseHeight = Math.max(
            2,
            (expenses / maxValue) * 100
        );

        return `

            <div class="dynamic-chart-column">

                <div class="bar-pair">

                    <div
                        class="dynamic-bar revenue-bar"
                        style="height:${revenueHeight}%"
                        title="Revenue: ${currency(revenue)}">
                    </div>

                    <div
                        class="dynamic-bar expense-bar"
                        style="height:${expenseHeight}%"
                        title="Expenses: ${currency(expenses)}">
                    </div>

                </div>

                <small>${escapeHTML(item.month)}</small>

            </div>

        `;

    }).join("");


    // ======================================
    // MONTHLY PERFORMANCE TABLE
    // ======================================

    const monthlyRows = monthly.map(item => `

        <div class="monthly-row">

            <strong>${escapeHTML(item.month)}</strong>

            <span>
                Revenue: ${currency(item.revenue)}
            </span>

            <span>
                Expenses: ${currency(item.expenses)}
            </span>

            <span>
                Profit: ${currency(item.profit)}
            </span>

        </div>

    `).join("");


    // ======================================
    // COMPLETE ANALYTICS DASHBOARD
    // ======================================

    results.innerHTML = `

        <div class="results-heading">

            <small>VYAPARAIQ BUSINESS REPORT</small>

            <h3>Your analysis results</h3>

            <p>
                Based on ${Number(data.total_records) || 0}
                valid sales records.
            </p>

        </div>


        <!-- BUSINESS METRICS -->

        <div class="metric-grid">

            <div class="metric-card">

                <small>Total revenue</small>

                <h3>${currency(data.total_revenue)}</h3>

            </div>


            <div class="metric-card">

                <small>Total expenses</small>

                <h3>${currency(data.total_expenses)}</h3>

            </div>


            <div class="metric-card">

                <small>Net profit</small>

                <h3>${currency(data.net_profit)}</h3>

                <span class="metric-up">
                    Calculated profit
                </span>

            </div>


            <div class="metric-card">

                <small>Profit margin</small>

                <h3>
                    ${(Number(data.profit_margin_percent) || 0).toFixed(2)}%
                </h3>

            </div>

        </div>


        <!-- SMART BUSINESS INSIGHTS -->

        <div class="metric-grid">

            <div class="metric-card">

                <small>Monthly revenue growth</small>

                <h3>${growthText}</h3>

                <span class="metric-up">
                    Month-over-month
                </span>

            </div>


            <div class="metric-card">

                <small>Best performing month</small>

                <h3>${bestMonthText}</h3>

                <span class="metric-up">
                    Highest monthly profit
                </span>

            </div>

        </div>


        <!-- DYNAMIC REVENUE CHART -->

        <div class="chart-card dynamic-chart-card">

            <div class="chart-heading">

                <div>

                    <small>BUSINESS PERFORMANCE</small>

                    <h4>Revenue vs Expenses</h4>

                </div>

                <span>Monthly comparison</span>

            </div>


            <div class="chart-legend">

                <span>
                    <i class="legend-revenue"></i>
                    Revenue
                </span>

                <span>
                    <i class="legend-expenses"></i>
                    Expenses
                </span>

            </div>


            <div class="dynamic-chart">

                ${monthly.length
                    ? chartBars
                    : "<p>No monthly data available.</p>"
                }

            </div>

        </div>


        <!-- MONTHLY PERFORMANCE -->

        <div class="chart-card monthly-results">

            <div class="chart-heading">

                <div>

                    <small>MONTHLY PERFORMANCE</small>

                    <h4>Detailed revenue breakdown</h4>

                </div>

            </div>


            <div class="monthly-list">

                ${monthlyRows ||
                    "<p>No monthly records available.</p>"
                }

            </div>

        </div>

    `;

}


// ==========================================
// DASHBOARD NAVIGATION
// ==========================================

sidebarButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedView = button.dataset.view;

        const view = dashboardViews[selectedView];


        if (!view || !previewMain) {

            console.error(
                "Dashboard view not found:",
                selectedView
            );

            return;

        }


        // DISPLAY SELECTED DASHBOARD

        previewMain.innerHTML = view.content;


        // UPDATE PAGE TITLE

        if (previewPageTitle) {

            previewPageTitle.textContent = view.title;

        }


        // UPDATE ACTIVE SIDEBAR BUTTON

        sidebarButtons.forEach(item => {

            const isActive = item === button;

            item.classList.toggle("active", isActive);

            item.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


        // INITIALIZE ANALYTICS UPLOAD

        if (selectedView === "analytics") {

            setupAnalyticsUpload();

        }

    });

});


// ==========================================
// BACKEND HEALTH CHECK
// ==========================================

async function checkBackend() {

    try {

        const response = await fetch(`${API_URL}/health`);

        if (!response.ok) {

            throw new Error(
                "Backend health check failed."
            );

        }

        const data = await response.json();

        console.log(
            "VyaparaIQ backend:",
            data.status
        );


    } catch (error) {

        console.error(
            "Backend connection unavailable:",
            error.message
        );

    }

}


// ==========================================
// INITIALIZE VYAPARAIQ
// ==========================================

checkBackend();

console.log("VyaparaIQ application initialized successfully.");
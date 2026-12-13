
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

const overviewContent = previewMain ? previewMain.innerHTML : "";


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
        <p>Select a CSV file containing date, revenue and expenses.</p>

        <label for="csvFile" class="csv-upload-label">
            <span class="upload-symbol">↑</span>
            <strong>Choose CSV file</strong>
            <small>Click here to browse your files</small>
        </label>

        <input type="file" id="csvFile" accept=".csv,text/csv" hidden>

        <div id="selectedFile" class="selected-file">
            No file selected
        </div>

        <button type="button" id="analyseButton" class="analyse-button" disabled>
            Analyse business data →
        </button>

        <div id="analysisMessage" class="analysis-message" role="status">
            Upload your CSV file to get started.
        </div>
    </div>

    <div id="analysisResults" class="analysis-results" aria-live="polite"></div>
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


function formatNumber(value) {
    return new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 2
    }).format(Number(value) || 0);
}


function percentageChange(current, previous) {
    if (!Number.isFinite(current) || !Number.isFinite(previous)) {
        return null;
    }

    if (previous === 0) {
        return null;
    }

    return ((current - previous) / Math.abs(previous)) * 100;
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
            throw new Error(`Invalid date in CSV row ${index + 2}.`);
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

        if (revenue < 0 || expenses < 0) {
            throw new Error(
                `Negative revenue or expenses found in CSV row ${index + 2}.`
            );
        }

        return { date, revenue, expenses };
    });
}


// ==========================================
// BUSINESS HEALTH SCORE
// ==========================================

function calculateBusinessHealthScore(data, monthly) {
    const revenue = Number(data.total_revenue) || 0;
    const expenses = Number(data.total_expenses) || 0;
    const netProfit = Number(data.net_profit) || 0;

    const margin = Number.isFinite(Number(data.profit_margin_percent))
        ? Number(data.profit_margin_percent)
        : revenue > 0
            ? (netProfit / revenue) * 100
            : 0;

    // VALIDATE AND SORT MONTHLY DATA

    const months = Array.isArray(monthly)
        ? monthly
            .filter(item =>
                item &&
                Number.isFinite(Number(item.revenue)) &&
                Number.isFinite(Number(item.expenses))
            )
            .map(item => ({
                month: String(item.month || ""),
                revenue: Number(item.revenue),
                expenses: Number(item.expenses),
                profit: Number.isFinite(Number(item.profit))
                    ? Number(item.profit)
                    : Number(item.revenue) - Number(item.expenses)
            }))
            .sort((a, b) => a.month.localeCompare(b.month))
        : [];

    // INSUFFICIENT DATA

    if (revenue <= 0 || months.length === 0) {
        return {
            score: 0,
            rawScore: 0,
            status: "Insufficient data",
            description: "Not enough valid financial data to assess business health.",
            color: "#f5b942",
            confidence: "Very low",
            breakdown: {
                profitability: 0,
                latestProfitability: 0,
                revenueTrend: 0,
                expenseControl: 0,
                dataCoverage: 0
            }
        };
    }

    // 1. PROFITABILITY — 30 POINTS

    let profitabilityScore = 0;

    if (margin >= 20) profitabilityScore = 30;
    else if (margin >= 15) profitabilityScore = 27;
    else if (margin >= 10) profitabilityScore = 24;
    else if (margin >= 5) profitabilityScore = 18;
    else if (margin > 0) profitabilityScore = 12;
    else if (margin === 0) profitabilityScore = 0;

    // 2. LATEST MONTH PERFORMANCE — 20 POINTS

    const latest = months[months.length - 1];

    const latestProfit = latest.profit;
    const latestRevenue = latest.revenue;

    const latestMargin = latestRevenue > 0
        ? (latestProfit / latestRevenue) * 100
        : 0;

    let latestProfitabilityScore = 0;

    if (latestProfit > 0) {
        if (latestMargin >= 20) latestProfitabilityScore = 20;
        else if (latestMargin >= 10) latestProfitabilityScore = 17;
        else if (latestMargin >= 5) latestProfitabilityScore = 14;
        else latestProfitabilityScore = 10;
    } else if (latestProfit === 0) {
        latestProfitabilityScore = 0;
    }

    // 3. REVENUE STABILITY — 20 POINTS

    let revenueTrendScore = 10;

    if (months.length >= 2) {
        const growthRates = [];
        const recentMonths = months.slice(-6);

        for (let i = 1; i < recentMonths.length; i++) {
            const current = recentMonths[i].revenue;
            const previous = recentMonths[i - 1].revenue;

            if (previous > 0) {
                growthRates.push(
                    ((current - previous) / previous) * 100
                );
            }
        }

        if (growthRates.length > 0) {
            const averageGrowth =
                growthRates.reduce((sum, value) => sum + value, 0) /
                growthRates.length;

            const positiveMonths = growthRates.filter(
                value => value > 0
            ).length;

            const positiveRatio = positiveMonths / growthRates.length;

            if (averageGrowth >= 5 && positiveRatio >= 0.6) {
                revenueTrendScore = 20;
            } else if (averageGrowth >= 2) {
                revenueTrendScore = 17;
            } else if (averageGrowth >= 0) {
                revenueTrendScore = 14;
            } else if (averageGrowth >= -5) {
                revenueTrendScore = 10;
            } else if (averageGrowth >= -10) {
                revenueTrendScore = 6;
            } else {
                revenueTrendScore = 2;
            }
        }
    }

    // 4. EXPENSE MANAGEMENT — 20 POINTS

    let expenseControlScore = 10;

    if (months.length >= 2) {
        const expenseGrowthDifferences = [];
        const recentMonths = months.slice(-6);

        for (let i = 1; i < recentMonths.length; i++) {
            const current = recentMonths[i];
            const previous = recentMonths[i - 1];

            if (previous.revenue > 0 && previous.expenses > 0) {
                const revenueGrowth =
                    ((current.revenue - previous.revenue) /
                    previous.revenue) * 100;

                const expenseGrowth =
                    ((current.expenses - previous.expenses) /
                    previous.expenses) * 100;

                expenseGrowthDifferences.push(
                    expenseGrowth - revenueGrowth
                );
            }
        }

        if (expenseGrowthDifferences.length > 0) {
            const averageDifference =
                expenseGrowthDifferences.reduce(
                    (sum, value) => sum + value, 0
                ) / expenseGrowthDifferences.length;

            if (averageDifference <= -5) {
                expenseControlScore = 20;
            } else if (averageDifference <= 0) {
                expenseControlScore = 17;
            } else if (averageDifference <= 5) {
                expenseControlScore = 14;
            } else if (averageDifference <= 10) {
                expenseControlScore = 9;
            } else {
                expenseControlScore = 4;
            }
        } else {
            const expenseRatio = (expenses / revenue) * 100;

            if (expenseRatio <= 70) expenseControlScore = 20;
            else if (expenseRatio <= 85) expenseControlScore = 15;
            else if (expenseRatio <= 100) expenseControlScore = 8;
            else expenseControlScore = 2;
        }
    } else {
        const expenseRatio = (expenses / revenue) * 100;

        if (expenseRatio <= 70) expenseControlScore = 20;
        else if (expenseRatio <= 85) expenseControlScore = 15;
        else if (expenseRatio <= 100) expenseControlScore = 8;
        else expenseControlScore = 2;
    }

    // 5. DATA RELIABILITY — 10 POINTS

    let dataCoverageScore = 0;
    let confidence = "Very low";

    if (months.length >= 12) {
        dataCoverageScore = 10;
        confidence = "High";
    } else if (months.length >= 6) {
        dataCoverageScore = 8;
        confidence = "Good";
    } else if (months.length >= 3) {
        dataCoverageScore = 6;
        confidence = "Limited";
    } else if (months.length === 2) {
        dataCoverageScore = 4;
        confidence = "Low";
    } else {
        dataCoverageScore = 2;
        confidence = "Very low";
    }

    // FINAL SCORE
    // The displayed score is the exact sum of all five categories.
    // Data confidence is displayed separately and does not multiply
    // or reduce the score.

    const rawScore =
        profitabilityScore +
        latestProfitabilityScore +
        revenueTrendScore +
        expenseControlScore +
        dataCoverageScore;

    const score = Math.max(0, Math.min(100, rawScore));

    // BUSINESS STATUS

    let status = "Critical";
    let description = "Your business needs immediate attention.";
    let color = "#ff647c";

    if (score >= 80) {
        status = "Excellent";
        description = "Your business shows strong financial performance.";
        color = "#36d9a0";
    } else if (score >= 65) {
        status = "Good";
        description = "Your business is performing reasonably well.";
        color = "#70d9b0";
    } else if (score >= 45) {
        status = "Moderate";
        description = "Some business areas need improvement.";
        color = "#f5b942";
    }

    if (months.length < 6) {
        description +=
            " This assessment uses limited historical data and should be treated cautiously.";
    }

    return {
        score,
        rawScore: score,
        status,
        description,
        color,
        confidence,
        breakdown: {
            profitability: profitabilityScore,
            latestProfitability: latestProfitabilityScore,
            revenueTrend: revenueTrendScore,
            expenseControl: expenseControlScore,
            dataCoverage: dataCoverageScore
        }
    };
}


// ==========================================
// SMART BUSINESS PROBLEM DETECTOR
// ==========================================

function detectBusinessProblems(data, monthly) {
    const alerts = [];
    const recommendations = [];

    const totalRevenue = Number(data.total_revenue) || 0;
    const totalExpenses = Number(data.total_expenses) || 0;
    const totalProfit = Number(data.net_profit) || 0;
    const margin = Number(data.profit_margin_percent) || 0;

    const sortedMonthly = [...monthly].sort((a, b) =>
        String(a.month || "").localeCompare(String(b.month || ""))
    );

    const latest = sortedMonthly[sortedMonthly.length - 1];
    const previous = sortedMonthly[sortedMonthly.length - 2];

    if (!latest || !previous) {
        alerts.push({
            level: "info",
            title: "More data needed",
            evidence: "At least two different months are required for month-to-month comparisons.",
            action: "Upload additional monthly sales records to enable trend-based business monitoring."
        });
    } else {
        const latestRevenue = Number(latest.revenue) || 0;
        const previousRevenue = Number(previous.revenue) || 0;

        const latestExpenses = Number(latest.expenses) || 0;
        const previousExpenses = Number(previous.expenses) || 0;

        const latestProfit = Number(latest.profit) || 0;
        const previousProfit = Number(previous.profit) || 0;

        const revenueGrowth = percentageChange(
            latestRevenue,
            previousRevenue
        );

        const expenseGrowth = percentageChange(
            latestExpenses,
            previousExpenses
        );

        const profitGrowth = percentageChange(
            latestProfit,
            previousProfit
        );

        // REVENUE DECLINE

        if (revenueGrowth !== null && revenueGrowth <= -5) {
            alerts.push({
                level: revenueGrowth <= -15 ? "high" : "medium",
                title: "Revenue decline detected",
                evidence: `Revenue decreased by ${Math.abs(revenueGrowth).toFixed(2)}%, from ${currency(previousRevenue)} to ${currency(latestRevenue)}.`,
                action: "Review sales performance, customer demand, pricing and marketing activity. Identify which products or sales channels contributed to the decline."
            });

            recommendations.push(
                "Investigate the cause of the revenue decline before increasing marketing expenditure."
            );
        }

        // EXPENSE INCREASE

        if (expenseGrowth !== null && expenseGrowth >= 10) {
            alerts.push({
                level: expenseGrowth >= 25 ? "high" : "medium",
                title: "Expense increase detected",
                evidence: `Expenses increased by ${expenseGrowth.toFixed(2)}%, from ${currency(previousExpenses)} to ${currency(latestExpenses)}.`,
                action: "Review supplier costs, operating expenses, inventory purchases and recurring payments. Identify the largest contributors to the increase."
            });

            recommendations.push(
                "Compare current operating costs with the previous month and investigate unusually large expenses."
            );
        } else if (previousExpenses === 0 && latestExpenses > 0) {
            alerts.push({
                level: "info",
                title: "New expenses recorded",
                evidence: `The previous month had no recorded expenses, while the latest month recorded ${currency(latestExpenses)}.`,
                action: "Check whether these are new operating costs, one-time purchases or previously unrecorded expenses."
            });
        }

        // PROFIT DECLINE

        if (
            previousProfit > 0 &&
            latestProfit < previousProfit &&
            profitGrowth !== null &&
            profitGrowth <= -5
        ) {
            alerts.push({
                level: profitGrowth <= -20 ? "high" : "medium",
                title: "Profit is decreasing",
                evidence: `Monthly profit decreased from ${currency(previousProfit)} to ${currency(latestProfit)} (${profitGrowth.toFixed(2)}%).`,
                action: "Examine whether declining sales or increasing costs are reducing profitability. Review margins on your best-selling products."
            });

            recommendations.push(
                "Prioritise profitable products and review costs that are reducing your monthly profit."
            );
        }

        // NEGATIVE MONTHLY PROFIT

        if (latestProfit < 0) {
            alerts.push({
                level: "high",
                title: "Latest month operating loss",
                evidence: `The latest month recorded a loss of ${currency(Math.abs(latestProfit))}. Expenses exceeded revenue.`,
                action: "Review essential and non-essential spending, investigate revenue shortfalls and prepare a short-term cash-flow plan."
            });

            recommendations.push(
                "Investigate the latest month's loss immediately and prioritise essential spending."
            );
        }
    }

    // OVERALL PROFIT MARGIN

    if (totalRevenue > 0 && margin < 10) {
        alerts.push({
            level: margin < 0 ? "high" : "medium",
            title: "Low overall profit margin",
            evidence: `Your overall profit margin is ${margin.toFixed(2)}%.`,
            action: "Review product pricing, discounts, supplier costs and operating expenses to understand where profitability can improve."
        });

        recommendations.push(
            "Review pricing and cost structure to improve the percentage of revenue retained as profit."
        );
    }

    // OVERALL LOSS

    if (totalProfit < 0 && totalRevenue > 0) {
        alerts.push({
            level: "high",
            title: "Overall business loss",
            evidence: `Total expenses exceed total revenue by ${currency(Math.abs(totalProfit))}.`,
            action: "Create a cost-control plan and review revenue-generating activities. Validate the records before making major financial decisions."
        });

        recommendations.push(
            "Prepare a cost-control plan and review the business's main sources of revenue."
        );
    }

    // POSITIVE PERFORMANCE

    if (alerts.length === 0) {
        alerts.push({
            level: "good",
            title: "No major warning detected",
            evidence: "The available data did not trigger the current business risk rules.",
            action: "Continue monitoring revenue, expenses and profit each month. A lack of detected warnings does not guarantee future performance."
        });

        recommendations.push(
            "Maintain regular financial reviews and monitor monthly business trends."
        );
    }

    return {
        alerts,
        recommendations: [...new Set(recommendations)],
        totalRevenue,
        totalExpenses,
        totalProfit,
        margin
    };
}


// ==========================================
// SMART BUSINESS INSIGHTS + ACTION PLAN
// ==========================================

function renderBusinessInsights(data, monthly) {
    const report = detectBusinessProblems(data, monthly);
    const health = calculateBusinessHealthScore(data, monthly);

    const alertCards = report.alerts.map(alert => `
        <article class="business-alert alert-${escapeHTML(alert.level)}">

            <div class="business-alert-heading">
                <span class="alert-indicator">
                    ${
                        alert.level === "high" ? "!" :
                        alert.level === "medium" ? "⚠" :
                        alert.level === "good" ? "✓" : "i"
                    }
                </span>

                <div>
                    <small>${escapeHTML(alert.level.toUpperCase())} PRIORITY</small>
                    <h4>${escapeHTML(alert.title)}</h4>
                </div>
            </div>

            <p class="alert-evidence">
                ${escapeHTML(alert.evidence)}
            </p>

            <div class="alert-action">
                <strong>Recommended action</strong>
                <p>${escapeHTML(alert.action)}</p>
            </div>

        </article>
    `).join("");

    const actionItems = report.recommendations.map(
        (recommendation, index) => `
            <label class="action-plan-item">

                <input
                    type="checkbox"
                    class="action-plan-checkbox"
                    aria-label="Mark action ${index + 1} as completed"
                >

                <span class="action-plan-number">
                    ${index + 1}
                </span>

                <span class="action-plan-text">
                    ${escapeHTML(recommendation)}
                </span>

            </label>
        `
    ).join("");

    return `
        <section class="business-intelligence">

            <!-- BUSINESS HEALTH SCORE -->

            <div class="chart-card business-health-card">

                <div class="chart-heading">
                    <div>
                        <small>BUSINESS PERFORMANCE INDEX</small>
                        <h4>Business Health Score</h4>
                    </div>

                    <span class="demo-tag">0–100 Score</span>
                </div>

                <div class="health-score-layout">

                    <div
                        class="health-score-circle"
                        style="--health-score:${health.score}; --health-color:${health.color};"
                    >
                        <div class="health-score-inner">
                            <strong>${health.score}</strong>
                            <span>OUT OF 100</span>
                        </div>
                    </div>

                    <div class="health-score-details">

                        <span class="health-status"
                            style="color:${health.color}">
                            ${escapeHTML(health.status)}
                        </span>

                        <h4>${escapeHTML(health.description)}</h4>

                        <p>
                            Your score is calculated from profitability,
                            latest-month performance, revenue stability,
                            expense management and data reliability.
                        </p>

                        <p class="health-confidence">
                            Data confidence:
                            <strong>${escapeHTML(health.confidence)}</strong>
                            (${monthly.length} monthly periods analysed)
                        </p>

                        <p class="health-confidence">
                            Score calculation:
                            <strong>
                                ${health.breakdown.profitability}
                                + ${health.breakdown.latestProfitability}
                                + ${health.breakdown.revenueTrend}
                                + ${health.breakdown.expenseControl}
                                + ${health.breakdown.dataCoverage}
                                = ${health.score}/100
                            </strong>
                        </p>

                        ${
                            monthly.length < 6
                                ? `<p class="analysis-disclaimer">
                                    Caution: This dataset contains fewer than
                                    six monthly periods. Data confidence is
                                    limited, so treat this score as preliminary.
                                    The score is not reduced by a confidence
                                    multiplier.
                                   </p>`
                                : ""
                        }

                    </div>

                </div>

                <div class="health-score-breakdown">

                    <div>
                        <span>Profitability</span>
                        <strong>${health.breakdown.profitability}/30</strong>
                    </div>

                    <div>
                        <span>Latest month profit</span>
                        <strong>${health.breakdown.latestProfitability}/20</strong>
                    </div>

                    <div>
                        <span>Revenue stability</span>
                        <strong>${health.breakdown.revenueTrend}/20</strong>
                    </div>

                    <div>
                        <span>Expense management</span>
                        <strong>${health.breakdown.expenseControl}/20</strong>
                    </div>

                    <div>
                        <span>Data reliability</span>
                        <strong>${health.breakdown.dataCoverage}/10</strong>
                    </div>

                </div>

            </div>

            <!-- BUSINESS PROBLEM DETECTOR -->

            <div class="chart-card">

                <div class="chart-heading">
                    <div>
                        <small>SMART BUSINESS INTELLIGENCE</small>
                        <h4>Business Problem Detector</h4>
                    </div>

                    <span class="demo-tag">Rule-based analysis</span>
                </div>

                <p class="module-description">
                    VyaparaIQ has examined your financial data and
                    identified the following performance signals.
                </p>

                <div class="business-alert-list">
                    ${alertCards}
                </div>

            </div>

            <!-- SMART BUSINESS ACTION PLAN -->

            <div class="chart-card recommendation-panel">

                <div class="chart-heading">
                    <div>
                        <small>DECISION SUPPORT SYSTEM</small>
                        <h4>Smart Business Action Plan</h4>
                    </div>

                    <span class="demo-tag">Action tracker</span>
                </div>

                <p class="module-description">
                    Turn business insights into practical tasks.
                    Complete each action to track your progress.
                </p>

                <div class="action-plan-progress">

                    <div class="action-plan-progress-heading">
                        <span>YOUR ACTION PLAN PROGRESS</span>

                        <strong id="actionProgressText">
                            0 / ${report.recommendations.length} completed
                        </strong>
                    </div>

                    <div
                        class="action-plan-progress-track"
                        role="progressbar"
                        aria-label="Action plan completion"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-valuenow="0"
                        id="actionProgressTrack"
                    >
                        <div
                            class="action-plan-progress-fill"
                            id="actionProgressBar"
                        ></div>
                    </div>

                </div>

                <div class="action-plan-list">
                    ${actionItems}
                </div>

            </div>

            <p class="analysis-disclaimer">
                The Business Health Score is an indicative,
                rule-based score calculated from uploaded financial
                data. It is not an ML prediction, credit rating,
                professional audit or guarantee of future performance.
                Its reliability depends on the amount and quality
                of historical data provided.
            </p>

        </section>
    `;
}


// ==========================================
// ACTION PLAN INTERACTIVITY
// ==========================================

function setupActionPlan(container) {
    if (!container) return;

    const checkboxes = container.querySelectorAll(
        ".action-plan-checkbox"
    );

    const progressText = container.querySelector(
        "#actionProgressText"
    );

    const progressBar = container.querySelector(
        "#actionProgressBar"
    );

    const progressTrack = container.querySelector(
        "#actionProgressTrack"
    );

    function updateProgress() {
        const total = checkboxes.length;

        const completed = Array.from(checkboxes).filter(
            checkbox => checkbox.checked
        ).length;

        const percentage = total > 0
            ? (completed / total) * 100
            : 0;

        if (progressText) {
            progressText.textContent =
                `${completed} / ${total} completed`;
        }

        if (progressBar) {
            progressBar.style.width = `${percentage}%`;
        }

        if (progressTrack) {
            progressTrack.setAttribute(
                "aria-valuenow",
                String(Math.round(percentage))
            );
        }
    }

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            const item = checkbox.closest(".action-plan-item");

            if (item) {
                item.classList.toggle(
                    "completed",
                    checkbox.checked
                );
            }

            updateProgress();
        });
    });

    updateProgress();
}


// ==========================================
// PRINT / SAVE AS PDF FEATURE
// ==========================================

function setupPrintReport(container) {
    if (!container) return;

    const printButton = container.querySelector("#printReportButton");

    if (!printButton) return;

    printButton.addEventListener("click", () => {
        window.print();
    });
}


// ==========================================
// PRINT STYLES
// ==========================================

function addPrintStyles() {
    if (document.getElementById("vyaparaiqPrintStyles")) return;

    const style = document.createElement("style");

    style.id = "vyaparaiqPrintStyles";

    style.textContent = `
        @media print {

            @page {
                size: A4;
                margin: 12mm;
            }

            body {
                background: #ffffff !important;
                color: #111827 !important;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }

            body * {
                visibility: hidden !important;
            }

            #analysisResults,
            #analysisResults * {
                visibility: visible !important;
            }

            #analysisResults {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                max-width: 100% !important;
                margin: 0 !important;
                padding: 0 !important;
                background: #ffffff !important;
                color: #111827 !important;
            }

            #analysisResults .print-report-button {
                display: none !important;
            }

            #analysisResults .chart-card,
            #analysisResults .metric-card,
            #analysisResults .business-alert,
            #analysisResults .health-score-breakdown > div {
                break-inside: avoid;
                page-break-inside: avoid;
                box-shadow: none !important;
            }

            #analysisResults .chart-card,
            #analysisResults .metric-card {
                background: #ffffff !important;
                color: #111827 !important;
                border: 1px solid #d1d5db !important;
            }

            #analysisResults h3,
            #analysisResults h4,
            #analysisResults strong,
            #analysisResults p,
            #analysisResults span,
            #analysisResults small {
                color: #111827 !important;
            }

            #analysisResults .analysis-disclaimer {
                color: #374151 !important;
            }

            #analysisResults .dynamic-chart {
                break-inside: avoid;
            }

            #analysisResults .monthly-row {
                color: #111827 !important;
                border-bottom: 1px solid #d1d5db !important;
            }

            #analysisResults .action-plan-checkbox {
                appearance: auto !important;
            }
        }
    `;

    document.head.appendChild(style);
}

addPrintStyles();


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

    analyseButton.addEventListener("click", async () => {
        if (!currentFile) return;

        try {
            analyseButton.disabled = true;
            analyseButton.textContent = "Analysing your data...";

            message.textContent = "Reading your CSV file...";
            message.className = "analysis-message";

            const csvText = await currentFile.text();
            const records = parseCSV(csvText);

            message.textContent = "Connecting to VyaparaIQ backend...";

            const response = await fetch(`${API_URL}/api/analyse`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ records })
            });

            let data;

            try {
                data = await response.json();
            } catch {
                throw new Error(
                    "The backend returned an invalid response."
                );
            }

            if (!response.ok) {
                const detail = data.detail;

                throw new Error(
                    typeof detail === "string"
                        ? detail
                        : "Business analysis failed. Check your backend."
                );
            }

            if (!data.success || !data.analysis) {
                throw new Error(
                    "The backend returned an invalid analysis response."
                );
            }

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
            analyseButton.textContent = "Analyse business data →";
        }
    });
}


// ==========================================
// DISPLAY INTERACTIVE ANALYTICS RESULTS
// ==========================================

function displayAnalysisResults(data) {
    const results = document.getElementById("analysisResults");

    if (!results) return;

    const monthly = Array.isArray(data.monthly_performance)
        ? data.monthly_performance
        : [];

    // MONTHLY REVENUE GROWTH

    const latestMonth = monthly[monthly.length - 1];
    const previousMonth = monthly[monthly.length - 2];

    let revenueGrowth = null;

    if (latestMonth && previousMonth) {
        revenueGrowth = percentageChange(
            Number(latestMonth.revenue) || 0,
            Number(previousMonth.revenue) || 0
        );
    }

    const growthText = revenueGrowth === null
        ? "Not enough monthly data"
        : `${revenueGrowth >= 0 ? "+" : ""}${revenueGrowth.toFixed(2)}%`;

    // BEST PERFORMING MONTH

    const bestMonth = monthly.length
        ? monthly.reduce((best, item) =>
            Number(item.profit) > Number(best.profit) ? item : best
        )
        : null;

    const bestMonthText = bestMonth
        ? escapeHTML(bestMonth.month)
        : "No data available";

    // CHART SCALING

    const maxValue = Math.max(
        1,
        ...monthly.flatMap(item => [
            Number(item.revenue) || 0,
            Number(item.expenses) || 0
        ])
    );

    // REVENUE AND EXPENSE BARS

    const chartBars = monthly.map(item => {
        const revenue = Number(item.revenue) || 0;
        const expenses = Number(item.expenses) || 0;

        const revenueHeight = Math.max(2, (revenue / maxValue) * 100);
        const expenseHeight = Math.max(2, (expenses / maxValue) * 100);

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

    // MONTHLY PERFORMANCE TABLE

    const monthlyRows = monthly.map(item => `
        <div class="monthly-row">
            <strong>${escapeHTML(item.month)}</strong>

            <span>Revenue: ${currency(item.revenue)}</span>
            <span>Expenses: ${currency(item.expenses)}</span>
            <span>Profit: ${currency(item.profit)}</span>
        </div>
    `).join("");

    // SMART BUSINESS INTELLIGENCE

    const businessInsightsHTML = renderBusinessInsights(data, monthly);

    // COMPLETE ANALYTICS DASHBOARD

    results.innerHTML = `
        <div class="results-heading">

            <div>
                <small>VYAPARAIQ BUSINESS REPORT</small>
                <h3>Your analysis results</h3>

                <p>
                    Based on ${Number(data.total_records) || 0}
                    valid sales records.
                </p>
            </div>

            <button
                type="button"
                id="printReportButton"
                class="analyse-button print-report-button"
            >
                Print / Save as PDF
            </button>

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
                <span class="metric-up">Calculated profit</span>
            </div>

            <div class="metric-card">
                <small>Profit margin</small>
                <h3>
                    ${(Number(data.profit_margin_percent) || 0).toFixed(2)}%
                </h3>
            </div>

        </div>

        <!-- SMART PERFORMANCE METRICS -->

        <div class="metric-grid">

            <div class="metric-card">
                <small>Monthly revenue growth</small>
                <h3>${growthText}</h3>
                <span class="metric-up">Month-over-month</span>
            </div>

            <div class="metric-card">
                <small>Best performing month</small>
                <h3>${bestMonthText}</h3>
                <span class="metric-up">Highest monthly profit</span>
            </div>

        </div>

        <!-- BUSINESS INTELLIGENCE -->

        ${businessInsightsHTML}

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
                ${
                    monthly.length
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
                ${
                    monthlyRows ||
                    "<p>No monthly records available.</p>"
                }
            </div>

        </div>
    `;

    setupActionPlan(results);
    setupPrintReport(results);
}


// ==========================================
// DASHBOARD NAVIGATION
// ==========================================

sidebarButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedView = button.dataset.view;
        const view = dashboardViews[selectedView];

        if (!view || !previewMain) {
            console.error("Dashboard view not found:", selectedView);
            return;
        }

        previewMain.innerHTML = view.content;

        if (previewPageTitle) {
            previewPageTitle.textContent = view.title;
        }

        sidebarButtons.forEach(item => {
            const isActive = item === button;

            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });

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
            throw new Error("Backend health check failed.");
        }

        const data = await response.json();

        console.log("VyaparaIQ backend:", data.status);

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
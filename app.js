// State management
let currentScale = 1.0;
let isDarkTheme = true;

// Chart instances
let lineChartInstance = null;
let pieChartInstance = null;
let histogramChartInstance = null;

// Color palettes for data visualization
const chartColors = {
    blue: {
        solid: '#3b82f6',
        gradientStart: 'rgba(59, 130, 246, 0.4)',
        gradientStop: 'rgba(59, 130, 246, 0.01)'
    },
    purple: {
        solid: '#a855f7',
        gradientStart: 'rgba(168, 85, 247, 0.4)',
        gradientStop: 'rgba(168, 85, 247, 0.01)'
    },
    amber: {
        solid: '#f59e0b',
        solidHover: '#d97706'
    },
    palette: [
        '#3b82f6', // Blue
        '#a855f7', // Purple
        '#10b981', // Emerald
        '#f59e0b', // Amber
        '#ec4899', // Pink
        '#6366f1'  // Indigo
    ]
};

// Get style values based on theme
function getThemeStyles() {
    const isDark = document.body.classList.contains('dark-theme');
    return {
        textColor: isDark ? '#94a3b8' : '#64748b',
        gridColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
        tooltipBg: isDark ? '#0f172a' : '#ffffff',
        tooltipColor: isDark ? '#f8fafc' : '#0f172a',
        tooltipBorderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)'
    };
}

// Generate random number helper
function randomRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Data generator for Line Chart (Revenue & Expenses)
function generateLineData(scale) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const revenue = [];
    const expenses = [];
    
    let baseRevenue = 15000;
    let baseExpenses = 10000;
    
    for (let i = 0; i < 12; i++) {
        // Add random growth trends
        baseRevenue += randomRange(1000, 4000);
        baseExpenses += randomRange(500, 2200);
        
        revenue.push(Math.round(baseRevenue * scale));
        expenses.push(Math.round(baseExpenses * scale));
    }
    
    return { labels: months, revenue, expenses };
}

// Data generator for Pie Chart (Traffic Sources)
function generatePieData(scale) {
    const sources = ['Organic Search', 'Direct Traffic', 'Social Media', 'Referrals', 'Email Campaigns'];
    // Relative weights
    const baseWeights = [40, 25, 18, 10, 7];
    const data = baseWeights.map(w => Math.round(w * randomRange(85, 115) / 100 * scale * 100));
    
    return { labels: sources, data };
}

// Data generator for Histogram Chart (Age Distribution)
function generateHistogramData(scale) {
    // Standard normal-like distribution (Bell Curve) representation
    const ageGroups = ['10-19', '20-29', '30-39', '40-49', '50-59', '60-69', '70-79'];
    const baseCounts = [85, 240, 480, 420, 290, 150, 60];
    
    const data = baseCounts.map(count => {
        const noise = randomRange(90, 110) / 100;
        return Math.round(count * noise * scale);
    });
    
    return { labels: ageGroups, data };
}

// Initialize Line Chart
function initLineChart() {
    const ctx = document.getElementById('lineChart').getContext('2d');
    const dataSet = generateLineData(currentScale);
    const styles = getThemeStyles();
    
    // Create background gradients
    const revGradient = ctx.createLinearGradient(0, 0, 0, 300);
    revGradient.addColorStop(0, chartColors.blue.gradientStart);
    revGradient.addColorStop(1, chartColors.blue.gradientStop);
    
    const expGradient = ctx.createLinearGradient(0, 0, 0, 300);
    expGradient.addColorStop(0, chartColors.purple.gradientStart);
    expGradient.addColorStop(1, chartColors.purple.gradientStop);
    
    lineChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dataSet.labels,
            datasets: [
                {
                    label: 'Gross Revenue ($)',
                    data: dataSet.revenue,
                    borderColor: chartColors.blue.solid,
                    backgroundColor: revGradient,
                    fill: true,
                    tension: 0.35,
                    borderWidth: 3,
                    pointBackgroundColor: chartColors.blue.solid,
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                },
                {
                    label: 'Operating Expenses ($)',
                    data: dataSet.expenses,
                    borderColor: chartColors.purple.solid,
                    backgroundColor: expGradient,
                    fill: true,
                    tension: 0.35,
                    borderWidth: 3,
                    pointBackgroundColor: chartColors.purple.solid,
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: styles.textColor,
                        font: { family: 'Outfit', size: 12, weight: '500' },
                        padding: 20,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: styles.tooltipBg,
                    titleColor: styles.tooltipColor,
                    bodyColor: styles.tooltipColor,
                    borderColor: styles.tooltipBorderColor,
                    borderWidth: 1,
                    padding: 12,
                    titleFont: { family: 'Outfit', weight: 'bold' },
                    bodyFont: { family: 'Plus Jakarta Sans' },
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label.split(' ($')[0]}: $${context.raw.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: styles.gridColor },
                    ticks: {
                        color: styles.textColor,
                        font: { family: 'Plus Jakarta Sans', size: 11 }
                    }
                },
                y: {
                    grid: { color: styles.gridColor },
                    ticks: {
                        color: styles.textColor,
                        font: { family: 'Plus Jakarta Sans', size: 11 },
                        callback: function(value) {
                            return '$' + (value >= 1000 ? (value / 1000) + 'k' : value);
                        }
                    }
                }
            }
        }
    });
}

// Initialize Pie Chart
function initPieChart() {
    const ctx = document.getElementById('pieChart').getContext('2d');
    const dataSet = generatePieData(currentScale);
    const styles = getThemeStyles();
    
    pieChartInstance = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: dataSet.labels,
            datasets: [{
                data: dataSet.data,
                backgroundColor: chartColors.palette.slice(0, 5),
                borderWidth: document.body.classList.contains('dark-theme') ? 3 : 2,
                borderColor: document.body.classList.contains('dark-theme') ? '#121929' : '#ffffff',
                hoverOffset: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: styles.textColor,
                        font: { family: 'Plus Jakarta Sans', size: 11 },
                        padding: 15,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: styles.tooltipBg,
                    titleColor: styles.tooltipColor,
                    bodyColor: styles.tooltipColor,
                    borderColor: styles.tooltipBorderColor,
                    borderWidth: 1,
                    padding: 12,
                    titleFont: { family: 'Outfit', weight: 'bold' },
                    bodyFont: { family: 'Plus Jakarta Sans' },
                    callbacks: {
                        label: function(context) {
                            const sum = context.dataset.data.reduce((a, b) => a + b, 0);
                            const val = context.raw;
                            const percentage = Math.round((val / sum) * 100);
                            return ` ${context.label}: ${val.toLocaleString()} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Initialize Histogram (Bar Chart configured as a Histogram)
function initHistogramChart() {
    const ctx = document.getElementById('histogramChart').getContext('2d');
    const dataSet = generateHistogramData(currentScale);
    const styles = getThemeStyles();
    
    histogramChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: dataSet.labels,
            datasets: [{
                label: 'Customer Count',
                data: dataSet.data,
                backgroundColor: chartColors.amber.solid,
                hoverBackgroundColor: chartColors.amber.solidHover,
                borderRadius: 4,
                // In histograms, spacing is typically minimized to represent continuous data distribution
                barPercentage: 0.98,
                categoryPercentage: 0.98
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false // No legend needed for single dataset histogram
                },
                tooltip: {
                    backgroundColor: styles.tooltipBg,
                    titleColor: styles.tooltipColor,
                    bodyColor: styles.tooltipColor,
                    borderColor: styles.tooltipBorderColor,
                    borderWidth: 1,
                    padding: 12,
                    titleFont: { family: 'Outfit', weight: 'bold' },
                    bodyFont: { family: 'Plus Jakarta Sans' },
                    callbacks: {
                        title: function(context) {
                            return `Age Group: ${context[0].label}`;
                        },
                        label: function(context) {
                            return `Customers: ${context.raw.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false // Typical for histograms to keep X clean
                    },
                    ticks: {
                        color: styles.textColor,
                        font: { family: 'Plus Jakarta Sans', size: 11 }
                    },
                    title: {
                        display: true,
                        text: 'Age Intervals',
                        color: styles.textColor,
                        font: { family: 'Outfit', size: 12, weight: 'bold' }
                    }
                },
                y: {
                    grid: { color: styles.gridColor },
                    ticks: {
                        color: styles.textColor,
                        font: { family: 'Plus Jakarta Sans', size: 11 }
                    },
                    title: {
                        display: true,
                        text: 'Frequency (Count)',
                        color: styles.textColor,
                        font: { family: 'Outfit', size: 12, weight: 'bold' }
                    }
                }
            }
        }
    });
}

// Update charts with updated global scale
function updateAllCharts() {
    const styles = getThemeStyles();
    
    // 1. Update Line Chart
    if (lineChartInstance) {
        const lineData = generateLineData(currentScale);
        lineChartInstance.data.datasets[0].data = lineData.revenue;
        lineChartInstance.data.datasets[1].data = lineData.expenses;
        lineChartInstance.update();
    }
    
    // 2. Update Pie Chart
    if (pieChartInstance) {
        const pieData = generatePieData(currentScale);
        pieChartInstance.data.datasets[0].data = pieData.data;
        pieChartInstance.update();
    }
    
    // 3. Update Histogram
    if (histogramChartInstance) {
        const histData = generateHistogramData(currentScale);
        histogramChartInstance.data.datasets[0].data = histData.data;
        histogramChartInstance.update();
    }
}

// Update charts style properties during theme toggling
function updateChartsTheme() {
    const styles = getThemeStyles();
    const isDark = document.body.classList.contains('dark-theme');
    
    const charts = [lineChartInstance, pieChartInstance, histogramChartInstance];
    
    charts.forEach(chart => {
        if (!chart) return;
        
        // Update Legend text styles
        if (chart.options.plugins.legend && chart.options.plugins.legend.labels) {
            chart.options.plugins.legend.labels.color = styles.textColor;
        }
        
        // Update Tooltips style
        if (chart.options.plugins.tooltip) {
            chart.options.plugins.tooltip.backgroundColor = styles.tooltipBg;
            chart.options.plugins.tooltip.titleColor = styles.tooltipColor;
            chart.options.plugins.tooltip.bodyColor = styles.tooltipColor;
            chart.options.plugins.tooltip.borderColor = styles.tooltipBorderColor;
        }
        
        // Update Scales config
        if (chart.options.scales) {
            Object.keys(chart.options.scales).forEach(scaleKey => {
                const scale = chart.options.scales[scaleKey];
                if (scale.grid) scale.grid.color = styles.gridColor;
                if (scale.ticks) scale.ticks.color = styles.textColor;
                if (scale.title) scale.title.color = styles.textColor;
            });
        }
        
        // Specific edits for Pie chart inner border
        if (chart.config.type === 'pie') {
            chart.data.datasets[0].borderColor = isDark ? '#121929' : '#ffffff';
            chart.data.datasets[0].borderWidth = isDark ? 3 : 2;
        }
        
        chart.update();
    });
}

// Event Listeners setup
function setupEventListeners() {
    // 1. Data Scale Slider
    const rangeInput = document.getElementById('data-scale');
    const scaleBadge = document.getElementById('scale-value');
    
    rangeInput.addEventListener('input', (e) => {
        currentScale = parseFloat(e.target.value);
        scaleBadge.textContent = `${currentScale.toFixed(1)}x`;
        updateAllCharts();
    });
    
    // 2. Regenerate Data Button
    const btnRegenerate = document.getElementById('btn-regenerate');
    btnRegenerate.addEventListener('click', () => {
        // Spin effect on icon
        const icon = btnRegenerate.querySelector('.lucide-refresh-cw');
        if (icon) {
            icon.style.transform = 'rotate(360deg)';
            icon.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            setTimeout(() => {
                icon.style.transform = '';
                icon.style.transition = 'none';
            }, 600);
        }
        updateAllCharts();
    });
    
    // 3. Theme Toggle Button
    const btnThemeToggle = document.getElementById('btn-theme-toggle');
    const themeText = document.getElementById('theme-text');
    
    btnThemeToggle.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            themeText.textContent = 'Dark Mode';
        } else {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            themeText.textContent = 'Light Mode';
        }
        updateChartsTheme();
    });
}

// Initialize application on load
window.addEventListener('DOMContentLoaded', () => {
    initLineChart();
    initPieChart();
    initHistogramChart();
    setupEventListeners();
});

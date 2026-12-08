import { createElement as h } from 'react'
import { ArrowDownLeft, ArrowUpRight, Armchair, LayoutDashboard, ReceiptText } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import { dashboardMetrics, demoTransactions, weeklyCashflow } from '../services/demoData'

const currency = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
})

const metricLabels = {
    income: 'Ingresos del mes',
    expenses: 'Egresos del mes',
    balance: 'Saldo neto',
    receivables: 'Cuentas por cobrar',
}

const weekdays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

function DashboardDemo() {
    const maxAmount = Math.max(...weeklyCashflow.flatMap(({ income, expenses }) => [income, expenses]))

    return h('div', null,
        h('div', { className: 'demo-page-heading' },
            h('span', { className: 'eyebrow' }, 'RESUMEN MENSUAL'),
            h('h1', null, 'Panel de Los Pinos'),
            h('p', null, 'Vista de ejemplo del flujo de efectivo.')),
        h('section', { className: 'demo-metrics-grid', 'aria-label': 'Resumen financiero de ejemplo' },
            dashboardMetrics.map((metric) => h(Card, { className: 'demo-metric-card', key: metric.key },
                h('span', { className: 'demo-metric-label' }, metricLabels[metric.key]),
                h('strong', { className: 'demo-metric-value' }, currency.format(metric.amount)),
                h('small', null, 'Dato ficticio de demostración')))),
        h('div', { className: 'demo-dashboard-grid' },
            h(Card, { className: 'demo-chart-card' },
                h('div', { className: 'demo-section-heading' },
                    h('div', null, h('h2', null, 'Flujo semanal'), h('p', null, 'Importes ilustrativos por día')),
                    h('span', { className: 'demo-read-only-label' }, 'SOLO LECTURA')),
                h('div', { className: 'demo-chart-legend' },
                    h('span', null, h('i', { className: 'demo-legend-income' }), 'Ingresos'),
                    h('span', null, h('i', { className: 'demo-legend-expense' }), 'Egresos')),
                h('div', { className: 'demo-chart', role: 'img', 'aria-label': 'Gráfica semanal ficticia de ingresos y egresos' },
                    weeklyCashflow.map(({ income, expenses }, index) => h('div', { className: 'demo-chart-day', key: weekdays[index] },
                        h('div', { className: 'demo-chart-bars' },
                            h('span', { className: 'demo-chart-bar demo-chart-income', style: { height: `${income / maxAmount * 100}%` } }),
                            h('span', { className: 'demo-chart-bar demo-chart-expense', style: { height: `${expenses / maxAmount * 100}%` } })),
                        h('small', null, weekdays[index]))))),
            h(Card, { className: 'demo-activity-card' },
                h('div', { className: 'demo-section-heading' },
                    h('div', null, h('h2', null, 'Movimientos recientes'), h('p', null, 'Registros de muestra')),
                    h(Link, { className: 'demo-view-link', to: '/demo/movimientos' }, 'Ver lista')),
                h('ul', { className: 'demo-activity-list' },
                    demoTransactions.slice(0, 4).map((transaction) => {
                        const income = transaction.tipo === 'ingreso'
                        const Icon = income ? ArrowDownLeft : ArrowUpRight
                        return h('li', { className: 'demo-activity-row', key: transaction.id },
                            h('span', { className: `demo-activity-icon ${income ? 'demo-income' : 'demo-expense'}` }, h(Icon, { size: 16 })),
                            h('span', { className: 'demo-activity-description' },
                                h('strong', null, transaction.descripcion),
                                h('small', null, transaction.categoria)),
                            h('strong', { className: `demo-activity-amount ${income ? 'demo-income-text' : 'demo-expense-text'}` },
                                `${income ? '+' : '-'}${currency.format(transaction.monto)}`))
                    })))))
}

function TransactionsDemo() {
    const dateFormatter = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })

    return h('div', null,
        h('div', { className: 'demo-page-heading' },
            h('span', { className: 'eyebrow' }, 'REGISTRO DE EJEMPLO'),
            h('h1', null, 'Movimientos'),
            h('p', null, 'Consulta de muestra en modo de solo lectura.')),
        h(Card, { className: 'demo-transactions-card' },
            h('div', { className: 'demo-section-heading' },
                h('div', null, h('h2', null, 'Movimientos de ejemplo'), h('p', null, `${demoTransactions.length} registros ficticios`))),
            h('div', { className: 'demo-table-wrap' },
                h('table', { className: 'transaction-table demo-table' },
                    h('thead', null, h('tr', null,
                        h('th', null, 'Tipo'),
                        h('th', null, 'Descripción'),
                        h('th', null, 'Fecha'),
                        h('th', null, 'Categoría'),
                        h('th', null, 'Método'),
                        h('th', null, 'Importe'))),
                    h('tbody', null, demoTransactions.map((transaction) => {
                        const income = transaction.tipo === 'ingreso'
                        return h('tr', { key: transaction.id },
                            h('td', null, h('span', { className: `transaction-type-icon ${income ? 'transaction-income' : 'transaction-expense'}` },
                                h(income ? ArrowDownLeft : ArrowUpRight, { size: 16 }))),
                            h('td', null, h('strong', { className: 'transaction-description' }, transaction.descripcion)),
                            h('td', null, dateFormatter.format(new Date(`${transaction.fecha}T12:00:00`))),
                            h('td', null, transaction.categoria),
                            h('td', null, transaction.metodo_pago),
                            h('td', { className: income ? 'demo-income-text' : 'demo-expense-text' },
                                `${income ? '+' : '-'}${currency.format(transaction.monto)}`))
                    }))))))
}

export default function PublicDemo({ page = 'dashboard' }) {
    const isTransactions = page === 'transactions'

    return h('div', { className: 'public-demo' },
        h('header', { className: 'public-demo-header' },
            h(Link, { className: 'public-demo-brand', to: '/demo', 'aria-label': 'Los Pinos, inicio de demostración' },
                h('span', { className: 'public-demo-brand-mark' }, h(Armchair, { size: 21, 'aria-hidden': true })),
                h('span', null, h('strong', null, 'Los Pinos'), h('small', null, 'Control de flujo de efectivo'))),
            h('span', { className: 'public-demo-mode' }, 'DEMO PÚBLICA · SOLO LECTURA')),
        h('div', { className: 'public-demo-layout' },
            h('aside', { className: 'public-demo-sidebar' },
                h('span', { className: 'public-demo-sidebar-title' }, 'DEMOSTRACIÓN'),
                h('nav', { 'aria-label': 'Navegación de la demostración' },
                    h(Link, { className: `public-demo-nav-link ${!isTransactions ? 'public-demo-nav-active' : ''}`, to: '/demo' },
                        h(LayoutDashboard, { size: 18, 'aria-hidden': true }), 'Panel'),
                    h(Link, { className: `public-demo-nav-link ${isTransactions ? 'public-demo-nav-active' : ''}`, to: '/demo/movimientos' },
                        h(ReceiptText, { size: 18, 'aria-hidden': true }), 'Movimientos'))),
            h('main', { className: 'public-demo-main' },
                h('p', { className: 'public-demo-notice', role: 'note' },
                    'Datos completamente ficticios. Esta demostración es de solo lectura: no consulta ni guarda información real de Los Pinos.'),
                isTransactions ? h(TransactionsDemo) : h(DashboardDemo))))
}

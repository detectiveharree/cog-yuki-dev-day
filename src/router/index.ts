import Vue from 'vue'
import VueRouter from 'vue-router'
import type { RouteConfig } from 'vue-router'
// Auth guard uses localStorage directly to avoid Pinia timing issues

Vue.use(VueRouter)

const routes: RouteConfig[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/boekhouding',
    name: 'accounting',
    component: () => import('@/views/AccountingView.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: 'facturen',
        name: 'invoices',
        component: () => import('@/modules/invoices/views/InvoiceListView.vue'),
      },
      {
        path: 'facturen/:id',
        name: 'invoice-detail',
        component: () => import('@/modules/invoices/views/InvoiceDetailView.vue'),
        props: true,
      },
      {
        path: 'terugkerende-facturen',
        name: 'recurring-invoices',
        component: () => import('@/modules/invoices/views/RecurringInvoiceListView.vue'),
      },
      {
        path: 'bankafschriften',
        name: 'bank-statements',
        component: () => import('@/modules/banking/views/BankStatementListView.vue'),
      },
      {
        path: 'grootboek',
        name: 'ledger',
        component: () => import('@/modules/ledger/views/LedgerView.vue'),
      },
    ],
  },
  {
    path: '/relaties',
    name: 'contacts',
    component: () => import('@/views/ContactsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/rapportages',
    name: 'reports',
    component: () => import('@/views/ReportsView.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: 'btw',
        name: 'vat-report',
        component: () => import('@/modules/reports/views/VatReportView.vue'),
      },
      {
        path: 'balans',
        name: 'balance-sheet',
        component: () => import('@/modules/reports/views/BalanceSheetView.vue'),
      },
      {
        path: 'winst-verlies',
        name: 'profit-loss',
        component: () => import('@/modules/reports/views/ProfitLossView.vue'),
      },
    ],
  },
  {
    path: '/instellingen',
    name: 'settings',
    component: () => import('@/views/SettingsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { fullscreen: true },
  },
  {
    path: '*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

const router = new VueRouter({
  mode: 'history',
  base: import.meta.env.BASE_URL,
  routes,
})

router.beforeEach((to, _from, next) => {
  if (to.meta?.requiresAuth) {
    const token = localStorage.getItem('yuki_token')
    if (!token) {
      next({ name: 'login', query: { redirect: to.fullPath } })
      return
    }
  }
  next()
})

export default router

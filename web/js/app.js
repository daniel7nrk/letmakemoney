import { storage } from './services/StorageService.js';
import { getSupabase } from './supabaseClient.js';

// ==========================================
// 1. COUNTRIES & LOCALIZATION (EN & FR)
// ==========================================
const COUNTRIES = {
  RWANDA: { name: 'Rwanda', currencyCode: 'RWF', symbol: 'RWF' },
  UGANDA: { name: 'Uganda', currencyCode: 'UGX', symbol: 'UGX' },
  KENYA: { name: 'Kenya', currencyCode: 'KES', symbol: 'KES' },
  TANZANIA: { name: 'Tanzania', currencyCode: 'TZS', symbol: 'TZS' },
  DRC: { name: 'DR Congo', currencyCode: 'CDF', symbol: 'CDF' }
};

const I18N = {
  en: {
    navDashboard: "Dashboard",
    navTransactions: "Transactions",
    navLoans: "Loans",
    navNotifications: "Notification",
    navAnalytics: "Analytics",
    navBalance: "Balance",
    navCategory: "Category",
    navFamily: "Family",
    navSettings: "Settings",
    navTheme: "Theme",
    tabDashboard: "Dashboard",
    tabTransactions: "Transactions",
    tabLoans: "Loans",
    tabNotifications: "Notifications",
    tabAnalytics: "Analytics",
    tabBalance: "Balance",
    tabCategory: "Category",
    tabFamily: "Family",
    tabSettings: "Settings",
    lblTotalBalance: "Total Liquid Balance",
    subTotalBalance: "Mobile Money + Bank Cash",
    lblMonthlyInflow: "Monthly Inflow (Income)",
    lblMonthlyOutflow: "Monthly Outflow (Spend)",
    lblNetSurplus: "Net Savings / Surplus",
    subNetSurplus: "Surplus for savings & investments",
    lblQuickActions: "Quick Actions & Shortcuts",
    subQuickActions: "Log transactions, record loans, or export data instantly.",
    btnAddTx: "+ New Transaction",
    btnAddLoan: "+ New Loan",
    btnExportCsv: "Export CSV",
    btnExportJson: "Export Backup (JSON)",
    btnDownloadJson: "Download JSON Backup",
    btnImportJson: "Import JSON",
    lblRecentTx: "Recent Transactions Log",
    subRecentTx: "Latest MoMo SMS and manual entries.",
    btnSeeAll: "See All",
    lblFamilyOverview: "Family Spending Summary",
    subFamilyOverview: "Shared household budget tracking.",
    btnViewFamily: "Manage",
    titleTransactions: "Transactions Log",
    subTransactions: "Comprehensive on-device ledger of all expenses and inflows.",
    btnNewTx: "+ New Transaction",
    filterAll: "All",
    filterSms: "Phone SMS Only",
    filterManual: "Manual Only",
    filterBk: "BK Bank Only",
    thDate: "Date",
    thMerchant: "Merchant / Description",
    thCategory: "Category",
    thSource: "Source",
    thStatus: "Status",
    thAmount: "Amount",
    thFee: "Fee (Side)",
    thAction: "Action",
    titleLoans: "Personal & Micro-Loans Tracker",
    subLoans: "Track money borrowed or lent to family, friends, or institutions.",
    lblActiveLoans: "Active Loans",
    lblTotalBorrowed: "Total Borrowed",
    lblTotalLent: "Total Lent (Receivable)",
    lblNextDue: "Next Settlement Due",
    thCounterparty: "Counterparty / Name",
    thType: "Type",
    thPrincipal: "Principal",
    thRepaymentProgress: "Repayment Progress",
    thDueDate: "Due Date",
    titleNotifications: "Notifications & Alerts",
    subNotifications: "Payment requests, family allowances, security alerts, and system notices.",
    btnMarkAllRead: "Mark all read",
    btnClearAll: "Clear all",
    filterUnread: "Unread",
    filterRequests: "Requests",
    filterFamily: "Family",
    filterPayments: "Payments",
    titleAnalytics: "Financial Analytics & Reports",
    subAnalytics: "Historical trends, spending velocity, and category distribution.",
    lblIncomeCaptured: "Income Captured",
    lblExpensesLogged: "Expenses Logged",
    lblNetSavingsSurplus: "Net Savings / Surplus",
    lblSpendingVelocity: "Historical Spending Velocity",
    lblCategoryDistribution: "Spending Distribution by Category",
    titleExportFinancial: "Export Financial Data",
    subExportFinancial: "Download your transaction history as CSV or get a full JSON backup.",
    titleCreateCategory: "Create Custom Category",
    lblCatName: "Category Name",
    lblCatTag: "Tag",
    lblCatColor: "Color",
    lblCatKeywords: "SMS Keywords (comma separated)",
    btnSaveCategory: "Save Category",
    titleActiveCategories: "Active Categories",
    titleFamily: "Family & Shared Workspace",
    subFamily: "Sync family expenses and view members fetched directly from Supabase.",
    btnSyncCloud: "Sync Cloud Members",
    lblFamilyTotalSpend: "Family Total Monthly Spend",
    lblSharedBudget: "Shared Monthly Budget",
    badgeYou: "You",
    titleOtherMembers: "Other Family Members (Supabase Cloud)",
    subOtherMembers: "Dynamically synchronized with registered family accounts.",
    titleSettings: "Workspace Settings & Preferences",
    subSettings: "Manage profile, currency, language, security, and data backups.",
    titleProfile: "User Profile",
    lblDisplayName: "Display Name",
    lblEmail: "Email Address",
    lblMonthlyBudget: "Monthly Spending Budget",
    btnSaveProfile: "Save Profile",
    titlePreferences: "General Preferences",
    lblCountryCurrency: "Country & Currency",
    lblLanguage: "Application Language",
    titleDataStorage: "Data & Storage",
    subDataStorage: "Everything lives locally on this device — export or restore anytime.",
    lblTxExport: "Transactions Log (CSV)",
    subTxExport: "Export all transactions with fee side tags and categories.",
    lblCatExport: "Expense Categories (CSV)",
    subCatExport: "Export all custom categories and SMS regex keywords.",
    lblFullBackup: "Full Backup (JSON)",
    subFullBackup: "All records, profiles, and categories.",
    modalAddTxTitle: "Log New Transaction",
    lblMerchantDesc: "Merchant / Description",
    lblSource: "Source / Type",
    btnCancel: "Cancel",
    btnSaveTx: "Save Transaction",
    modalAddLoanTitle: "Record Loan / Debt",
    lblLoanType: "Loan Type",
    btnSaveLoan: "Save Loan",
    btnSignOut: "Sign Out",
    btnSignOutWorkspace: "Sign Out of Workspace",
    lblClearAllTx: "Clear All Transactions",
    subClearAllTx: "Permanently delete all local and cloud transaction records.",
    periodDay: "Day",
    periodWeek: "Week",
    periodMonth: "Month",
    periodYear: "Year",
    periodAll: "All",
    btnCurrent: "Current",
    lblTotalCollected: "Total Price Collected",
    lblFeesCollected: "Total Fees",
    titleDailyBreakdown: "Daily Price Collected Breakdown",
    subDailyBreakdown: "Sorted chronologically by day.",
    thTransactionsCount: "Transactions",
    thCollectedPrice: "Price Collected",
    btnImportCsvJson: "Import CSV / JSON",
    modalEditTxTitle: "Edit Transaction Note & Category",
    lblShortNote: "Note / Short Text",
    btnSaveChanges: "Save Changes",
    btnClearAllTx: "Clear All Data",
    statusOnline: "Online",
    statusOffline: "Offline (Local)"
  },
  fr: {
    navDashboard: "Tableau de bord",
    navTransactions: "Transactions",
    navLoans: "Prêts",
    navNotifications: "Notifications",
    navAnalytics: "Analyses",
    navBalance: "Solde",
    navCategory: "Catégories",
    navFamily: "Famille",
    navSettings: "Paramètres",
    navTheme: "Thème",
    tabDashboard: "Tableau de bord",
    tabTransactions: "Transactions",
    tabLoans: "Prêts",
    tabNotifications: "Notifications",
    tabAnalytics: "Analyses",
    tabBalance: "Solde",
    tabCategory: "Catégories",
    tabFamily: "Famille",
    tabSettings: "Paramètres",
    lblTotalBalance: "Solde Liquide Total",
    subTotalBalance: "Mobile Money + Espèces Bancaires",
    lblMonthlyInflow: "Entrées Mensuelles (Revenus)",
    lblMonthlyOutflow: "Sorties Mensuelles (Dépenses)",
    lblNetSurplus: "Épargne Nette / Excédent",
    subNetSurplus: "Excédent pour épargne et investissements",
    lblQuickActions: "Actions Rapides & Raccourcis",
    subQuickActions: "Enregistrez des transactions, des prêts ou exportez vos données instantanément.",
    btnAddTx: "+ Nouvelle Transaction",
    btnAddLoan: "+ Nouveau Prêt",
    btnExportCsv: "Exporter CSV",
    btnExportJson: "Sauvegarde JSON",
    btnDownloadJson: "Télécharger JSON",
    btnImportJson: "Importer JSON",
    lblRecentTx: "Journal des Transactions Récentes",
    subRecentTx: "Derniers SMS MoMo et entrées manuelles.",
    btnSeeAll: "Voir Tout",
    lblFamilyOverview: "Résumé Dépenses Familiales",
    subFamilyOverview: "Suivi du budget familial partagé.",
    btnViewFamily: "Gérer",
    titleTransactions: "Journal des Transactions",
    subTransactions: "Grand livre complet stocké sur cet appareil pour toutes vos dépenses.",
    btnNewTx: "+ Nouvelle Transaction",
    filterAll: "Tous",
    filterSms: "SMS Téléphone",
    filterManual: "Manuel",
    filterBk: "Banque BK",
    thDate: "Date",
    thMerchant: "Commerçant / Description",
    thCategory: "Catégorie",
    thSource: "Source",
    thStatus: "Statut",
    thAmount: "Montant",
    thFee: "Frais",
    thAction: "Action",
    titleLoans: "Gestionnaire de Prêts & Dettes",
    subLoans: "Suivez l'argent emprunté ou prêté à la famille, aux amis ou aux banques.",
    lblActiveLoans: "Prêts Actifs",
    lblTotalBorrowed: "Total Emprunté",
    lblTotalLent: "Total Prêté (À recevoir)",
    lblNextDue: "Prochaine Échéance",
    thCounterparty: "Contrepartie / Nom",
    thType: "Type",
    thPrincipal: "Principal",
    thRepaymentProgress: "Progression Remboursement",
    thDueDate: "Date d'échéance",
    titleNotifications: "Notifications & Alertes",
    subNotifications: "Demandes de paiement, allocations familiales, alertes de sécurité.",
    btnMarkAllRead: "Tout marquer lu",
    btnClearAll: "Tout effacer",
    filterUnread: "Non lus",
    filterRequests: "Demandes",
    filterFamily: "Famille",
    filterPayments: "Paiements",
    titleAnalytics: "Analyses & Rapports Financiers",
    subAnalytics: "Tendances historiques, vitesse des dépenses et répartition par catégorie.",
    lblIncomeCaptured: "Revenus Capturés",
    lblExpensesLogged: "Dépenses Enregistrées",
    lblNetSavingsSurplus: "Épargne Nette / Excédent",
    lblSpendingVelocity: "Vitesse Historique des Dépenses",
    lblCategoryDistribution: "Répartition des Dépenses par Catégorie",
    titleExportFinancial: "Exporter les Données Financières",
    subExportFinancial: "Téléchargez l'historique complet en CSV ou obtenez une sauvegarde JSON.",
    titleCreateCategory: "Créer une Catégorie Personnalisée",
    lblCatName: "Nom de la Catégorie",
    lblCatTag: "Tag",
    lblCatColor: "Couleur",
    lblCatKeywords: "Mots-clés SMS (séparés par virgule)",
    btnSaveCategory: "Enregistrer la Catégorie",
    titleActiveCategories: "Catégories Actives",
    titleFamily: "Famille & Espace Partagé",
    subFamily: "Synchronisez les dépenses familiales avec les membres de Supabase.",
    btnSyncCloud: "Synchroniser Membres Cloud",
    lblFamilyTotalSpend: "Dépense Mensuelle Totale Famille",
    lblSharedBudget: "Budget Mensuel Partagé",
    badgeYou: "Vous",
    titleOtherMembers: "Autres Membres de la Famille (Supabase)",
    subOtherMembers: "Synchronisé dynamiquement avec les comptes enregistrés.",
    titleSettings: "Paramètres & Préférences",
    subSettings: "Gérez votre profil, devise, langue, sécurité et sauvegardes.",
    titleProfile: "Profil Utilisateur",
    lblDisplayName: "Nom Affiché",
    lblEmail: "Adresse Email",
    lblMonthlyBudget: "Budget Mensuel de Dépenses",
    btnSaveProfile: "Enregistrer Profil",
    titlePreferences: "Préférences Générales",
    lblCountryCurrency: "Pays & Devise",
    lblLanguage: "Langue de l'Application",
    titleDataStorage: "Données & Stockage",
    subDataStorage: "Toutes les données résident localement sur l'appareil — exportez à tout moment.",
    lblTxExport: "Journal des Transactions (CSV)",
    subTxExport: "Exportez toutes les transactions avec frais et catégories.",
    lblCatExport: "Catégories de Dépenses (CSV)",
    subCatExport: "Exportez les catégories et expressions régulières SMS.",
    lblFullBackup: "Sauvegarde Complète (JSON)",
    subFullBackup: "Tous les enregistrements, profils et catégories.",
    modalAddTxTitle: "Enregistrer une Transaction",
    lblMerchantDesc: "Commerçant / Description",
    lblSource: "Source / Type",
    btnCancel: "Annuler",
    btnSaveTx: "Enregistrer Transaction",
    modalAddLoanTitle: "Enregistrer un Prêt / Dette",
    lblLoanType: "Type de Prêt",
    btnSaveLoan: "Enregistrer le Prêt",
    btnSignOut: "Se déconnecter",
    btnSignOutWorkspace: "Se déconnecter de l'espace",
    lblClearAllTx: "Effacer toutes les transactions",
    subClearAllTx: "Supprimer définitivement toutes les transactions locales et cloud.",
    btnClearAllTx: "Effacer les données",
    periodDay: "Jour",
    periodWeek: "Semaine",
    periodMonth: "Mois",
    periodYear: "Année",
    periodAll: "Tout",
    btnCurrent: "Actuel",
    lblTotalCollected: "Prix Total Collecté",
    lblFeesCollected: "Total des Frais",
    titleDailyBreakdown: "Détail Quotidien des Prix Collectés",
    subDailyBreakdown: "Trié chronologiquement par jour.",
    thTransactionsCount: "Transactions",
    thCollectedPrice: "Prix Collecté",
    btnImportCsvJson: "Importer CSV / JSON",
    modalEditTxTitle: "Modifier Note & Catégorie",
    lblShortNote: "Note / Texte court",
    btnSaveChanges: "Enregistrer",
    statusOnline: "En ligne",
    statusOffline: "Hors ligne (Local)"
  }
};

// ==========================================
// 2. MAIN APPLICATION CLASS
// ==========================================
class App {
  constructor() {
    this.lang = localStorage.getItem('rapport:lang') || 'en';
    this.selectedCountry = COUNTRIES.RWANDA;
    this.profile = {
      name: '',
      email: '',
      monthlyBudget: 0,
      role: 'Member'
    };
    this.transactions = [];
    this.categories = [];
    this.loans = [];
    this.notifications = [];
    this.activeTxFilter = 'ALL';
    this.txPeriod = 'all';
    this.txSelectedDate = new Date();
    this.txMonthFrom = 0;
    this.txMonthTo = 11;
    this.activeNotifFilter = 'all';
    this.reportPeriod = 'month';
    this.reportSelectedDate = new Date();
    this.reportMonthFrom = 0;
    this.reportMonthTo = 11;
    this.balanceWallet = 'COMBINED'; // COMBINED | MOMO | BK
    this.balancePeriod = 'month';    // day | week | month | year
    this.balanceSelectedDate = new Date();
    this.balanceSnapshots = this.loadBalanceSnapshots();
    this.balanceConfig = this.loadBalanceConfig();
    this.storage = storage;
    this.supabase = getSupabase();
  }

  async init() {
    // 1. Enforce Login Requirement
    const isAuthed = await this.checkAuth();
    if (!isAuthed) return;

    // 2. Load Language & Country
    const savedCountry = localStorage.getItem('rapport:country');
    if (savedCountry && COUNTRIES[savedCountry]) {
      this.selectedCountry = COUNTRIES[savedCountry];
    }

    // 3. Load Real Storage Data (No fake seed data)
    await this.loadData();

    // 4. Setup Event Listeners & Router
    this.setupNavigation();
    this.setupModals();
    this.setupForms();
    this.setupExports();
    this.setupNetworkMonitor();

    // 5. Apply Language & Theme
    this.applyLanguage();
    this.setupThemeToggle();

    // 6. Initial Render & 00:00 Local-Time Balance Snapshots
    this.ensureTodayBalanceSnapshot();
    this.scheduleMidnightBalanceSnapshot();
    this.handleRoute();
    window.addEventListener('hashchange', () => this.handleRoute());

    // 7. Background Supabase Sync if online
    if (navigator.onLine) {
      this.syncWithSupabase();
    }
  }

  async checkAuth() {
    let sessionUser = null;
    if (this.supabase) {
      try {
        const { data } = await this.supabase.auth.getSession();
        sessionUser = data?.session?.user;
      } catch (e) {}
    }

    const savedProf = localStorage.getItem('rapport:profile');
    let localProfile = null;
    if (savedProf) {
      try {
        localProfile = JSON.parse(savedProf);
      } catch (e) {}
    }

    // Require active cloud session or verified local user profile
    if (!sessionUser && (!localProfile || !localProfile.email)) {
      window.location.replace('auth.html');
      return false;
    }

    if (sessionUser) {
      const name = sessionUser.user_metadata?.full_name || sessionUser.email?.split('@')[0] || 'User';
      this.profile = {
        name: name,
        email: sessionUser.email || '',
        monthlyBudget: localProfile?.monthlyBudget || 0,
        role: sessionUser.user_metadata?.role || localProfile?.role || 'Member'
      };
      localStorage.setItem('rapport:profile', JSON.stringify(this.profile));
    } else if (localProfile) {
      this.profile = { ...this.profile, ...localProfile };
    }

    this.updateHeaderProfile();
    return true;
  }

  async logout() {
    if (this.supabase) {
      try {
        await this.supabase.auth.signOut();
      } catch (e) {
        console.warn("Sign out exception:", e);
      }
    }
    try {
      await storage.clearAllUserData();
    } catch (e) {}
    localStorage.removeItem('rapport:profile');
    localStorage.removeItem('rapport:supabase_family_users');
    window.location.replace('auth.html');
  }

  // ==========================================
  // DATA LOADING & SEEDING (CLEAN REAL DATA ONLY)
  // ==========================================
  async purgeLegacySeedData() {
    try {
      const legacyMerchants = [
        'simba supermarket',
        'mtn mobile airtime',
        'canal+ subscription',
        'kigali fuel station',
        'employer ltd',
        'shell fuel station',
        'unknown merchant',
        'fresh farm groceries'
      ];

      // 1. Purge from local IndexedDB
      const allLocal = await storage.getTransactions();
      for (const t of allLocal) {
        const idStr = String(t.id || '');
        const merchLower = String(t.merchant || '').toLowerCase();
        if (idStr.startsWith('tx_seed_') || /^172772000000\d$/.test(idStr) || legacyMerchants.includes(merchLower)) {
          await storage.delete('transactions', t.id);
        }
      }

      // 2. Clear fallback localStorage transactions
      localStorage.setItem('promptpay_transactions', JSON.stringify([]));

      // 3. Purge self and mock family users from rapport:supabase_family_users
      try {
        let users = JSON.parse(localStorage.getItem('rapport:supabase_family_users') || '[]');
        const selfName = (this.profile?.name || '').toLowerCase();
        const selfFirstName = selfName.split(' ')[0] || '';
        const selfEmail = (this.profile?.email || '').toLowerCase();
        users = users.filter(u => {
          const uName = (u.name || '').toLowerCase();
          const uEmail = (u.email || '').toLowerCase();
          if (!uEmail && !uName) return false;
          if (uEmail === selfEmail) return false;
          if (uName === selfName) return false;
          if (selfFirstName && uName.includes(selfFirstName)) return false;
          if (uName === 'jane doe' || uName === 'daniel ngaruka') return false;
          return true;
        });
        localStorage.setItem('rapport:supabase_family_users', JSON.stringify(users));
      } catch (e) {}

      // 4. Purge mock loans if any
      const savedLoans = localStorage.getItem('promptpay:loans');
      if (savedLoans) {
        try {
          const loans = JSON.parse(savedLoans).filter(l => !String(l.id).startsWith('loan_seed'));
          localStorage.setItem('promptpay:loans', JSON.stringify(loans));
        } catch (e) {}
      }

      // 5. Purge from remote Supabase if connected
      if (this.supabase && navigator.onLine) {
        try {
          await this.supabase.from('transactions').delete().in('merchant', [
            'Simba Supermarket',
            'MTN Mobile Airtime',
            'Canal+ Subscription',
            'Kigali Fuel Station',
            'Employer Ltd',
            'Shell Fuel Station',
            'Unknown Merchant',
            'Fresh Farm Groceries'
          ]);
          await this.supabase.from('transactions').delete().like('id', 'tx_seed_%');
        } catch (e) {
          console.warn('Supabase remote seed purge notice:', e);
        }
      }
    } catch (e) {
      console.warn('Purge legacy seed data notice:', e);
    }
  }

  async loadData() {
    // 0. Auto-purge any legacy mock seed transactions
    await this.purgeLegacySeedData();

    // 1. Transactions (Only real user data)
    const txs = await storage.getTransactions();
    this.transactions = txs || [];

    // 2. Categories (Taxonomy definition)
    let cats = await storage.getCategories();
    if (!cats || cats.length === 0) {
      cats = [
        { id: 'cat_1', name: 'Food & Dining', tag: 'Essential', colorHex: '#2E6FF2', keywords: 'food,dining,restaurant,supermarket,grocery' },
        { id: 'cat_2', name: 'Utilities', tag: 'Essential', colorHex: '#10B981', keywords: 'airtime,water,electricity,cashpower,internet' },
        { id: 'cat_3', name: 'Transport', tag: 'Lifestyle', colorHex: '#F59E0B', keywords: 'fuel,taxi,bus,moto,parking' },
        { id: 'cat_4', name: 'Entertainment', tag: 'Lifestyle', colorHex: '#8B5CF6', keywords: 'cinema,movies,streaming,games,sports' },
        { id: 'cat_5', name: 'Health', tag: 'Essential', colorHex: '#EC4899', keywords: 'pharma,clinic,med,hospital,doctor' },
        { id: 'cat_6', name: 'Salary', tag: 'Income', colorHex: '#2F7A52', keywords: 'salary,deposit,payroll,allowance' }
      ];
      for (const c of cats) await storage.put('categories', c);
    }
    this.categories = cats;

    // 3. Loans (Only real user data)
    const savedLoans = localStorage.getItem('promptpay:loans');
    this.loans = savedLoans ? JSON.parse(savedLoans) : [];

    // 4. Notifications (Only real user data)
    const savedNotifs = localStorage.getItem('rapport:notifications');
    this.notifications = savedNotifs ? JSON.parse(savedNotifs) : [];
  }

  // ==========================================
  // NAVIGATION & ROUTING
  // ==========================================
  setupNavigation() {
    // Dock Buttons
    document.querySelectorAll('.dock__btn[data-target]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = btn.dataset.target;
        if (target) {
          window.location.hash = '#/' + target;
        }
      });
    });

    // Top Tabs
    document.querySelectorAll('.tab[data-target]').forEach(tab => {
      tab.addEventListener('click', (e) => {
        const target = tab.dataset.target;
        if (target) {
          window.location.hash = '#/' + target;
        }
      });
    });

    // Language Toggle button in top right
    const btnLang = document.getElementById('btn-lang-toggle');
    if (btnLang) {
      btnLang.addEventListener('click', () => {
        this.lang = this.lang === 'en' ? 'fr' : 'en';
        localStorage.setItem('rapport:lang', this.lang);
        this.applyLanguage();
        this.renderCurrentView();
        this.showToast(this.lang === 'fr' ? 'Langue changée en Français' : 'Language updated to English');
      });
    }

    // Language dropdown in Settings
    const selectLang = document.getElementById('select-language');
    if (selectLang) {
      selectLang.value = this.lang;
      selectLang.addEventListener('change', () => {
        this.lang = selectLang.value;
        localStorage.setItem('rapport:lang', this.lang);
        this.applyLanguage();
        this.renderCurrentView();
      });
    }

    // Country dropdown in Settings
    const selectCountry = document.getElementById('select-country');
    if (selectCountry) {
      const code = Object.keys(COUNTRIES).find(k => COUNTRIES[k].name === this.selectedCountry.name) || 'RWANDA';
      selectCountry.value = code;
      selectCountry.addEventListener('change', () => {
        this.selectedCountry = COUNTRIES[selectCountry.value] || COUNTRIES.RWANDA;
        localStorage.setItem('rapport:country', selectCountry.value);
        this.renderCurrentView();
        this.showToast(`Currency updated to ${this.selectedCountry.currencyCode}`);
      });
    }

    // Sign out buttons
    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
      btnLogout.addEventListener('click', (e) => {
        e.preventDefault();
        this.logout();
      });
    }

    const btnSettingsLogout = document.getElementById('btn-settings-logout');
    if (btnSettingsLogout) {
      btnSettingsLogout.addEventListener('click', (e) => {
        e.preventDefault();
        this.logout();
      });
    }
  }

  handleRoute() {
    try {
      const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
      let target = raw || 'dashboard';
      if (target === 'notifications') target = 'notification';

      // Update Dock
      document.querySelectorAll('.dock__btn[data-target]').forEach(btn => {
        if (btn.dataset.target === target) {
          btn.classList.add('is-active', 'active');
          btn.setAttribute('aria-current', 'page');
        } else {
          btn.classList.remove('is-active', 'active');
          btn.removeAttribute('aria-current');
        }
      });

      // Update Top Tabs
      let activeTab = null;
      document.querySelectorAll('.tab[data-target]').forEach(tab => {
        if (tab.dataset.target === target) {
          tab.classList.add('is-active', 'active');
          tab.setAttribute('aria-current', 'page');
          activeTab = tab;
        } else {
          tab.classList.remove('is-active', 'active');
          tab.removeAttribute('aria-current');
        }
      });
      this.updateTabPill(activeTab);

      // Switch View
      document.querySelectorAll('.view[data-view]').forEach(view => {
        if (view.dataset.view === target) {
          view.classList.add('is-active', 'active');
          view.removeAttribute('hidden');
          view.style.display = 'block';
        } else {
          view.classList.remove('is-active', 'active');
          view.setAttribute('hidden', '');
          view.style.display = 'none';
        }
      });

      this.renderCurrentView(target);
    } catch (err) {
      console.error('Error in handleRoute:', err);
    }
  }

  updateTabPill(tab) {
    const pill = document.getElementById('main-tabs-pill');
    if (!pill || !tab) return;
    pill.style.left = tab.offsetLeft + 'px';
    pill.style.width = tab.offsetWidth + 'px';
    pill.style.opacity = '0';
  }

  renderCurrentView(viewName) {
    const target = viewName || window.location.hash.replace(/^#\/?/, '').trim() || 'dashboard';
    this.updateHeaderProfile();

    switch (target) {
      case 'dashboard':
        this.renderDashboard();
        break;
      case 'transactions':
        this.renderTransactions();
        break;
      case 'loans':
        this.renderLoans();
        break;
      case 'notification':
        this.renderNotifications();
        break;
      case 'analytics':
        this.renderAnalytics();
        break;
      case 'balance':
        this.renderBalance();
        break;
      case 'category':
        this.renderCategories();
        break;
      case 'family':
        this.renderFamily();
        break;
      case 'settings':
        this.renderSettings();
        break;
    }
  }

  updateHeaderProfile() {
    const topName = document.getElementById('top-user-name');
    const topAv = document.getElementById('top-avatar');
    const lblProfName = document.getElementById('lbl-prof-name');
    const lblProfEmail = document.getElementById('lbl-prof-email');
    const profAv = document.getElementById('prof-avatar-preview');
    const inpName = document.getElementById('input-prof-name');
    const inpEmail = document.getElementById('input-prof-email');
    const inpBudget = document.getElementById('input-prof-budget');

    const name = this.profile.name || 'User';
    const email = this.profile.email || '';
    const initials = name.split(' ').filter(Boolean).map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U';

    if (topName) topName.textContent = name;
    if (topAv) topAv.textContent = initials;
    if (lblProfName) lblProfName.textContent = name;
    if (lblProfEmail) lblProfEmail.textContent = email;
    if (profAv) profAv.textContent = initials;
    if (inpName) inpName.value = this.profile.name || '';
    if (inpEmail) inpEmail.value = this.profile.email || '';
    if (inpBudget) inpBudget.value = this.profile.monthlyBudget || '';
  }

  // ==========================================
  // VIEW RENDERING: 1. DASHBOARD
  // ==========================================
  isInflowTx(t) {
    if (!t) return false;
    if (String(t.type || '').toUpperCase() === 'INFLOW') return true;
    const cat = String(t.category || '').toLowerCase();
    const desc = String(t.description || '').toLowerCase();
    return cat.includes('inflow') ||
      cat.includes('income') ||
      cat.includes('salary') ||
      cat.includes('credit') ||
      cat.includes('deposit') ||
      desc.includes('has been credited');
  }

  renderDashboard() {
    const curr = this.selectedCountry.currencyCode;
    let totalIncome = 0;
    let totalExpense = 0;

    this.transactions.forEach(t => {
      const amt = Math.abs(Number(t.amount)) || 0;
      if (this.isInflowTx(t)) {
        totalIncome += amt;
      } else {
        totalExpense += amt;
      }
    });

    const netSavings = totalIncome - totalExpense;
    const balance = netSavings;

    const elBal = document.getElementById('dash-balance');
    const elInc = document.getElementById('dash-income');
    const elExp = document.getElementById('dash-expenses');
    const elNet = document.getElementById('dash-net-savings');
    const elUtil = document.getElementById('dash-budget-util');

    if (elBal) elBal.textContent = `${balance.toLocaleString()} ${curr}`;
    if (elInc) elInc.textContent = `+${totalIncome.toLocaleString()} ${curr}`;
    if (elExp) elExp.textContent = `-${totalExpense.toLocaleString()} ${curr}`;
    if (elNet) {
      elNet.textContent = `${netSavings >= 0 ? '+' : ''}${netSavings.toLocaleString()} ${curr}`;
      elNet.className = `tnum ${netSavings >= 0 ? 'net-surplus-positive' : 'net-surplus-negative'}`;
    }

    const budget = Number(this.profile.monthlyBudget) || 0;
    const utilPct = budget > 0 ? Math.round((totalExpense / budget) * 100) : 0;
    if (elUtil) {
      elUtil.textContent = budget > 0 ? `${utilPct}% of budget (${budget.toLocaleString()} ${curr})` : `0% of budget (no limit set)`;
    }

    // Recent Transactions (top 5)
    const tbody = document.getElementById('dash-recent-tx-body');
    if (tbody) {
      tbody.innerHTML = '';
      const recent = [...this.transactions].sort((a, b) => (b.dateEpochMillis || 0) - (a.dateEpochMillis || 0)).slice(0, 5);
      if (recent.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:24px;">No transactions recorded yet. Click <strong>+ New Transaction</strong> above to add your first entry.</td></tr>`;
      } else {
        recent.forEach(t => {
          const row = document.createElement('tr');
          const isIncome = this.isInflowTx(t);
          const amtColor = isIncome ? 'var(--good)' : 'var(--text)';
          const amtSign = isIncome ? '+' : '-';
          row.innerHTML = `
            <td><strong>${t.merchant || 'Unknown'}</strong></td>
            <td><span class="badge badge--plain">${t.category || 'General'}</span></td>
            <td><span class="status ${t.source === 'SMS' ? 'status--active' : ''}">${t.source || 'MANUAL'}</span></td>
            <td style="font-weight:700;color:${amtColor};">${amtSign}${Math.abs(Number(t.amount)).toLocaleString()} ${curr}</td>
            <td style="color:var(--muted);">${t.fee ? `+${t.fee} fee` : 'Free'}</td>
          `;
          tbody.appendChild(row);
        });
      }
    }

    // Family Mini List
    const famTotalEl = document.getElementById('dash-family-total');
    const famListEl = document.getElementById('dash-family-mini-list');
    const famMeterEl = document.getElementById('dash-family-meter');

    const rawUsers = JSON.parse(localStorage.getItem('rapport:supabase_family_users') || '[]');
    const selfName = (this.profile?.name || '').toLowerCase();
    const selfFirstName = selfName.split(' ')[0] || '';
    const selfEmail = (this.profile?.email || '').toLowerCase();
    const otherUsers = rawUsers.filter(u => {
      const uName = (u.name || '').toLowerCase();
      const uEmail = (u.email || '').toLowerCase();
      if (!uEmail && !uName) return false;
      if (uEmail === selfEmail) return false;
      if (uName === selfName) return false;
      if (selfFirstName && uName.includes(selfFirstName)) return false;
      if (uName === 'jane doe' || uName === 'daniel ngaruka') return false;
      return true;
    });

    let familySum = totalExpense;
    otherUsers.forEach(u => familySum += (Number(u.spent) || 0));

    if (famTotalEl) famTotalEl.textContent = `${familySum.toLocaleString()} ${curr}`;

    if (famMeterEl) {
      famMeterEl.innerHTML = '';
      const userShare = familySum > 0 ? (totalExpense / familySum) * 100 : 100;
      const userSeg = document.createElement('div');
      userSeg.style.width = `${userShare}%`;
      userSeg.style.background = 'var(--pine)';
      userSeg.style.height = '100%';
      famMeterEl.appendChild(userSeg);

      otherUsers.forEach(u => {
        const uShare = familySum > 0 ? ((Number(u.spent) || 0) / familySum) * 100 : 0;
        const seg = document.createElement('div');
        seg.style.width = `${uShare}%`;
        seg.style.background = u.color || '#f2c94c';
        seg.style.height = '100%';
        famMeterEl.appendChild(seg);
      });
    }

    if (famListEl) {
      famListEl.innerHTML = '';
      // You
      const displayName = this.profile.name ? this.profile.name.split(' ')[0] : 'You';
      const youRow = document.createElement('div');
      youRow.style.display = 'flex';
      youRow.style.justifyContent = 'space-between';
      youRow.style.fontSize = '13px';
      youRow.innerHTML = `<span><i class="fam-dot" style="background:var(--pine);display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;"></i><strong>You (${displayName})</strong></span><strong>${totalExpense.toLocaleString()} ${curr}</strong>`;
      famListEl.appendChild(youRow);

      if (otherUsers.length === 0) {
        const emptyNote = document.createElement('div');
        emptyNote.style.color = 'var(--muted)';
        emptyNote.style.fontSize = '12px';
        emptyNote.style.padding = '4px 0';
        emptyNote.textContent = 'No other family members linked.';
        famListEl.appendChild(emptyNote);
      } else {
        otherUsers.slice(0, 3).forEach(u => {
          const row = document.createElement('div');
          row.style.display = 'flex';
          row.style.justifyContent = 'space-between';
          row.style.fontSize = '13px';
          row.innerHTML = `<span><i class="fam-dot" style="background:${u.color || '#f2c94c'};display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;"></i>${u.name}</span><strong>${Number(u.spent || 0).toLocaleString()} ${curr}</strong>`;
          famListEl.appendChild(row);
        });
      }
    }
  }

  // ==========================================
  // VIEW RENDERING: 2. TRANSACTIONS
  // ==========================================
  computePeriodBounds(period, selectedDate, monthFrom = 0, monthTo = 11) {
    const ref = selectedDate instanceof Date && !Number.isNaN(selectedDate.getTime())
      ? selectedDate
      : new Date();
    const y = ref.getFullYear();
    const m = ref.getMonth();
    const d = ref.getDate();

    if (period === 'day') {
      return {
        start: new Date(y, m, d, 0, 0, 0, 0),
        end: new Date(y, m, d, 23, 59, 59, 999)
      };
    }
    if (period === 'week') {
      const mondayOffset = (ref.getDay() + 6) % 7;
      const start = new Date(y, m, d - mondayOffset, 0, 0, 0, 0);
      const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6, 23, 59, 59, 999);
      return { start, end };
    }
    if (period === 'year') {
      const fromM = Math.min(monthFrom, monthTo);
      const toM = Math.max(monthFrom, monthTo);
      return {
        start: new Date(y, fromM, 1, 0, 0, 0, 0),
        end: new Date(y, toM + 1, 0, 23, 59, 59, 999)
      };
    }
    if (period === 'all') {
      if (this.transactions.length === 0) {
        return { start: new Date(y, m, 1, 0, 0, 0, 0), end: new Date(y, m + 1, 0, 23, 59, 59, 999) };
      }
      const times = this.transactions.map(t => Number(t.dateEpochMillis) || 0).filter(Boolean);
      const minD = new Date(times.length ? Math.min(...times) : Date.now());
      const maxD = new Date(times.length ? Math.max(...times) : Date.now());
      return {
        start: new Date(minD.getFullYear(), minD.getMonth(), 1, 0, 0, 0, 0),
        end: new Date(maxD.getFullYear(), maxD.getMonth() + 1, 0, 23, 59, 59, 999)
      };
    }
    return {
      start: new Date(y, m, 1, 0, 0, 0, 0),
      end: new Date(y, m + 1, 0, 23, 59, 59, 999)
    };
  }

  syncPeriodControls(prefix, period, start, end, monthFrom, monthTo) {
    const locale = this.lang === 'fr' ? 'fr-FR' : 'en-US';
    document.querySelectorAll(`#${prefix}-period-pills .filter-pill`).forEach(p => {
      p.classList.toggle('is-active', p.dataset.period === period);
    });
    const navBar = document.getElementById(`${prefix}-nav-bar`);
    const dayPicker = document.getElementById(`${prefix}-day-picker`);
    const periodLabel = document.getElementById(`${prefix}-period-label`);
    const yearRangeWrap = document.getElementById(`${prefix}-year-range-wrap`);
    const selFrom = document.getElementById(`select-${prefix}-month-from`);
    const selTo = document.getElementById(`select-${prefix}-month-to`);

    if (navBar) navBar.style.display = period === 'all' ? 'none' : 'inline-flex';
    if (dayPicker) {
      dayPicker.style.display = period === 'day' ? 'inline-block' : 'none';
      dayPicker.value = this.formatLocalDateInput(start);
    }
    if (yearRangeWrap) {
      yearRangeWrap.style.display = period === 'year' ? 'inline-flex' : 'none';
      if (period === 'year' && selFrom && selTo) {
        if (selFrom.options.length === 0) {
          for (let mIdx = 0; mIdx < 12; mIdx++) {
            const mLbl = new Date(2026, mIdx, 1).toLocaleDateString(locale, { month: 'short' });
            selFrom.add(new Option(mLbl, String(mIdx)));
            selTo.add(new Option(mLbl, String(mIdx)));
          }
        }
        selFrom.value = String(monthFrom);
        selTo.value = String(monthTo);
      }
    }
    if (periodLabel) {
      if (period === 'day') {
        periodLabel.style.display = 'none';
      } else {
        periodLabel.style.display = 'inline-block';
        if (period === 'week') {
          const sTxt = start.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
          const eTxt = end.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });
          periodLabel.textContent = `${sTxt} – ${eTxt}`;
          periodLabel.style.minWidth = '150px';
        } else if (period === 'year') {
          periodLabel.textContent = String(start.getFullYear());
          periodLabel.style.minWidth = '56px';
        } else {
          periodLabel.style.minWidth = '150px';
          const mTitle = start.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
          const sTxt = start.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
          const eTxt = end.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
          periodLabel.textContent = `${mTitle} (${sTxt} – ${eTxt})`;
        }
      }
    }
  }

  renderTransactions() {
    const curr = this.selectedCountry.currencyCode;
    const tbody = document.getElementById('all-transactions-body');
    const searchInput = document.getElementById('tx-search-input');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    const { start, end } = this.computePeriodBounds(this.txPeriod, this.txSelectedDate, this.txMonthFrom, this.txMonthTo);
    this.syncPeriodControls('tx', this.txPeriod, start, end, this.txMonthFrom, this.txMonthTo);

    if (!tbody) return;
    tbody.innerHTML = '';

    let filtered = [...this.transactions];
    if (this.txPeriod !== 'all') {
      filtered = filtered.filter(t => {
        const ms = Number(t.dateEpochMillis) || 0;
        return ms >= start.getTime() && ms <= end.getTime();
      });
    }
    if (this.activeTxFilter === 'BK') {
      filtered = filtered.filter(t => {
        const src = (t.source || '').toUpperCase();
        const merch = (t.merchant || '').toLowerCase();
        const method = (t.paymentMethod || '').toLowerCase();
        return src === 'BK' || merch.includes('bk') || method.includes('bk') || method.includes('bank of kigali');
      });
    } else if (this.activeTxFilter !== 'ALL') {
      filtered = filtered.filter(t => (t.source || 'MANUAL').toUpperCase() === this.activeTxFilter);
    }
    if (query) {
      filtered = filtered.filter(t =>
        (t.merchant || '').toLowerCase().includes(query) ||
        (t.category || '').toLowerCase().includes(query) ||
        (t.notes || '').toLowerCase().includes(query)
      );
    }

    filtered.sort((a, b) => (b.dateEpochMillis || 0) - (a.dateEpochMillis || 0));

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--muted);">No matching transactions found.</td></tr>`;
      return;
    }

    filtered.forEach(t => {
      const row = document.createElement('tr');
      row.style.cursor = 'pointer';
      row.title = this.lang === 'fr' ? 'Cliquer pour modifier la note / catégorie' : 'Click to edit note & category';
      const dateStr = t.dateEpochMillis ? new Date(t.dateEpochMillis).toLocaleDateString(this.lang === 'fr' ? 'fr-FR' : 'en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
      const isIncome = this.isInflowTx(t);
      const amtColor = isIncome ? 'var(--good)' : 'var(--text)';
      const amtSign = isIncome ? '+' : '-';
      const noteHtml = t.notes ? `<div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${t.notes}</div>` : '';

      row.innerHTML = `
        <td style="color:var(--muted);white-space:nowrap;">${dateStr}</td>
        <td><strong>${t.merchant || 'Unknown'}</strong>${noteHtml}</td>
        <td><span class="badge badge--plain">${t.category || 'General'}</span></td>
        <td><span class="status ${t.source === 'SMS' ? 'status--active' : ''}">${t.source || 'MANUAL'}</span></td>
        <td><span class="badge badge--plain" style="font-size:11px;">${t.status || 'COMPLETED'}</span></td>
        <td style="font-weight:700;color:${amtColor};white-space:nowrap;">${amtSign}${Math.abs(Number(t.amount)).toLocaleString()} ${curr}</td>
        <td style="color:var(--muted);white-space:nowrap;">${t.fee ? `+${t.fee} (${t.feeCategory || 'Side'})` : '0 RWF'}</td>
        <td style="text-align:right;">
          <button type="button" class="btn btn--ghost btn--sm btn-del-tx" data-id="${t.id}" style="color:var(--bad);padding:4px 8px;">✕</button>
        </td>
      `;
      row.addEventListener('click', (e) => {
        if (e.target.closest('.btn-del-tx')) return;
        this.openEditTxModal(t);
      });
      tbody.appendChild(row);
    });

    // Delete Transaction Handlers
    tbody.querySelectorAll('.btn-del-tx').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const rawId = btn.dataset.id;
        if (!confirm(this.lang === 'fr' ? 'Supprimer cette transaction ?' : 'Delete this transaction?')) return;

        const targetTx = this.transactions.find(t => String(t.id) === String(rawId));
        const keyToDelete = targetTx ? targetTx.id : (/^\d+$/.test(rawId) ? Number(rawId) : rawId);

        await storage.deleteTransaction(keyToDelete);
        if (typeof keyToDelete === 'number') {
          await storage.deleteTransaction(String(keyToDelete));
        }

        if (this.supabase && navigator.onLine) {
          try {
            const { data } = await this.supabase.auth.getSession();
            const user = data?.session?.user;
            if (user) {
              await this.supabase.from('transactions').delete().eq('user_id', user.id).eq('id', keyToDelete);
            }
          } catch (err) {
            console.warn('Supabase delete notice:', err);
          }
        }

        this.transactions = this.transactions.filter(t => String(t.id) !== String(rawId));
        this.renderTransactions();
        this.renderDashboard();
        this.renderAnalytics();
        this.showToast(this.lang === 'fr' ? 'Transaction supprimée' : 'Transaction deleted');
      });
    });
  }

  // ==========================================
  // VIEW RENDERING: 3. LOANS
  // ==========================================
  renderLoans() {
    const curr = this.selectedCountry.currencyCode;
    let count = 0;
    let totalBorrowed = 0;
    let totalLent = 0;
    let nextDueDate = null;

    this.loans.forEach(l => {
      const rem = Math.max(0, (Number(l.amount) || 0) - (Number(l.paid) || 0));
      if (l.status === 'ACTIVE') {
        count++;
        if (l.type === 'BORROWED') totalBorrowed += rem;
        else totalLent += rem;

        if (l.dueDate) {
          if (!nextDueDate || new Date(l.dueDate) < new Date(nextDueDate)) {
            nextDueDate = l.dueDate;
          }
        }
      }
    });

    const elCount = document.getElementById('loans-count');
    const elBor = document.getElementById('loans-borrowed');
    const elLent = document.getElementById('loans-lent');
    const elDue = document.getElementById('loans-next-due');

    if (elCount) elCount.textContent = count;
    if (elBor) elBor.textContent = `${totalBorrowed.toLocaleString()} ${curr}`;
    if (elLent) elLent.textContent = `${totalLent.toLocaleString()} ${curr}`;
    if (elDue) elDue.textContent = nextDueDate || 'None scheduled';

    const tbody = document.getElementById('loans-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (this.loans.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--muted);">No loans or debts recorded. Click "+ Add Loan" to begin.</td></tr>`;
      return;
    }

    this.loans.forEach(l => {
      const row = document.createElement('tr');
      const isLent = l.type === 'LENT';
      const typeBadgeClass = isLent ? 'status status--active' : 'badge badge--tomato';
      const typeText = isLent ? (this.lang === 'fr' ? 'Prêté (Actif)' : 'Lent (Receivable)') : (this.lang === 'fr' ? 'Emprunté (Dette)' : 'Borrowed (Owed)');
      const ratio = l.amount > 0 ? Math.min(1, (Number(l.paid) || 0) / Number(l.amount)) : 0;
      const pct = Math.round(ratio * 100);

      row.innerHTML = `
        <td><strong>${l.person || 'Unknown'}</strong></td>
        <td><span class="${typeBadgeClass}">${typeText}</span></td>
        <td><strong>${Number(l.amount).toLocaleString()} ${curr}</strong></td>
        <td style="min-width:140px;">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:3px;">
            <span>${pct}% paid</span>
            <span style="color:var(--muted);">${Number(l.paid || 0).toLocaleString()} / ${Number(l.amount).toLocaleString()}</span>
          </div>
          <span class="meter" role="meter"><span class="meter__fill" style="background:${isLent ? 'var(--good)' : 'var(--bad)'};transform:scaleX(${ratio});"></span></span>
        </td>
        <td style="color:var(--muted);white-space:nowrap;">${l.dueDate || '—'}</td>
        <td><span class="badge ${l.status === 'ACTIVE' ? 'badge--plain' : 'badge--pine'}">${l.status}</span></td>
        <td style="text-align:right;white-space:nowrap;">
          ${l.status === 'ACTIVE' ? `<button type="button" class="btn btn--ghost btn--sm btn-repay-loan" data-id="${l.id}" style="margin-right:6px;">Mark Paid</button>` : ''}
          <button type="button" class="btn btn--ghost btn--sm btn-del-loan" data-id="${l.id}" style="color:var(--bad);">✕</button>
        </td>
      `;
      tbody.appendChild(row);
    });

    tbody.querySelectorAll('.btn-repay-loan').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const target = this.loans.find(l => l.id === id);
        if (target) {
          target.paid = target.amount;
          target.status = 'REPAID';
          localStorage.setItem('promptpay:loans', JSON.stringify(this.loans));
          this.renderLoans();
          this.showToast(this.lang === 'fr' ? 'Prêt marqué comme remboursé' : 'Loan marked as repaid');
        }
      });
    });

    tbody.querySelectorAll('.btn-del-loan').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (!confirm(this.lang === 'fr' ? 'Supprimer cet enregistrement de prêt ?' : 'Delete this loan entry?')) return;
        this.loans = this.loans.filter(l => l.id !== id);
        localStorage.setItem('promptpay:loans', JSON.stringify(this.loans));
        this.renderLoans();
      });
    });
  }

  // ==========================================
  // VIEW RENDERING: 4. NOTIFICATIONS
  // ==========================================
  renderNotifications() {
    const list = document.getElementById('notifications-list');
    const searchInput = document.getElementById('notif-search-input');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    if (!list) return;
    list.innerHTML = '';

    let items = [...this.notifications];
    if (this.activeNotifFilter === 'unread') {
      items = items.filter(n => n.unread);
    } else if (this.activeNotifFilter !== 'all') {
      items = items.filter(n => n.type === this.activeNotifFilter);
    }

    if (query) {
      items = items.filter(n =>
        (n.title || '').toLowerCase().includes(query) ||
        (n.desc || '').toLowerCase().includes(query)
      );
    }

    if (items.length === 0) {
      list.innerHTML = `
        <div class="card" style="text-align:center;padding:48px 16px;color:var(--muted);">
          <svg class="ico" viewBox="0 0 24 24" style="width:36px;height:36px;margin:0 auto 12px;opacity:0.4;">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>
          </svg>
          <strong style="display:block;font-size:15px;color:var(--text);margin-bottom:4px;">No alerts to display</strong>
          <p style="font-size:13px;max-width:320px;margin:0 auto;">All incoming payment requests and family allowance notices will appear here.</p>
        </div>
      `;
      return;
    }

    items.forEach(n => {
      const card = document.createElement('div');
      card.className = `card notif-item ${n.unread ? 'is-unread' : ''}`;
      card.style.display = 'flex';
      card.style.justifyContent = 'space-between';
      card.style.alignItems = 'center';
      card.style.flexWrap = 'wrap';
      card.style.gap = '14px';

      card.innerHTML = `
        <div style="display:flex;align-items:flex-start;gap:14px;min-width:0;">
          <div class="av ${n.unread ? 'av--pine' : 'av--t0'} av--md" style="flex-shrink:0;">
            <svg class="ico" viewBox="0 0 24 24" style="width:18px;height:18px;"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/></svg>
          </div>
          <div>
            <div style="display:flex;align-items:center;gap:8px;">
              <strong style="font-size:14.5px;">${n.title}</strong>
              ${n.unread ? '<span class="status status--active" style="font-size:10px;">NEW</span>' : ''}
              <small style="color:var(--muted);font-size:11.5px;">${n.time || ''}</small>
            </div>
            <p style="font-size:13px;color:var(--muted);margin:4px 0 0;">${n.desc}</p>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          ${n.actionTarget ? `<a href="#/${n.actionTarget}" class="btn btn--ghost btn--sm">${n.actionText || 'View'}</a>` : ''}
          <button type="button" class="btn btn--ghost btn--sm btn-dismiss-notif" data-id="${n.id}">✕</button>
        </div>
      `;
      list.appendChild(card);
    });

    list.querySelectorAll('.btn-dismiss-notif').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        this.notifications = this.notifications.filter(n => n.id !== id);
        localStorage.setItem('rapport:notifications', JSON.stringify(this.notifications));
        this.renderNotifications();
      });
    });
  }

  // ==========================================
  // VIEW RENDERING: 5. ANALYTICS & REPORTS
  // ==========================================
  getReportPeriodBounds() {
    const ref = this.reportSelectedDate instanceof Date && !Number.isNaN(this.reportSelectedDate.getTime())
      ? this.reportSelectedDate
      : new Date();
    const y = ref.getFullYear();
    const m = ref.getMonth();
    const d = ref.getDate();

    if (this.reportPeriod === 'day') {
      const start = new Date(y, m, d, 0, 0, 0, 0);
      const end = new Date(y, m, d, 23, 59, 59, 999);
      return { start, end };
    }
    if (this.reportPeriod === 'week') {
      const mondayOffset = (ref.getDay() + 6) % 7; // Mon=0 .. Sun=6
      const start = new Date(y, m, d - mondayOffset, 0, 0, 0, 0);
      const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6, 23, 59, 59, 999);
      return { start, end };
    }
    if (this.reportPeriod === 'year') {
      const fromM = Math.min(this.reportMonthFrom, this.reportMonthTo);
      const toM = Math.max(this.reportMonthFrom, this.reportMonthTo);
      const start = new Date(y, fromM, 1, 0, 0, 0, 0);
      const end = new Date(y, toM + 1, 0, 23, 59, 59, 999);
      return { start, end };
    }
    if (this.reportPeriod === 'all') {
      if (this.transactions.length === 0) {
        return { start: new Date(y, m, 1, 0, 0, 0, 0), end: new Date(y, m + 1, 0, 23, 59, 59, 999) };
      }
      const times = this.transactions.map(t => Number(t.dateEpochMillis) || 0).filter(Boolean);
      const minMs = times.length ? Math.min(...times) : Date.now();
      const maxMs = times.length ? Math.max(...times) : Date.now();
      const minD = new Date(minMs);
      const maxD = new Date(maxMs);
      return {
        start: new Date(minD.getFullYear(), minD.getMonth(), 1, 0, 0, 0, 0),
        end: new Date(maxD.getFullYear(), maxD.getMonth() + 1, 0, 23, 59, 59, 999)
      };
    }
    // Month mode: strictly starts on the 1st of that month
    const start = new Date(y, m, 1, 0, 0, 0, 0);
    const end = new Date(y, m + 1, 0, 23, 59, 59, 999);
    return { start, end };
  }

  formatLocalDateInput(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  drillDownReportBucket(bucket) {
    if (!bucket || !bucket.date) return;
    if (this.reportPeriod === 'all') {
      this.reportPeriod = 'year';
      this.reportSelectedDate = new Date(bucket.date.getFullYear(), 0, 1);
    } else if (this.reportPeriod === 'year') {
      this.reportPeriod = 'month';
      this.reportSelectedDate = new Date(bucket.date.getFullYear(), bucket.date.getMonth(), 1);
    } else if (this.reportPeriod === 'month' || this.reportPeriod === 'week') {
      this.reportPeriod = 'day';
      this.reportSelectedDate = new Date(bucket.date.getFullYear(), bucket.date.getMonth(), bucket.date.getDate());
    }
    this.renderAnalytics();
  }

  renderAnalytics() {
    const curr = this.selectedCountry.currencyCode;
    const locale = this.lang === 'fr' ? 'fr-FR' : 'en-US';
    const { start, end } = this.getReportPeriodBounds();

    // Sync period pills & date controls
    document.querySelectorAll('#report-period-pills .filter-pill').forEach(p => {
      p.classList.toggle('is-active', p.dataset.period === this.reportPeriod);
    });
    const navBar = document.getElementById('report-nav-bar');
    const dayPicker = document.getElementById('report-day-picker');
    const periodLabel = document.getElementById('report-period-label');
    const yearRangeWrap = document.getElementById('report-year-range-wrap');
    const selFrom = document.getElementById('select-report-month-from');
    const selTo = document.getElementById('select-report-month-to');

    if (navBar) {
      navBar.style.display = this.reportPeriod === 'all' ? 'none' : 'inline-flex';
    }
    if (dayPicker) {
      dayPicker.style.display = this.reportPeriod === 'day' ? 'inline-block' : 'none';
      dayPicker.value = this.formatLocalDateInput(start);
    }
    if (yearRangeWrap) {
      yearRangeWrap.style.display = this.reportPeriod === 'year' ? 'inline-flex' : 'none';
      if (this.reportPeriod === 'year' && selFrom && selTo) {
        if (selFrom.options.length === 0) {
          for (let mIdx = 0; mIdx < 12; mIdx++) {
            const mLbl = new Date(2026, mIdx, 1).toLocaleDateString(locale, { month: 'short' });
            selFrom.add(new Option(mLbl, String(mIdx)));
            selTo.add(new Option(mLbl, String(mIdx)));
          }
        }
        selFrom.value = String(this.reportMonthFrom);
        selTo.value = String(this.reportMonthTo);
      }
    }
    if (periodLabel) {
      if (this.reportPeriod === 'day') {
        periodLabel.style.display = 'none';
      } else {
        periodLabel.style.display = 'inline-block';
        if (this.reportPeriod === 'week') {
          const sTxt = start.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
          const eTxt = end.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });
          periodLabel.textContent = `${sTxt} – ${eTxt}`;
        } else if (this.reportPeriod === 'year') {
          periodLabel.textContent = String(start.getFullYear());
          periodLabel.style.minWidth = '56px';
        } else {
          // Month always starts on the 1st
          periodLabel.style.minWidth = '150px';
          const mTitle = start.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
          const sTxt = start.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
          const eTxt = end.toLocaleDateString(locale, { month: 'short', day: 'numeric' });
          periodLabel.textContent = `${mTitle} (${sTxt} – ${eTxt})`;
        }
      }
    }

    // Filter transactions within [start, end] (or all transactions in 'all' mode)
    const periodTxs = (this.reportPeriod === 'all'
      ? [...this.transactions]
      : this.transactions.filter(t => {
          const ms = Number(t.dateEpochMillis) || 0;
          return ms >= start.getTime() && ms <= end.getTime();
        })
    ).sort((a, b) => (a.dateEpochMillis || 0) - (b.dateEpochMillis || 0));

    let totalCollected = 0;
    let totalFees = 0;
    let income = 0;
    let expense = 0;
    const catTotals = {};

    periodTxs.forEach(t => {
      const amt = Math.abs(Number(t.amount) || 0);
      const fee = Math.abs(Number(t.fee) || 0);
      const cat = t.category || 'Other';
      totalCollected += amt;
      totalFees += fee;
      if (this.isInflowTx(t)) {
        income += amt;
      } else {
        expense += amt;
        catTotals[cat] = (catTotals[cat] || 0) + amt;
      }
    });

    const net = income - expense;
    const elCollected = document.getElementById('report-total-collected');
    const elTxCount = document.getElementById('report-tx-count');
    const elInc = document.getElementById('report-total-income');
    const elExp = document.getElementById('report-total-expense');
    const elFees = document.getElementById('report-total-fees');
    const elNet = document.getElementById('report-net-savings');

    if (elCollected) elCollected.textContent = `${totalCollected.toLocaleString()} ${curr}`;
    if (elTxCount) {
      elTxCount.textContent = this.lang === 'fr'
        ? `${periodTxs.length} transaction(s)`
        : `${periodTxs.length} transaction(s)`;
    }
    if (elInc) elInc.textContent = `+${income.toLocaleString()} ${curr}`;
    if (elExp) elExp.textContent = `-${expense.toLocaleString()} ${curr}`;
    if (elFees) elFees.textContent = `${totalFees.toLocaleString()} ${curr}`;
    if (elNet) {
      elNet.textContent = `${net >= 0 ? '+' : ''}${net.toLocaleString()} ${curr}`;
      elNet.className = `tnum ${net >= 0 ? 'net-surplus-positive' : 'net-surplus-negative'}`;
    }

    // Build chronological buckets: yearly for 'all', monthly for 'year', daily for 'week'/'month'
    const dayBuckets = [];
    const bucketMap = new Map();
    if (this.reportPeriod === 'all') {
      const startYear = start.getFullYear();
      const endYear = end.getFullYear();
      for (let yr = startYear; yr <= endYear; yr++) {
        const key = String(yr);
        const bucket = {
          key,
          date: new Date(yr, 0, 1),
          label: key,
          fullLabel: key,
          collected: 0,
          fees: 0,
          count: 0,
          txs: []
        };
        dayBuckets.push(bucket);
        bucketMap.set(key, bucket);
      }
      periodTxs.forEach(t => {
        const tDate = new Date(Number(t.dateEpochMillis) || 0);
        const key = String(tDate.getFullYear());
        const bucket = bucketMap.get(key);
        if (bucket) {
          bucket.collected += Math.abs(Number(t.amount) || 0);
          bucket.fees += Math.abs(Number(t.fee) || 0);
          bucket.count += 1;
          bucket.txs.push(t);
        }
      });
    } else if (this.reportPeriod === 'year') {
      const mCursor = new Date(start.getFullYear(), start.getMonth(), 1);
      const mEnd = new Date(end.getFullYear(), end.getMonth(), 1);
      while (mCursor <= mEnd) {
        const key = `${mCursor.getFullYear()}-${String(mCursor.getMonth() + 1).padStart(2, '0')}`;
        const bucket = {
          key,
          date: new Date(mCursor),
          label: mCursor.toLocaleDateString(locale, { month: 'short' }),
          fullLabel: mCursor.toLocaleDateString(locale, { month: 'long', year: 'numeric' }),
          collected: 0,
          fees: 0,
          count: 0,
          txs: []
        };
        dayBuckets.push(bucket);
        bucketMap.set(key, bucket);
        mCursor.setMonth(mCursor.getMonth() + 1, 1);
      }
      periodTxs.forEach(t => {
        const tDate = new Date(Number(t.dateEpochMillis) || 0);
        const key = `${tDate.getFullYear()}-${String(tDate.getMonth() + 1).padStart(2, '0')}`;
        const bucket = bucketMap.get(key);
        if (bucket) {
          bucket.collected += Math.abs(Number(t.amount) || 0);
          bucket.fees += Math.abs(Number(t.fee) || 0);
          bucket.count += 1;
          bucket.txs.push(t);
        }
      });
    } else {
      const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
      const endDay = new Date(end.getFullYear(), end.getMonth(), end.getDate());

      while (cursor <= endDay) {
        const key = this.formatLocalDateInput(cursor);
        const bucket = {
          key,
          date: new Date(cursor),
          label: this.reportPeriod === 'month'
            ? String(cursor.getDate())
            : cursor.toLocaleDateString(locale, { weekday: 'short', day: 'numeric' }),
          fullLabel: cursor.toLocaleDateString(locale, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
          collected: 0,
          fees: 0,
          count: 0,
          txs: []
        };
        dayBuckets.push(bucket);
        bucketMap.set(key, bucket);
        cursor.setDate(cursor.getDate() + 1);
      }

      periodTxs.forEach(t => {
        const tDate = new Date(Number(t.dateEpochMillis) || 0);
        const key = this.formatLocalDateInput(tDate);
        const bucket = bucketMap.get(key);
        if (bucket) {
          bucket.collected += Math.abs(Number(t.amount) || 0);
          bucket.fees += Math.abs(Number(t.fee) || 0);
          bucket.count += 1;
          bucket.txs.push(t);
        }
      });
    }

    // Bar Chart sorted chronologically by day (explicit pixel heights for reliable flexbox rendering)
    const chartTimeline = document.getElementById('report-chart-timeline');
    if (chartTimeline) {
      chartTimeline.innerHTML = '';
      const maxBarPx = 175;
      if (this.reportPeriod === 'day') {
        if (periodTxs.length === 0) {
          chartTimeline.innerHTML = `<span style="color:var(--muted);margin:auto;">${this.lang === 'fr' ? 'Aucune donnée pour ce jour.' : 'No transactions for this day.'}</span>`;
        } else {
          const maxTx = Math.max(...periodTxs.map(t => Math.abs(Number(t.amount) || 0)), 1);
          periodTxs.forEach(t => {
            const val = Math.abs(Number(t.amount) || 0);
            const barPx = val > 0 ? Math.max(10, Math.round((val / maxTx) * maxBarPx)) : 4;
            const timeLbl = new Date(Number(t.dateEpochMillis) || 0).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
            const col = document.createElement('div');
            col.className = 'chart-bar-col';
            col.style.minWidth = '38px';
            col.style.height = '100%';
            col.innerHTML = `
              <span style="font-size:10px;color:var(--muted);white-space:nowrap;">${val >= 1000 ? Math.round(val / 1000) + 'k' : val}</span>
              <div class="chart-bar-fill" style="height:${barPx}px;background:var(--pine);" title="${t.merchant || 'Tx'}: ${val.toLocaleString()} ${curr}"></div>
              <span class="chart-bar-lbl">${timeLbl}</span>
            `;
            chartTimeline.appendChild(col);
          });
        }
      } else {
        const maxDay = Math.max(...dayBuckets.map(b => b.collected), 1);
        const todayKey = this.formatLocalDateInput(new Date());
        dayBuckets.forEach(b => {
          const barPx = b.collected > 0 ? Math.max(10, Math.round((b.collected / maxDay) * maxBarPx)) : 4;
          const isToday = b.key === todayKey;
          const shortAmt = b.collected >= 1000 ? `${Math.round(b.collected / 1000)}k` : (b.collected > 0 ? String(b.collected) : '');
          const col = document.createElement('div');
          col.className = 'chart-bar-col';
          col.style.minWidth = this.reportPeriod === 'month' ? '18px' : '40px';
          col.style.height = '100%';
          col.style.cursor = 'pointer';
          col.innerHTML = `
            ${this.reportPeriod !== 'month' && shortAmt ? `<span style="font-size:10px;color:var(--muted);white-space:nowrap;">${shortAmt}</span>` : ''}
            <div class="chart-bar-fill" style="height:${barPx}px;background:${b.collected > 0 ? (isToday ? 'var(--butter)' : 'var(--pine)') : 'var(--line-2)'};" title="${b.fullLabel}: ${b.collected.toLocaleString()} ${curr} (${b.count} tx)"></div>
            <span class="chart-bar-lbl">${b.label}</span>
          `;
          col.addEventListener('click', () => this.drillDownReportBucket(b));
          chartTimeline.appendChild(col);
        });
      }
    }

    // Daily Breakdown Table (sorted chronologically by day)
    const breakdownBody = document.getElementById('report-daily-breakdown-body');
    if (breakdownBody) {
      breakdownBody.innerHTML = '';
      if (this.reportPeriod === 'day') {
        if (periodTxs.length === 0) {
          breakdownBody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:24px;">${this.lang === 'fr' ? 'Aucune transaction enregistrée pour ce jour.' : 'No transactions recorded for this day.'}</td></tr>`;
        } else {
          periodTxs.forEach(t => {
            const val = Math.abs(Number(t.amount) || 0);
            const fee = Math.abs(Number(t.fee) || 0);
            const timeStr = new Date(Number(t.dateEpochMillis) || 0).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
            const tr = document.createElement('tr');
            tr.style.cursor = 'pointer';
            tr.innerHTML = `
              <td style="white-space:nowrap;">${timeStr} — <strong>${t.merchant || 'Unknown'}</strong></td>
              <td><span class="badge badge--plain">${t.category || 'General'}</span></td>
              <td class="tnum" style="font-weight:700;">${val.toLocaleString()} ${curr}</td>
              <td class="tnum" style="color:var(--muted);">${fee.toLocaleString()} ${curr}</td>
            `;
            tr.addEventListener('click', () => this.openEditTxModal(t));
            breakdownBody.appendChild(tr);
          });
        }
      } else {
        dayBuckets.forEach(b => {
          const tr = document.createElement('tr');
          tr.style.opacity = b.count > 0 ? '1' : '0.55';
          tr.style.cursor = 'pointer';
          tr.title = this.lang === 'fr' ? 'Cliquer pour voir les détails' : 'Click to view details';
          tr.innerHTML = `
            <td style="white-space:nowrap;font-weight:${b.count > 0 ? '700' : '500'};">${b.fullLabel}</td>
            <td>${b.count}</td>
            <td class="tnum" style="font-weight:700;color:${b.collected > 0 ? 'var(--pine)' : 'var(--muted)'};">${b.collected.toLocaleString()} ${curr}</td>
            <td class="tnum" style="color:var(--muted);">${b.fees.toLocaleString()} ${curr}</td>
          `;
          tr.addEventListener('click', () => this.drillDownReportBucket(b));
          breakdownBody.appendChild(tr);
        });
      }
    }

    // Spending Distribution by Category (for selected period)
    const chartDonut = document.getElementById('report-chart-donut');
    if (chartDonut) {
      chartDonut.innerHTML = '';
      const entries = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
      if (entries.length === 0) {
        chartDonut.innerHTML = `<span style="color:var(--muted);text-align:center;">${this.lang === 'fr' ? 'Aucune dépense catégorisée sur cette période.' : 'No categorized expenses in this period.'}</span>`;
      } else {
        entries.forEach(([cat, val]) => {
          const pct = expense > 0 ? Math.round((val / expense) * 100) : 0;
          const barWrap = document.createElement('div');
          barWrap.style.display = 'flex';
          barWrap.style.flexDirection = 'column';
          barWrap.style.gap = '4px';
          barWrap.innerHTML = `
            <div style="display:flex;justify-content:space-between;font-size:12.5px;">
              <strong>${cat}</strong>
              <span style="color:var(--muted);">${val.toLocaleString()} ${curr} (${pct}%)</span>
            </div>
            <span class="meter" role="meter"><span class="meter__fill" style="background:var(--pine);transform:scaleX(${pct / 100});"></span></span>
          `;
          chartDonut.appendChild(barWrap);
        });
      }
    }
  }

  // ==========================================
  // VIEW RENDERING: 5B. BALANCE & 00:00 LEDGER
  // ==========================================
  loadBalanceSnapshots() {
    try {
      const raw = localStorage.getItem('rapport:balanceSnapshots');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  saveBalanceSnapshots() {
    try {
      localStorage.setItem('rapport:balanceSnapshots', JSON.stringify(this.balanceSnapshots || {}));
    } catch {}
  }

  loadBalanceConfig() {
    const now = new Date();
    const todayMidnightMs = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0).getTime();
    try {
      const raw = localStorage.getItem('rapport:balanceConfig');
      const parsed = raw ? JSON.parse(raw) : {};
      const cfg = {
        momoInit: Number(parsed.momoInit) || 0,
        bkInit: Number(parsed.bkInit) || 0,
        hasManualInit: Boolean(parsed.hasManualInit),
        trackingStartMs: Number(parsed.trackingStartMs) || todayMidnightMs
      };
      if (!parsed.trackingStartMs) {
        localStorage.setItem('rapport:balanceConfig', JSON.stringify(cfg));
      }
      return cfg;
    } catch {
      return { momoInit: 0, bkInit: 0, hasManualInit: false, trackingStartMs: todayMidnightMs };
    }
  }

  saveBalanceConfig() {
    try {
      localStorage.setItem('rapport:balanceConfig', JSON.stringify(this.balanceConfig || {}));
    } catch {}
  }

  getTxWallet(t) {
    if (!t) return 'MOMO';
    const src = (t.source || '').toUpperCase();
    const merch = (t.merchant || '').toLowerCase();
    const method = (t.paymentMethod || '').toLowerCase();
    if (src === 'BK' || merch.includes('bk') || method.includes('bk') || method.includes('bank of kigali')) {
      return 'BK';
    }
    return 'MOMO';
  }

  extractBalanceFromText(text) {
    if (!text) return null;
    const m = String(text).match(/(?:new\s*balance|avl\s*bal(?:ance)?|balance|bal)\s*[:=]?\s*([0-9][0-9,\s.]*)\s*(?:rwf|ugx|kes|tzs|cdf)?/i);
    if (!m || !m[1]) return null;
    const cleaned = m[1].replace(/[,\s]/g, '');
    const val = parseFloat(cleaned);
    return Number.isFinite(val) ? val : null;
  }

  getWalletNetDelta(t) {
    const amt = Math.abs(Number(t.amount)) || 0;
    const fee = Math.abs(Number(t.fee)) || 0;
    return this.isInflowTx(t) ? amt : -(amt + fee);
  }

  /**
   * Forward-only balance calculation starting from `trackingStartMs` (00:00 local time):
   * Ignores pre-tracking historical transactions so past data never produces negative balances.
   */
  getWalletBalanceAt(wallet, cutoffMs, isMidnightStart = false) {
    const dayKey = this.formatLocalDateInput(new Date(cutoffMs));
    if (isMidnightStart && this.balanceSnapshots[dayKey]) {
      const snap = this.balanceSnapshots[dayKey];
      if (wallet === 'MOMO' && typeof snap.momo === 'number') return { value: snap.momo, source: snap.source || '00:00 Auto' };
      if (wallet === 'BK' && typeof snap.bk === 'number') return { value: snap.bk, source: snap.source || '00:00 Auto' };
    }

    const trackingStartMs = Number(this.balanceConfig?.trackingStartMs) || 0;
    if (cutoffMs < trackingStartMs) {
      return { value: 0, source: 'Pre-tracking' };
    }

    const newTxs = this.transactions
      .filter(t => {
        const ms = Number(t.dateEpochMillis) || 0;
        return this.getTxWallet(t) === wallet && ms >= trackingStartMs && ms <= cutoffMs;
      })
      .slice()
      .sort((a, b) => (Number(a.dateEpochMillis) || 0) - (Number(b.dateEpochMillis) || 0));

    // Use latest SMS Balance: from new transactions if present
    let anchorBal = null;
    let anchorMs = -Infinity;
    for (const t of newTxs) {
      const ms = Number(t.dateEpochMillis) || 0;
      const parsedBal = this.extractBalanceFromText(`${t.description || ''} ${t.notes || ''}`);
      if (parsedBal !== null) {
        anchorBal = parsedBal;
        anchorMs = ms;
      }
    }

    if (anchorBal !== null) {
      let bal = anchorBal;
      for (const t of newTxs) {
        const ms = Number(t.dateEpochMillis) || 0;
        if (ms > anchorMs) bal += this.getWalletNetDelta(t);
      }
      return { value: bal, source: 'SMS / Calc' };
    }

    const initVal = wallet === 'BK' ? (Number(this.balanceConfig?.bkInit) || 0) : (Number(this.balanceConfig?.momoInit) || 0);
    let bal = initVal;
    for (const t of newTxs) {
      bal += this.getWalletNetDelta(t);
    }
    return { value: bal, source: this.balanceConfig?.hasManualInit ? 'Manual Init' : '00:00 Auto' };
  }

  ensureTodayBalanceSnapshot(force = false, sourceLabel = '00:00 Auto') {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const todayKey = this.formatLocalDateInput(todayStart);
    const existing = this.balanceSnapshots[todayKey];
    const hasStaleNegativeAuto = existing && existing.source === '00:00 Auto' && !this.balanceConfig?.hasManualInit && existing.combined < 0;

    if (force || !existing || hasStaleNegativeAuto) {
      const momoRes = this.getWalletBalanceAt('MOMO', todayStart.getTime(), false);
      const bkRes = this.getWalletBalanceAt('BK', todayStart.getTime(), false);
      this.balanceSnapshots[todayKey] = {
        dateKey: todayKey,
        momo: momoRes.value,
        bk: bkRes.value,
        combined: momoRes.value + bkRes.value,
        recordedAt: Date.now(),
        source: sourceLabel
      };
      this.saveBalanceSnapshots();
    }
  }

  scheduleMidnightBalanceSnapshot() {
    if (this._midnightTimer) clearTimeout(this._midnightTimer);
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1, 0);
    const delayMs = Math.max(1000, nextMidnight.getTime() - now.getTime());
    this._midnightTimer = setTimeout(() => {
      this.ensureTodayBalanceSnapshot(true, '00:00 Auto');
      const currentHash = (window.location.hash || '').replace(/^#\/?/, '').trim();
      if (currentHash === 'balance') this.renderBalance();
      this.scheduleMidnightBalanceSnapshot();
    }, delayMs);
  }

  getBalancePeriodBounds() {
    const ref = this.balanceSelectedDate instanceof Date && !Number.isNaN(this.balanceSelectedDate.getTime())
      ? this.balanceSelectedDate
      : new Date();
    const y = ref.getFullYear();
    const m = ref.getMonth();
    const d = ref.getDate();

    if (this.balancePeriod === 'day') {
      return {
        start: new Date(y, m, d, 0, 0, 0, 0),
        end: new Date(y, m, d, 23, 59, 59, 999)
      };
    }
    if (this.balancePeriod === 'week') {
      const mondayOffset = (ref.getDay() + 6) % 7;
      const start = new Date(y, m, d - mondayOffset, 0, 0, 0, 0);
      const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6, 23, 59, 59, 999);
      return { start, end };
    }
    if (this.balancePeriod === 'year') {
      return {
        start: new Date(y, 0, 1, 0, 0, 0, 0),
        end: new Date(y, 11, 31, 23, 59, 59, 999)
      };
    }
    // Month: starts on the 1st at 00:00
    return {
      start: new Date(y, m, 1, 0, 0, 0, 0),
      end: new Date(y, m + 1, 0, 23, 59, 59, 999)
    };
  }

  renderBalance() {
    this.ensureTodayBalanceSnapshot(false, '00:00 Auto');
    const curr = this.selectedCountry.currencyCode;
    const { start, end } = this.getBalancePeriodBounds();
    const startMs = start.getTime();
    const endMs = Math.min(end.getTime(), Date.now());

    // Sync wallet & period pills
    document.querySelectorAll('#balance-wallet-pills .filter-pill').forEach(p => {
      p.classList.toggle('is-active', p.dataset.wallet === this.balanceWallet);
    });
    document.querySelectorAll('#balance-period-pills .filter-pill').forEach(p => {
      p.classList.toggle('is-active', p.dataset.period === this.balancePeriod);
    });

    const lblEl = document.getElementById('balance-period-label');
    const dayPicker = document.getElementById('balance-day-picker');
    if (dayPicker) {
      dayPicker.style.display = this.balancePeriod === 'day' ? 'inline-block' : 'none';
      dayPicker.value = this.formatLocalDateInput(start);
    }
    if (lblEl) {
      lblEl.style.display = this.balancePeriod === 'day' ? 'none' : 'inline-block';
      if (this.balancePeriod === 'week') {
        lblEl.textContent = `${start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} – ${end.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}`;
      } else if (this.balancePeriod === 'year') {
        lblEl.textContent = `${start.getFullYear()}`;
      } else {
        lblEl.textContent = start.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
      }
    }

    const trackingStartMs = Number(this.balanceConfig?.trackingStartMs) || 0;
    const effectivePeriodStartMs = Math.max(startMs, trackingStartMs);
    const walletFilter = (t) => this.balanceWallet === 'COMBINED' || this.getTxWallet(t) === this.balanceWallet;
    const periodTxs = this.transactions
      .filter(t => {
        const ms = Number(t.dateEpochMillis) || 0;
        return ms >= effectivePeriodStartMs && ms <= end.getTime() && walletFilter(t);
      })
      .sort((a, b) => (Number(a.dateEpochMillis) || 0) - (Number(b.dateEpochMillis) || 0));

    let gained = 0;
    let gainedCount = 0;
    let spent = 0;
    let spentCount = 0;
    periodTxs.forEach(t => {
      const amt = Math.abs(Number(t.amount)) || 0;
      const fee = Math.abs(Number(t.fee)) || 0;
      if (this.isInflowTx(t)) {
        gained += amt;
        gainedCount++;
      } else {
        spent += amt + fee;
        spentCount++;
      }
    });

    const getCompositeBalance = (ms, isStart) => {
      if (this.balanceWallet === 'MOMO') return this.getWalletBalanceAt('MOMO', ms, isStart);
      if (this.balanceWallet === 'BK') return this.getWalletBalanceAt('BK', ms, isStart);
      const m = this.getWalletBalanceAt('MOMO', ms, isStart);
      const b = this.getWalletBalanceAt('BK', ms, isStart);
      return { value: m.value + b.value, source: m.source === b.source ? m.source : `${m.source} / ${b.source}` };
    };

    const startRes = getCompositeBalance(startMs, true);
    const endRes = getCompositeBalance(endMs >= startMs ? endMs : end.getTime(), false);
    const netDelta = gained - spent;

    const elStart = document.getElementById('bal-starting');
    const elStartSub = document.getElementById('bal-starting-sub');
    const elGain = document.getElementById('bal-gained');
    const elGainSub = document.getElementById('bal-gained-sub');
    const elSpent = document.getElementById('bal-spent');
    const elSpentSub = document.getElementById('bal-spent-sub');
    const elEnd = document.getElementById('bal-ending');
    const elNet = document.getElementById('bal-net-change');

    if (elStart) elStart.textContent = `${startRes.value.toLocaleString()} ${curr}`;
    if (elStartSub) elStartSub.textContent = `00:00 (${start.toLocaleDateString()}) • ${startRes.source}`;
    if (elGain) elGain.textContent = `+${gained.toLocaleString()} ${curr}`;
    if (elGainSub) elGainSub.textContent = `${gainedCount} inflow(s)`;
    if (elSpent) elSpent.textContent = `-${spent.toLocaleString()} ${curr}`;
    if (elSpentSub) elSpentSub.textContent = `${spentCount} outflow(s) incl. fees`;
    if (elEnd) elEnd.textContent = `${endRes.value.toLocaleString()} ${curr}`;
    if (elNet) {
      const sign = netDelta >= 0 ? '+' : '-';
      elNet.textContent = `Net: ${sign}${Math.abs(netDelta).toLocaleString()} ${curr}`;
      elNet.style.color = netDelta >= 0 ? 'var(--good)' : 'var(--bad)';
    }

    // Populate manual opening inputs & snapshot status
    const inpMomo = document.getElementById('input-bal-momo-init');
    const inpBk = document.getElementById('input-bal-bk-init');
    if (inpMomo && !inpMomo.value && this.balanceConfig?.momoInit) inpMomo.value = this.balanceConfig.momoInit;
    if (inpBk && !inpBk.value && this.balanceConfig?.bkInit) inpBk.value = this.balanceConfig.bkInit;

    const statusEl = document.getElementById('bal-snapshot-status');
    const todayKey = this.formatLocalDateInput(new Date());
    const todaySnap = this.balanceSnapshots[todayKey];
    if (statusEl) {
      statusEl.textContent = todaySnap
        ? `Today's 00:00 snapshot (${todayKey}): ${(todaySnap.combined || 0).toLocaleString()} ${curr} • Recorded ${new Date(todaySnap.recordedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} (${todaySnap.source})`
        : `Automatically records every day at 00:00 local time.`;
    }

    // Breakdown table
    const tbody = document.getElementById('bal-breakdown-body');
    const thead = document.getElementById('bal-table-head');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (this.balancePeriod === 'day') {
      if (thead) {
        thead.innerHTML = `<th>Time</th><th>Merchant / Description</th><th>Wallet</th><th>Change</th><th>Balance After</th><th>Category</th>`;
      }
      if (periodTxs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:24px;">No transactions on ${start.toLocaleDateString()}. Opening at 00:00: ${startRes.value.toLocaleString()} ${curr}</td></tr>`;
        return;
      }
      let running = startRes.value;
      periodTxs.forEach(t => {
        const delta = this.getWalletNetDelta(t);
        const smsBal = this.balanceWallet === 'COMBINED' ? null : this.extractBalanceFromText(`${t.description || ''} ${t.notes || ''}`);
        running = smsBal !== null ? smsBal : (running + delta);
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        const timeStr = new Date(Number(t.dateEpochMillis) || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const sign = delta >= 0 ? '+' : '-';
        tr.innerHTML = `
          <td style="color:var(--muted);font-size:12.5px;">${timeStr}</td>
          <td><strong>${t.merchant || t.description || 'Transaction'}</strong></td>
          <td><span class="badge badge--ghost">${this.getTxWallet(t)}</span></td>
          <td class="tnum" style="color:${delta >= 0 ? 'var(--good)' : 'var(--bad)'};font-weight:700;">${sign}${Math.abs(delta).toLocaleString()} ${curr}</td>
          <td class="tnum" style="font-weight:700;">${running.toLocaleString()} ${curr}</td>
          <td><span class="badge badge--ghost">${t.category || 'Uncategorized'}</span></td>
        `;
        tr.addEventListener('click', () => this.openEditTxModal(t));
        tbody.appendChild(tr);
      });
      return;
    }

    if (thead) {
      thead.innerHTML = `<th>Date</th><th>Start (00:00)</th><th>Gained</th><th>Spent</th><th>Balance Left</th><th>Source</th>`;
    }

    const buckets = [];
    if (this.balancePeriod === 'year') {
      for (let mIdx = 0; mIdx < 12; mIdx++) {
        const bStart = new Date(start.getFullYear(), mIdx, 1, 0, 0, 0, 0);
        const bEnd = new Date(start.getFullYear(), mIdx + 1, 0, 23, 59, 59, 999);
        buckets.push({ label: bStart.toLocaleDateString(undefined, { month: 'long', year: 'numeric' }), bStart, bEnd, nextMode: 'month' });
      }
    } else {
      const cur = new Date(start.getFullYear(), start.getMonth(), start.getDate(), 0, 0, 0, 0);
      while (cur.getTime() <= end.getTime()) {
        const bStart = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate(), 0, 0, 0, 0);
        const bEnd = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate(), 23, 59, 59, 999);
        buckets.push({
          label: bStart.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
          bStart,
          bEnd,
          nextMode: 'day'
        });
        cur.setDate(cur.getDate() + 1);
      }
    }

    buckets.forEach(b => {
      const bStartMs = b.bStart.getTime();
      const bEndMs = Math.min(b.bEnd.getTime(), Date.now());
      const bTxs = periodTxs.filter(t => {
        const ms = Number(t.dateEpochMillis) || 0;
        return ms >= bStartMs && ms <= b.bEnd.getTime();
      });
      let bGain = 0;
      let bSpend = 0;
      bTxs.forEach(t => {
        const amt = Math.abs(Number(t.amount)) || 0;
        const fee = Math.abs(Number(t.fee)) || 0;
        if (this.isInflowTx(t)) bGain += amt;
        else bSpend += amt + fee;
      });
      const bOpen = getCompositeBalance(bStartMs, true);
      const bClose = bEndMs >= bStartMs ? getCompositeBalance(bEndMs, false) : bOpen;
      const tr = document.createElement('tr');
      tr.style.cursor = 'pointer';
      tr.innerHTML = `
        <td><strong>${b.label}</strong></td>
        <td class="tnum">${bOpen.value.toLocaleString()} ${curr}</td>
        <td class="tnum" style="color:var(--good);">+${bGain.toLocaleString()} ${curr}</td>
        <td class="tnum" style="color:var(--bad);">-${bSpend.toLocaleString()} ${curr}</td>
        <td class="tnum" style="font-weight:700;color:var(--pine);">${bClose.value.toLocaleString()} ${curr}</td>
        <td><span class="badge badge--ghost">${bOpen.source}</span></td>
      `;
      tr.addEventListener('click', () => {
        this.balanceSelectedDate = new Date(b.bStart.getTime());
        this.balancePeriod = b.nextMode;
        this.renderBalance();
      });
      tbody.appendChild(tr);
    });
  }

  // ==========================================
  // VIEW RENDERING: 6. CATEGORIES
  // ==========================================
  renderCategories() {
    const grid = document.getElementById('categories-grid');
    if (!grid) return;
    grid.innerHTML = '';

    this.categories.forEach(c => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.justifyContent = 'space-between';
      card.style.gap = '12px';

      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="width:16px;height:16px;border-radius:50%;background:${c.colorHex || '#2E6FF2'};flex-shrink:0;"></span>
            <strong style="font-size:15px;">${c.name}</strong>
          </div>
          <span class="badge badge--plain">${c.tag || 'Custom'}</span>
        </div>
        <p style="font-size:12px;color:var(--muted);margin:0;">SMS Keywords: <em>${c.keywords || 'None set'}</em></p>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn--ghost btn--sm btn-del-cat" data-id="${c.id}" style="color:var(--bad);">Delete</button>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('.btn-del-cat').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        if (!confirm(this.lang === 'fr' ? 'Supprimer cette catégorie ?' : 'Delete this category?')) return;
        await storage.deleteCategory(id);
        this.categories = this.categories.filter(c => c.id !== id);
        this.renderCategories();
        this.populateCategoryDropdown();
        this.showToast('Category deleted');
      });
    });
  }

  // ==========================================
  // VIEW RENDERING: 7. FAMILY
  // ==========================================
  renderFamily() {
    const curr = this.selectedCountry.currencyCode;
    const famTotalSpent = document.getElementById('fam-total-spent');
    const famTotalBudget = document.getElementById('fam-total-budget');
    const famStackedMeter = document.getElementById('fam-stacked-meter');
    const famMeterLegend = document.getElementById('fam-meter-legend');
    const famUserName = document.getElementById('fam-user-name');
    const famUserEmail = document.getElementById('fam-user-email');
    const famUserSpent = document.getElementById('fam-user-spent');
    const famUserBar = document.getElementById('fam-user-bar');
    const famUserShare = document.getElementById('fam-user-share');
    const famMembersList = document.getElementById('fam-members-list');
    const famOtherCount = document.getElementById('fam-other-count');

    let userSpent = 0;
    this.transactions.forEach(t => {
      if (!this.isInflowTx(t)) {
        userSpent += Math.abs(Number(t.amount) || 0);
      }
    });

    const userBudget = Number(this.profile.monthlyBudget) || 450000;
    const users = JSON.parse(localStorage.getItem('rapport:supabase_family_users') || '[]');

    let totalFamilySpent = userSpent;
    let totalFamilyBudget = userBudget;

    users.forEach(u => {
      totalFamilySpent += (Number(u.spent) || 0);
      totalFamilyBudget += (Number(u.budget) || 200000);
    });

    if (famTotalSpent) famTotalSpent.textContent = `${totalFamilySpent.toLocaleString()} ${curr}`;
    if (famTotalBudget) famTotalBudget.textContent = `${totalFamilyBudget.toLocaleString()} ${curr}`;

    // Stacked Meter
    if (famStackedMeter) {
      famStackedMeter.innerHTML = '';
      const userPct = totalFamilySpent > 0 ? (userSpent / totalFamilySpent) * 100 : 100;
      const userSeg = document.createElement('div');
      userSeg.style.width = `${userPct}%`;
      userSeg.style.background = 'var(--pine)';
      userSeg.style.height = '100%';
      famStackedMeter.appendChild(userSeg);

      users.forEach(u => {
        const uPct = totalFamilySpent > 0 ? ((Number(u.spent) || 0) / totalFamilySpent) * 100 : 0;
        const seg = document.createElement('div');
        seg.style.width = `${uPct}%`;
        seg.style.background = u.color || '#f2c94c';
        seg.style.height = '100%';
        famStackedMeter.appendChild(seg);
      });
    }

    // Legend
    if (famMeterLegend) {
      famMeterLegend.innerHTML = '';
      const userLeg = document.createElement('span');
      const displayName = this.profile.name ? this.profile.name.split(' ')[0] : 'User';
      userLeg.innerHTML = `<i class="fam-dot" style="background:var(--pine);display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;"></i><strong>You (${displayName})</strong>: ${userSpent.toLocaleString()} ${curr}`;
      famMeterLegend.appendChild(userLeg);

      users.forEach(u => {
        const leg = document.createElement('span');
        leg.innerHTML = `<i class="fam-dot" style="background:${u.color || '#f2c94c'};display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;"></i><strong>${u.name}</strong>: ${Number(u.spent || 0).toLocaleString()} ${curr}`;
        famMeterLegend.appendChild(leg);
      });
    }

    // Current User Card
    if (famUserName) famUserName.textContent = `${this.profile.name || 'User'} (You)`;
    if (famUserEmail) famUserEmail.textContent = this.profile.email || '';
    if (famUserSpent) famUserSpent.textContent = `${userSpent.toLocaleString()} ${curr}`;
    if (famUserBar) {
      const ratio = userBudget > 0 ? Math.min(1, userSpent / userBudget) : 0;
      famUserBar.style.transform = `scaleX(${ratio})`;
    }
    if (famUserShare) {
      const share = totalFamilySpent > 0 ? Math.round((userSpent / totalFamilySpent) * 100) : 0;
      famUserShare.textContent = `${share}% of family total`;
    }

    // Other Members
    if (famOtherCount) famOtherCount.textContent = `${users.length} ${users.length === 1 ? 'Member' : 'Members'}`;
    if (famMembersList) {
      famMembersList.innerHTML = '';
      if (users.length === 0) {
        famMembersList.innerHTML = `
          <div style="text-align:center;padding:36px 16px;color:var(--muted);">
            <strong style="display:block;font-size:14.5px;color:var(--text);margin-bottom:4px;">No other members in Supabase yet</strong>
            <p style="font-size:12.5px;max-width:380px;margin:0 auto;">When family members register or sign in via Supabase, their profiles will automatically sync here.</p>
          </div>
        `;
      } else {
        users.forEach(u => {
          const row = document.createElement('div');
          row.style.display = 'flex';
          row.style.alignItems = 'center';
          row.style.justifyContent = 'space-between';
          row.style.padding = '14px';
          row.style.background = 'var(--well)';
          row.style.borderRadius = 'var(--r-tile)';
          row.style.flexWrap = 'wrap';
          row.style.gap = '12px';

          const initials = (u.name || 'FM').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
          const ratio = (u.budget || 200000) > 0 ? Math.min(1, (Number(u.spent) || 0) / Number(u.budget || 200000)) : 0;
          const pct = Math.round(ratio * 100);

          row.innerHTML = `
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="av ${u.avTone || 'av--t0'} av--md">${initials}</div>
              <div>
                <strong style="font-size:14px;">${u.name}</strong>
                <small style="color:var(--muted);display:block;font-size:12px;">${u.email || ''}</small>
              </div>
            </div>
            <div style="min-width:180px;flex:1;max-width:280px;">
              <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:3px;">
                <span>${pct}% of allowance</span>
                <span>${Number(u.spent || 0).toLocaleString()} / ${Number(u.budget || 200000).toLocaleString()} ${curr}</span>
              </div>
              <span class="meter" role="meter"><span class="meter__fill" style="background:${u.color || '#f2c94c'};transform:scaleX(${ratio});"></span></span>
            </div>
          `;
          famMembersList.appendChild(row);
        });
      }
    }
  }

  // ==========================================
  // VIEW RENDERING: 8. SETTINGS
  // ==========================================
  renderSettings() {
    try {
      const elName = document.getElementById('input-prof-name');
      const elEmail = document.getElementById('input-prof-email');
      const elBudget = document.getElementById('input-prof-budget');
      const lblName = document.getElementById('lbl-prof-name');
      const lblEmail = document.getElementById('lbl-prof-email');
      const avPreview = document.getElementById('prof-avatar-preview');
      const selCountry = document.getElementById('select-country');
      const selLang = document.getElementById('select-language');

      const name = this.profile?.name || 'User';
      const email = this.profile?.email || '';
      const initials = name.split(' ').filter(Boolean).map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U';

      if (elName) elName.value = this.profile?.name || '';
      if (elEmail) elEmail.value = this.profile?.email || '';
      if (elBudget) elBudget.value = this.profile?.monthlyBudget || '';
      if (lblName) lblName.textContent = name;
      if (lblEmail) lblEmail.textContent = email;
      if (avPreview) avPreview.textContent = initials;
      if (selCountry && this.selectedCountry) {
        const countryKey = Object.keys(COUNTRIES).find(k => COUNTRIES[k].name === this.selectedCountry.name) || 'RWANDA';
        selCountry.value = countryKey;
      }
      if (selLang) {
        selLang.value = localStorage.getItem('rapport:lang') || this.lang || 'en';
      }
    } catch (err) {
      console.error('Error in renderSettings:', err);
    }
  }

  // ==========================================
  // MODALS & FORMS
  // ==========================================
  setupModals() {
    const modalTx = document.getElementById('modal-add-tx');
    const modalLoan = document.getElementById('modal-add-loan');
    const modalEditTx = document.getElementById('modal-edit-tx');

    // Open Add Tx Modal
    ['btn-dash-add-tx', 'btn-tx-add-modal'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => {
        this.populateCategoryDropdown();
        modalTx.classList.add('is-open');
      });
    });

    // Close Add Tx Modal
    ['btn-close-tx-modal', 'btn-cancel-tx-modal'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => modalTx.classList.remove('is-open'));
    });

    // Close Edit Tx Modal
    ['btn-close-edit-tx-modal', 'btn-cancel-edit-tx-modal'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => modalEditTx && modalEditTx.classList.remove('is-open'));
    });

    // Open Add Loan Modal
    ['btn-dash-add-loan', 'btn-add-loan-modal'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => modalLoan.classList.add('is-open'));
    });

    // Close Add Loan Modal
    ['btn-close-loan-modal', 'btn-cancel-loan-modal'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => modalLoan.classList.remove('is-open'));
    });

    // Click outside overlay to close
    [modalTx, modalLoan, modalEditTx].forEach(modal => {
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) modal.classList.remove('is-open');
        });
      }
    });
  }

  openEditTxModal(tx) {
    const modal = document.getElementById('modal-edit-tx');
    if (!modal || !tx) return;

    const curr = this.selectedCountry.currencyCode;
    const roMerchant = document.getElementById('edit-tx-ro-merchant');
    const roAmount = document.getElementById('edit-tx-ro-amount');
    const roDate = document.getElementById('edit-tx-ro-date');
    const roMeta = document.getElementById('edit-tx-ro-meta');
    const idInput = document.getElementById('edit-tx-id');
    const catSelect = document.getElementById('edit-tx-category');
    const noteInput = document.getElementById('edit-tx-note');

    if (roMerchant) roMerchant.textContent = tx.merchant || 'Unknown';
    if (roAmount) roAmount.textContent = `${Math.abs(Number(tx.amount) || 0).toLocaleString()} ${tx.currency || curr}`;
    if (roDate) {
      roDate.textContent = tx.dateEpochMillis
        ? new Date(tx.dateEpochMillis).toLocaleString(this.lang === 'fr' ? 'fr-FR' : 'en-US')
        : '—';
    }
    if (roMeta) roMeta.textContent = `${tx.source || 'MANUAL'} · ${tx.status || 'CONFIRMED'}`;
    if (idInput) idInput.value = String(tx.id);

    if (catSelect) {
      catSelect.innerHTML = '';
      const names = new Set(this.categories.map(c => c.name));
      names.add('Cash Inflow');
      names.add('Uncategorized');
      if (tx.category) names.add(tx.category);
      names.forEach(name => {
        const opt = document.createElement('option');
        opt.value = name;
        opt.textContent = name;
        catSelect.appendChild(opt);
      });
      catSelect.value = tx.category || 'Uncategorized';
    }
    if (noteInput) noteInput.value = tx.notes || '';

    modal.classList.add('is-open');
  }

  populateCategoryDropdown() {
    const select = document.getElementById('select-tx-category');
    if (!select) return;
    select.innerHTML = '';
    const names = new Set(this.categories.map(c => c.name));
    names.add('Cash Inflow');
    names.forEach(name => {
      const opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      select.appendChild(opt);
    });
  }

  setupForms() {
    // 1. New Transaction Form
    const formTx = document.getElementById('form-new-tx');
    if (formTx) {
      formTx.addEventListener('submit', async (e) => {
        e.preventDefault();
        const merchant = document.getElementById('input-tx-merchant').value.trim();
        const amount = parseFloat(document.getElementById('input-tx-amount').value) || 0;
        const category = document.getElementById('select-tx-category').value;
        const source = document.getElementById('select-tx-source').value;
        const fee = parseFloat(document.getElementById('input-tx-fee').value) || 0;

        const newTx = {
          id: 'tx_' + Date.now(),
          dateEpochMillis: Date.now(),
          merchant,
          category,
          amount,
          currency: this.selectedCountry.currencyCode,
          fee,
          feeCategory: fee > 0 ? 'Side Fee' : 'Free',
          source,
          status: 'COMPLETED'
        };

        await storage.put('transactions', newTx);
        this.transactions.unshift(newTx);
        document.getElementById('modal-add-tx').classList.remove('is-open');
        formTx.reset();
        this.renderCurrentView();
        this.showToast(this.lang === 'fr' ? 'Transaction enregistrée !' : 'Transaction logged!');
      });
    }

    // 2. New Loan Form
    const formLoan = document.getElementById('form-new-loan');
    if (formLoan) {
      formLoan.addEventListener('submit', (e) => {
        e.preventDefault();
        const person = document.getElementById('input-loan-person').value.trim();
        const type = document.getElementById('select-loan-type').value;
        const amount = parseFloat(document.getElementById('input-loan-amount').value) || 0;
        const dueDate = document.getElementById('input-loan-date').value;

        const newLoan = {
          id: 'loan_' + Date.now(),
          person,
          type,
          amount,
          paid: 0,
          dueDate,
          status: 'ACTIVE'
        };

        this.loans.unshift(newLoan);
        localStorage.setItem('promptpay:loans', JSON.stringify(this.loans));
        document.getElementById('modal-add-loan').classList.remove('is-open');
        formLoan.reset();
        this.renderLoans();
        this.showToast(this.lang === 'fr' ? 'Prêt enregistré !' : 'Loan recorded!');
      });
    }

    // 3. New Category Form
    const formCat = document.getElementById('form-add-category');
    if (formCat) {
      formCat.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('cat-name').value.trim();
        const tag = document.getElementById('cat-tag').value.trim() || 'General';
        const colorHex = document.getElementById('cat-color').value || '#2E6FF2';
        const keywords = document.getElementById('cat-keywords').value.trim();

        const newCat = {
          id: 'cat_' + Date.now(),
          name,
          tag,
          colorHex,
          keywords
        };

        await storage.put('categories', newCat);
        this.categories.push(newCat);
        formCat.reset();
        this.renderCategories();
        this.populateCategoryDropdown();
        this.showToast(this.lang === 'fr' ? 'Catégorie créée !' : 'Category created!');
      });
    }

    // 4. Update Profile Form
    const formProf = document.getElementById('form-update-profile');
    if (formProf) {
      formProf.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('input-prof-name').value.trim();
        const email = document.getElementById('input-prof-email').value.trim();
        const budget = parseFloat(document.getElementById('input-prof-budget').value) || 450000;

        this.profile.name = name;
        this.profile.email = email;
        this.profile.monthlyBudget = budget;
        localStorage.setItem('rapport:profile', JSON.stringify(this.profile));

        this.updateHeaderProfile();
        this.renderCurrentView();
        this.showToast(this.lang === 'fr' ? 'Profil mis à jour !' : 'Profile updated!');
      });
    }

    // Filter pills & search inputs
    ['pill-tx-all', 'pill-tx-sms', 'pill-tx-manual', 'pill-tx-bk'].forEach(id => {
      const pill = document.getElementById(id);
      if (pill) pill.addEventListener('click', () => {
        ['pill-tx-all', 'pill-tx-sms', 'pill-tx-manual', 'pill-tx-bk'].forEach(pid => {
          const p = document.getElementById(pid);
          if (p) p.classList.remove('is-active');
        });
        pill.classList.add('is-active');
        this.activeTxFilter = pill.dataset.filter || 'ALL';
        this.renderTransactions();
      });
    });

    const txSearch = document.getElementById('tx-search-input');
    if (txSearch) txSearch.addEventListener('input', () => this.renderTransactions());

    // Notification Filters
    document.querySelectorAll('#notif-filters .filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#notif-filters .filter-pill').forEach(p => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        this.activeNotifFilter = pill.dataset.notifFilter || 'all';
        this.renderNotifications();
      });
    });

    const notifSearch = document.getElementById('notif-search-input');
    if (notifSearch) notifSearch.addEventListener('input', () => this.renderNotifications());

    // Mark all notifications read
    const btnMarkAll = document.getElementById('btn-mark-all-read');
    if (btnMarkAll) btnMarkAll.addEventListener('click', () => {
      this.notifications.forEach(n => n.unread = false);
      localStorage.setItem('rapport:notifications', JSON.stringify(this.notifications));
      this.renderNotifications();
      this.showToast(this.lang === 'fr' ? 'Toutes les alertes sont lues' : 'All alerts marked as read');
    });

    // Clear all notifications
    const btnClearAll = document.getElementById('btn-clear-notifs');
    if (btnClearAll) btnClearAll.addEventListener('click', () => {
      this.notifications = [];
      localStorage.setItem('rapport:notifications', JSON.stringify(this.notifications));
      this.renderNotifications();
    });

    // Sync Cloud Members button
    const btnSyncCloud = document.getElementById('btn-sync-supabase');
    if (btnSyncCloud) btnSyncCloud.addEventListener('click', () => {
      this.syncWithSupabase(true);
    });

    // Edit Transaction Note & Category Form (ONLY category & short note are editable)
    const formEditTx = document.getElementById('form-edit-tx');
    if (formEditTx) {
      formEditTx.addEventListener('submit', async (e) => {
        e.preventDefault();
        const rawId = document.getElementById('edit-tx-id')?.value;
        const newCat = document.getElementById('edit-tx-category')?.value || 'Uncategorized';
        const newNote = (document.getElementById('edit-tx-note')?.value || '').trim();
        const idx = this.transactions.findIndex(t => String(t.id) === String(rawId));
        if (idx === -1) return;

        const original = this.transactions[idx];
        const updated = {
          ...original,
          category: newCat,
          notes: newNote,
          updatedAtEpochMillis: Date.now(),
          isSynced: false
        };
        this.transactions[idx] = updated;
        await storage.put('transactions', updated);
        document.getElementById('modal-edit-tx')?.classList.remove('is-open');
        this.renderTransactions();
        this.renderDashboard();
        this.renderAnalytics();
        if (navigator.onLine) {
          this.syncWithSupabase();
        }
        this.showToast(this.lang === 'fr' ? 'Note et catégorie mises à jour !' : 'Note & category updated!');
      });
    }

    // Transactions Log Period Controls (Day / Week / Month / Year / All)
    document.querySelectorAll('#tx-period-pills .filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.txPeriod = pill.dataset.period || 'all';
        this.renderTransactions();
      });
    });

    const btnTxPrev = document.getElementById('btn-tx-prev');
    if (btnTxPrev) btnTxPrev.addEventListener('click', () => {
      const d = new Date(this.txSelectedDate);
      if (this.txPeriod === 'day') d.setDate(d.getDate() - 1);
      else if (this.txPeriod === 'week') d.setDate(d.getDate() - 7);
      else if (this.txPeriod === 'year') d.setFullYear(d.getFullYear() - 1);
      else d.setMonth(d.getMonth() - 1, 1);
      this.txSelectedDate = d;
      this.renderTransactions();
    });

    const btnTxNext = document.getElementById('btn-tx-next');
    if (btnTxNext) btnTxNext.addEventListener('click', () => {
      const d = new Date(this.txSelectedDate);
      if (this.txPeriod === 'day') d.setDate(d.getDate() + 1);
      else if (this.txPeriod === 'week') d.setDate(d.getDate() + 7);
      else if (this.txPeriod === 'year') d.setFullYear(d.getFullYear() + 1);
      else d.setMonth(d.getMonth() + 1, 1);
      this.txSelectedDate = d;
      this.renderTransactions();
    });

    const btnTxCurrent = document.getElementById('btn-tx-current');
    if (btnTxCurrent) btnTxCurrent.addEventListener('click', () => {
      this.txSelectedDate = new Date();
      this.renderTransactions();
    });

    const txDayPicker = document.getElementById('tx-day-picker');
    if (txDayPicker) txDayPicker.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
        const [yy, mm, dd] = val.split('-').map(Number);
        this.txSelectedDate = new Date(yy, mm - 1, dd);
        this.renderTransactions();
      }
    });

    const selTxMonthFrom = document.getElementById('select-tx-month-from');
    if (selTxMonthFrom) selTxMonthFrom.addEventListener('change', (e) => {
      this.txMonthFrom = Number(e.target.value) || 0;
      if (this.txMonthFrom > this.txMonthTo) this.txMonthTo = this.txMonthFrom;
      this.renderTransactions();
    });

    const selTxMonthTo = document.getElementById('select-tx-month-to');
    if (selTxMonthTo) selTxMonthTo.addEventListener('change', (e) => {
      this.txMonthTo = Number(e.target.value) || 11;
      if (this.txMonthTo < this.txMonthFrom) this.txMonthFrom = this.txMonthTo;
      this.renderTransactions();
    });

    // Analytics & Reports Period Controls (Day / Week / Month)
    document.querySelectorAll('#report-period-pills .filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.reportPeriod = pill.dataset.period || 'month';
        this.renderAnalytics();
      });
    });

    const btnReportPrev = document.getElementById('btn-report-prev');
    if (btnReportPrev) btnReportPrev.addEventListener('click', () => {
      const d = new Date(this.reportSelectedDate);
      if (this.reportPeriod === 'day') d.setDate(d.getDate() - 1);
      else if (this.reportPeriod === 'week') d.setDate(d.getDate() - 7);
      else if (this.reportPeriod === 'year') d.setFullYear(d.getFullYear() - 1);
      else d.setMonth(d.getMonth() - 1, 1);
      this.reportSelectedDate = d;
      this.renderAnalytics();
    });

    const btnReportNext = document.getElementById('btn-report-next');
    if (btnReportNext) btnReportNext.addEventListener('click', () => {
      const d = new Date(this.reportSelectedDate);
      if (this.reportPeriod === 'day') d.setDate(d.getDate() + 1);
      else if (this.reportPeriod === 'week') d.setDate(d.getDate() + 7);
      else if (this.reportPeriod === 'year') d.setFullYear(d.getFullYear() + 1);
      else d.setMonth(d.getMonth() + 1, 1);
      this.reportSelectedDate = d;
      this.renderAnalytics();
    });

    const selMonthFrom = document.getElementById('select-report-month-from');
    if (selMonthFrom) selMonthFrom.addEventListener('change', (e) => {
      this.reportMonthFrom = Number(e.target.value) || 0;
      if (this.reportMonthFrom > this.reportMonthTo) {
        this.reportMonthTo = this.reportMonthFrom;
      }
      this.renderAnalytics();
    });

    const selMonthTo = document.getElementById('select-report-month-to');
    if (selMonthTo) selMonthTo.addEventListener('change', (e) => {
      this.reportMonthTo = Number(e.target.value) || 11;
      if (this.reportMonthTo < this.reportMonthFrom) {
        this.reportMonthFrom = this.reportMonthTo;
      }
      this.renderAnalytics();
    });

    const btnReportCurrent = document.getElementById('btn-report-current');
    if (btnReportCurrent) btnReportCurrent.addEventListener('click', () => {
      this.reportSelectedDate = new Date();
      this.renderAnalytics();
    });

    const dayPicker = document.getElementById('report-day-picker');
    if (dayPicker) dayPicker.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
        const [yy, mm, dd] = val.split('-').map(Number);
        this.reportSelectedDate = new Date(yy, mm - 1, dd);
        this.renderAnalytics();
      }
    });

    // Balance wallet, period, navigation, and 00:00 snapshot controls
    document.querySelectorAll('#balance-wallet-pills .filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.balanceWallet = pill.dataset.wallet || 'COMBINED';
        this.renderBalance();
      });
    });

    document.querySelectorAll('#balance-period-pills .filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.balancePeriod = pill.dataset.period || 'month';
        this.renderBalance();
      });
    });

    const btnBalPrev = document.getElementById('btn-bal-prev');
    if (btnBalPrev) btnBalPrev.addEventListener('click', () => {
      const d = new Date(this.balanceSelectedDate);
      if (this.balancePeriod === 'day') d.setDate(d.getDate() - 1);
      else if (this.balancePeriod === 'week') d.setDate(d.getDate() - 7);
      else if (this.balancePeriod === 'year') d.setFullYear(d.getFullYear() - 1);
      else d.setMonth(d.getMonth() - 1, 1);
      this.balanceSelectedDate = d;
      this.renderBalance();
    });

    const btnBalNext = document.getElementById('btn-bal-next');
    if (btnBalNext) btnBalNext.addEventListener('click', () => {
      const d = new Date(this.balanceSelectedDate);
      if (this.balancePeriod === 'day') d.setDate(d.getDate() + 1);
      else if (this.balancePeriod === 'week') d.setDate(d.getDate() + 7);
      else if (this.balancePeriod === 'year') d.setFullYear(d.getFullYear() + 1);
      else d.setMonth(d.getMonth() + 1, 1);
      this.balanceSelectedDate = d;
      this.renderBalance();
    });

    const btnBalCurrent = document.getElementById('btn-bal-current');
    if (btnBalCurrent) btnBalCurrent.addEventListener('click', () => {
      this.balanceSelectedDate = new Date();
      this.renderBalance();
    });

    const balDayPicker = document.getElementById('balance-day-picker');
    if (balDayPicker) balDayPicker.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
        const [yy, mm, dd] = val.split('-').map(Number);
        this.balanceSelectedDate = new Date(yy, mm - 1, dd);
        this.renderBalance();
      }
    });

    const btnBalSaveInit = document.getElementById('btn-bal-save-init');
    if (btnBalSaveInit) btnBalSaveInit.addEventListener('click', () => {
      const momoVal = parseFloat(document.getElementById('input-bal-momo-init')?.value || '0') || 0;
      const bkVal = parseFloat(document.getElementById('input-bal-bk-init')?.value || '0') || 0;
      const trackingStartMs = Number(this.balanceConfig?.trackingStartMs) || new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), 0, 0, 0, 0).getTime();
      this.balanceConfig = { momoInit: momoVal, bkInit: bkVal, hasManualInit: true, trackingStartMs };
      this.saveBalanceConfig();
      this.ensureTodayBalanceSnapshot(true, 'Manual Init');
      this.renderBalance();
    });

    const btnBalRecordNow = document.getElementById('btn-bal-record-now');
    if (btnBalRecordNow) btnBalRecordNow.addEventListener('click', () => {
      this.ensureTodayBalanceSnapshot(true, '00:00 Manual');
      this.renderBalance();
    });
  }

  // ==========================================
  // EXPORT & BACKUP ENGINE
  // ==========================================
  setupExports() {
    // 1. Export Transactions CSV
    ['btn-dash-export', 'btn-export-tx-log-csv', 'btn-export-tx-csv', 'btn-report-export-csv'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => this.exportCsv('transactions'));
    });

    // 2. Export Categories CSV
    const btnExportCats = document.getElementById('btn-export-cats-csv');
    if (btnExportCats) btnExportCats.addEventListener('click', () => this.exportCsv('categories'));

    // 3. Export JSON Backups
    ['btn-export-backup', 'btn-download-json-backup', 'btn-report-export-json'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => storage.exportBackup());
    });

    // 4. Import Backup (CSV or JSON) — resets input value so re-uploads always update
    ['file-import-backup', 'file-report-import'].forEach(inputId => {
      const fileInput = document.getElementById(inputId);
      if (!fileInput) return;
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async (ev) => {
          try {
            const success = await storage.importBackup(ev.target.result);
            if (success) {
              await this.loadData();
              this.renderCurrentView();
              this.renderDashboard();
              this.renderAnalytics();
              if (navigator.onLine) {
                this.syncWithSupabase();
              }
              this.showToast(this.lang === 'fr' ? 'Fichier importé et mis à jour avec succès !' : 'File imported and updated successfully!');
            } else {
              this.showToast(this.lang === 'fr' ? 'Échec de l’importation du fichier.' : 'Failed to import file.', 'danger');
            }
          } finally {
            fileInput.value = '';
          }
        };
        reader.readAsText(file);
      });
    });

    // 5. Clear All Transactions & Mock Reset
    const btnClearAll = document.getElementById('btn-clear-all-tx');
    if (btnClearAll) {
      btnClearAll.addEventListener('click', async () => {
        const confirmed = confirm(this.lang === 'fr'
          ? 'Êtes-vous sûr de vouloir supprimer toutes les transactions ? Cette action est irréversible.'
          : 'Are you sure you want to delete all transactions? This action cannot be undone.');
        if (!confirmed) return;

        await storage.clearTransactions();
        localStorage.setItem('promptpay_transactions', JSON.stringify([]));
        if (this.supabase) {
          try {
            const { data } = await this.supabase.auth.getSession();
            const user = data?.session?.user;
            if (user) {
              await this.supabase.from('transactions').delete().eq('user_id', user.id);
            }
          } catch (e) {
            console.warn('Supabase remote clear error:', e);
          }
        }
        this.transactions = [];
        this.renderCurrentView();
        this.showToast(this.lang === 'fr' ? 'Toutes les transactions ont été supprimées.' : 'All transactions cleared successfully.');
      });
    }
  }

  exportCsv(type) {
    let csv = '';
    let filename = '';
    if (type === 'transactions') {
      csv = 'Date,Merchant,Category,Source,Status,Amount,Currency,Fee,FeeCategory\n';
      this.transactions.forEach(t => {
        const d = t.dateEpochMillis ? new Date(t.dateEpochMillis).toISOString() : '';
        const m = (t.merchant || '').replace(/"/g, '""');
        const c = (t.category || '').replace(/"/g, '""');
        const s = (t.source || '').replace(/"/g, '""');
        const st = (t.status || '').replace(/"/g, '""');
        const fc = (t.feeCategory || '').replace(/"/g, '""');
        csv += `"${d}","${m}","${c}","${s}","${st}",${t.amount},"${t.currency}",${t.fee || 0},"${fc}"\n`;
      });
      filename = `PromptPay_Transactions_${new Date().toISOString().slice(0, 10)}.csv`;
    } else {
      csv = 'ID,Name,Tag,Color,Keywords\n';
      this.categories.forEach(c => {
        const name = (c.name || '').replace(/"/g, '""');
        const tag = (c.tag || '').replace(/"/g, '""');
        const color = (c.colorHex || '').replace(/"/g, '""');
        const kw = (c.keywords || '').replace(/"/g, '""');
        csv += `${c.id},"${name}","${tag}","${color}","${kw}"\n`;
      });
      filename = `PromptPay_Categories_${new Date().toISOString().slice(0, 10)}.csv`;
    }

    // Prepend UTF-8 BOM so Excel opens with proper character encoding
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      if (a.parentNode) a.parentNode.removeChild(a);
      URL.revokeObjectURL(url);
    }, 250);
    this.showToast(`Exported ${filename}`);
  }

  // ==========================================
  // SUPABASE & OFFLINE RESILIENCE
  // ==========================================
  setupNetworkMonitor() {
    const updateNet = () => {
      const isOnline = navigator.onLine;
      const elTxt = document.getElementById('txt-network');
      const elDot = document.getElementById('dot-network');
      const statusBox = document.getElementById('status-network');

      if (isOnline) {
        if (elTxt) elTxt.textContent = this.lang === 'fr' ? 'En ligne' : 'Online';
        if (statusBox) statusBox.className = 'status status--active';
        this.syncWithSupabase();
      } else {
        if (elTxt) elTxt.textContent = this.lang === 'fr' ? 'Hors ligne (Local)' : 'Offline (Local)';
        if (statusBox) statusBox.className = 'status';
      }
    };

    window.addEventListener('online', updateNet);
    window.addEventListener('offline', updateNet);
    updateNet();
  }

  async syncWithSupabase(showFeedback = false) {
    if (!navigator.onLine || !this.supabase) {
      if (showFeedback) {
        this.showToast(this.lang === 'fr' ? 'Mode hors ligne : données conservées localement.' : 'Offline mode: all data preserved locally.');
      }
      return;
    }

    try {
      // Check active auth session
      const { data: sessionData } = await this.supabase.auth.getSession();
      const user = sessionData?.session?.user;

      if (user) {
        // 1. Upload unsynced local transactions to Supabase public.transactions
        const localTxs = await this.storage.getTransactions();
        const unsynced = localTxs.filter(tx => !tx.isSynced);

        if (unsynced.length > 0) {
          const payload = unsynced.map(tx => ({
            id: tx.id,
            user_id: user.id,
            amount: Number(tx.amount) || 0,
            currency: tx.currency || 'RWF',
            merchant: tx.merchant || '',
            description: tx.description || '',
            category: tx.category || 'Uncategorized',
            fee: Number(tx.fee) || 0.0,
            fee_category: tx.feeCategory || 'Transaction Fee',
            source: tx.source || 'SMS',
            status: tx.status || 'CONFIRMED',
            is_recurring: !!tx.isRecurring,
            notes: tx.notes || '',
            payment_method: tx.paymentMethod || 'Mobile Money',
            date_epoch_millis: Number(tx.dateEpochMillis) || Date.now(),
            updated_at_epoch_millis: Number(tx.updatedAtEpochMillis) || Date.now(),
            is_synced: true
          }));

          const { error: uploadError } = await this.supabase.from('transactions').upsert(payload, { onConflict: 'id' });
          if (!uploadError) {
            for (const tx of unsynced) {
              tx.isSynced = true;
              await this.storage.put('transactions', tx);
            }
          }
        }

        // 2. Download remote transactions for current user only and merge into local storage
        const { data: remoteTxs, error: dlError } = await this.supabase
          .from('transactions')
          .select('*')
          .eq('user_id', user.id)
          .order('date_epoch_millis', { ascending: false });

        if (!dlError && remoteTxs && remoteTxs.length > 0) {
          const legacyMerchants = [
            'simba supermarket',
            'mtn mobile airtime',
            'canal+ subscription',
            'kigali fuel station',
            'employer ltd',
            'shell fuel station',
            'unknown merchant',
            'fresh farm groceries'
          ];
          for (const r of remoteTxs) {
            const idStr = String(r.id || '');
            const merchLower = String(r.merchant || '').toLowerCase();
            // Discard and delete remote mock seed transactions
            if (idStr.startsWith('tx_seed_') || /^172772000000\d$/.test(idStr) || legacyMerchants.includes(merchLower)) {
              try {
                await this.supabase.from('transactions').delete().eq('id', r.id);
              } catch (e) {}
              continue;
            }

            const localMerged = {
              id: Number(r.id) || r.id,
              amount: Number(r.amount),
              currency: r.currency,
              merchant: r.merchant,
              description: r.description,
              category: r.category,
              fee: Number(r.fee),
              feeCategory: r.fee_category,
              source: r.source,
              status: r.status,
              isRecurring: !!r.is_recurring,
              notes: r.notes || '',
              paymentMethod: r.payment_method || 'Mobile Money',
              dateEpochMillis: Number(r.date_epoch_millis),
              updatedAtEpochMillis: Number(r.updated_at_epoch_millis),
              isSynced: true
            };
            await this.storage.put('transactions', localMerged);
          }
        }

        // 3. Sync User Profile with public.user_profiles
        const profile = await this.storage.get('settings', 'user_profile');
        if (profile) {
          await this.supabase.from('user_profiles').upsert({
            id: parseInt(user.id.replace(/-/g, '').slice(0, 14), 16) % 9007199254740991 || 1,
            user_id: user.id,
            name: profile.name || user.user_metadata?.full_name || '',
            email: user.email || '',
            country_code: profile.countryCode || 'RWANDA',
            currency_code: profile.currencyCode || 'RWF',
            language_code: profile.languageCode || 'en',
            lock_mode: profile.lockMode || 'PIN',
            push_notifications_enabled: true,
            biometric_enabled: false
          }, { onConflict: 'user_id' });
        }
      }

      // 4. Fetch Cloud Family Users / Team members
      const { data, error } = await this.supabase.from('profiles').select('*');
      if (!error && data && data.length > 0) {
        const selfName = (this.profile?.name || '').toLowerCase();
        const selfFirstName = selfName.split(' ')[0] || '';
        const selfEmail = (this.profile?.email || '').toLowerCase();
        const mapped = data
          .filter(u => {
            const uEmail = (u.email || '').toLowerCase();
            const uName = (u.full_name || '').toLowerCase();
            if (user && u.id === user.id) return false;
            if (uEmail && uEmail === selfEmail) return false;
            if (uName && (uName === selfName || (selfFirstName && uName.includes(selfFirstName)))) return false;
            if (uName === 'jane doe' || uName === 'daniel ngaruka') return false;
            return true;
          })
          .map((u, i) => ({
            id: u.id,
            name: u.full_name || u.email?.split('@')[0] || 'Member',
            email: u.email,
            relation: u.role || 'Family Member',
            tag: 'Cloud Member',
            spent: 0,
            budget: 0,
            color: ['#f2c94c', '#c8431f', '#6cc59a', '#8cc7b4'][i % 4],
            avTone: ['av--t0', 'av--t1', 'av--t2', 'av--t3'][i % 4]
          }));
        localStorage.setItem('rapport:supabase_family_users', JSON.stringify(mapped));
      }

      this.renderCurrentView();
      if (showFeedback) {
        this.showToast(this.lang === 'fr' ? 'Données synchronisées avec Supabase !' : 'Data synchronized with Supabase!');
      }
    } catch (err) {
      console.warn("Background Supabase sync skipped (offline resilience):", err);
    }
  }

  // ==========================================
  // LOCALIZATION & THEME
  // ==========================================
  applyLanguage() {
    const t = I18N[this.lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (t[key]) el.textContent = t[key];
    });

    const txtCur = document.getElementById('txt-current-lang');
    if (txtCur) txtCur.textContent = this.lang === 'en' ? 'FR' : 'EN';
  }

  setupThemeToggle() {
    const btn = document.getElementById('btn-theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const root = document.documentElement;
        const curr = root.getAttribute('data-theme') || 'light';
        const next = curr === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('rapport:theme', next);
      });
    }

    const savedTheme = localStorage.getItem('rapport:theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'card';
    toast.style.padding = '12px 18px';
    toast.style.borderRadius = 'var(--r-ctl)';
    toast.style.boxShadow = 'var(--shadow-pop)';
    toast.style.fontSize = '13.5px';
    toast.style.fontWeight = '600';
    toast.style.background = type === 'danger' ? 'var(--tomato)' : 'var(--solid)';
    toast.style.color = type === 'danger' ? '#fff' : 'var(--text)';
    toast.style.border = '1px solid var(--line-2)';
    toast.textContent = message;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 300);
    }, 2800);
  }
}

// Instantiate and start app on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
  });
} else {
  const app = new App();
  app.init();
}

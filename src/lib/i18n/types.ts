export type Language = "pl" | "en";

export type Translations = {
  common: {
    save: string;
    cancel: string;
    close: string;
    add: string;
    delete: string;
    edit: string;
    back: string;
    next: string;
    loading: string;
    saving: string;
    zl: string;
    zlMonth: string;
    dayOfMonth: string;
    yes: string;
    no: string;
    error: string;
    done: string;
    none: string;
    all: string;
    remove: string;
    confirm: string;
    search: string;
  };

  auth: {
    login: {
      title: string;
      subtitle: string;
      email: string;
      password: string;
      emailPlaceholder: string;
      submit: string;
      submitting: string;
      forgotPassword: string;
      noAccount: string;
      register: string;
      enterPassword: string;
      invalidCredentials: string;
      tooManyAttempts: string;
      genericError: string;
    };
    register: {
      title: string;
      subtitle: string;
      email: string;
      password: string;
      confirmPassword: string;
      submit: string;
      submitting: string;
      hasAccount: string;
      login: string;
      passwordsMismatch: string;
      emailInUse: string;
      weakPassword: string;
      invalidEmail: string;
      tooManyAttempts: string;
      rateLimitWait: string;
      rateLimitCooldown: string;
      genericError: string;
    };
    resetPassword: {
      title: string;
      subtitle: string;
      email: string;
      submit: string;
      submitting: string;
      backToLogin: string;
      successTitle: string;
      successMessage: string;
      genericError: string;
    };
  };

  dashboard: {
    freeFunds: string;
    dailyAllowance: string;
    dailyAllowanceSuffix: string;
    periodStart: string;
    payday: string;
    income: string;
    spent: string;
    distribute: string;
    newPayday: string;
    noPeriod: string;
    startPeriod: string;
    loadingData: string;
    periodClosed: string;
    dayToPayday: string;
    daysToPayday: string;
  };

  fixed: {
    title: string;
    add: string;
    empty: string;
    addFirst: string;
    allPaid: string;
    paidOf: string;
    of: string;
    markPaid: string;
    markUnpaid: string;
  };

  envelopes: {
    title: string;
    add: string;
    empty: string;
    addFirst: string;
    balance: string;
    target: string;
    monthlyPlan: string;
    filled: string;
    history: string;
    transfer: string;
    withdraw: string;
    addFunds: string;
    noTransactions: string;
    totalSavings: string;
    expectedSavings: string;
    dailyLimit: string;
    deposited: string;
    spentLabel: string;
    noActivity: string;
    overdraftAmount: string;
    coverFromOther: string;
    projectionAt: string;
    projectionGoal: string;
    deposit: string;
    transferTo: string;
    transferFrom: string;
    withdrawalLabel: string;
    adjustmentLabel: string;
    impulseLabel: string;
    envelope: string;
  };

  impulse: {
    title: string;
    upBy: string;
    downBy: string;
    noChange: string;
    keepItUp: string;
    thisWasImpulse: string;
  };

  transactions: {
    recent: string;
    noTransactions: string;
    addFirstHint: string;
    showAll: string;
    incomeLabel: string;
    fixedExpenseLabel: string;
    mainAccount: string;
    envelopeExpense: string;
    allocation: string;
    envelopeTransfer: string;
    withdrawal: string;
    adjustment: string;
  };

  transferTask: {
    title: string;
    markDone: string;
  };

  expense: {
    saveExpense: string;
    notePlaceholder: string;
    autoCategory: string;
    category: string;
  };

  categories: Record<string, string>;

  categorySummary: {
    title: string;
  };

  stats: {
    periodTab: string;
    categoriesTab: string;
    trendsTab: string;
    noData: string;
    categoryRanking: string;
    allCategories: string;
    vsPrevious: string;
    mostIncreased: string;
    mostDecreased: string;
    periodSummary: string;
    totalIncome: string;
    totalExpenses: string;
    savingsRate: string;
    fixedVsPlanned: string;
    planned: string;
    actual: string;
    trendTitle: string;
    noTrendData: string;
    startFirstPeriod: string;
    allocated: string;
    avgDailyExpense: string;
    daysWithoutExpense: string;
    categoryBreakdown: string;
    impulseExpenses: string;
    ofAllExpenses: string;
    chartSavings: string;
    chartExpenses: string;
    chartImpulses: string;
    chartRate: string;
    lastPeriods: string;
    period1: string;
    period2: string;
    period5: string;
    totalSavingsSum: string;
    lastExpensesLabel: string;
    tooltipSpent: string;
  };

  settings: {
    title: string;
    account: string;
    email: string;
    changePassword: string;
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
    changePasswordSubmit: string;
    changingPassword: string;
    passwordChanged: string;
    wrongPassword: string;
    passwordChangeError: string;
    passwordsMismatch: string;
    passwordMustDiffer: string;
    payday: string;
    pin: string;
    pinSet: string;
    pinNotSet: string;
    changePin: string;
    setPin: string;
    removePin: string;
    fixedExpenses: string;
    envelopesSection: string;
    data: string;
    exportCsv: string;
    exportJson: string;
    importJson: string;
    language: string;
    logout: string;
    loggingOut: string;
    deleteAccount: string;
    addFixedExpense: string;
    addEnvelope: string;
    clickToEdit: string;
    noAmount: string;
    general: string;
    export_: string;
    import_: string;
    print: string;
    encryption: string;
    encryptionActive: string;
    encryptionInactive: string;
    encryptionDescription: string;
    encryptionReactivate: string;
    pinActive: string;
    newPin: string;
    pinPlaceholder: string;
    confirmDisablePin: string;
    disablePin: string;
    archive: string;
    restore: string;
    archived: string;
    deleteConfirm: string;
    noActiveFixed: string;
    noActiveEnvelopes: string;
    importPreview: string;
    importConfirmHint: string;
    importConfirmWord: string;
    importConfirmButton: string;
    importInvalidFormat: string;
    importReadError: string;
    lastBackup: string;
    backupOld: string;
    printAction: string;
    reencryptNote: string;
    exportedAt: string;
    transactionsCount: string;
    envelopesCount: string;
    periodsCount: string;
    fixedCount: string;
  };

  onboarding: {
    payday: { title: string; subtitle: string };
    income: { title: string; subtitle: string };
    fixed: {
      title: string;
      subtitle: string;
      empty: string;
      expenseName: string;
      addFixed: string;
    };
    envelopes: {
      title: string;
      subtitle: string;
      envelopeName: string;
      addEnvelope: string;
    };
    summary: {
      title: string;
      subtitle: string;
      paycheck: string;
      paydayDay: string;
      fixedExpenses: string;
      envelopePlans: string;
      freeFundsAfter: string;
      exceedsIncome: string;
    };
    pin: {
      title: string;
      subtitle: string;
      pinLabel: string;
      confirmPin: string;
      skipPin: string;
      invalidPin: string;
      pinMismatch: string;
      finish: string;
    };
    saveError: string;
    changeIcon: string;
    clickToEditAmount: string;
    clickToEditPlan: string;
  };

  validation: {
    emailRequired: string;
    emailTooLong: string;
    emailInvalidChars: string;
    emailDoubleDot: string;
    emailInvalidFormat: string;
    passwordTooShort: string;
    passwordTooLong: string;
    passwordNeedsLetter: string;
    passwordNeedsDigit: string;
    passwordInvalidChars: string;
    nameRequired: string;
    labelRequired: string;
    amountNotInteger: string;
    amountNegative: string;
    amountTooLarge: string;
  };

  format: {
    monthsShort: string[];
    monthsFull: string[];
    monthsNominative: string[];
    today: string;
    yesterday: string;
    daysAgo: string;
    day1: string;
    day2: string;
    day5: string;
    transaction1: string;
    transaction2: string;
    transaction5: string;
    envelope1: string;
    envelope2: string;
    envelope5: string;
  };

  defaults: {
    entertainmentEnvelope: string;
    healthEnvelope: string;
    giftsEnvelope: string;
    clothesEnvelope: string;
    vacationEnvelope: string;
    emergencyEnvelope: string;
    impulseEnvelope: string;
  };

  landing: {
    nav: { login: string; register: string };
    hero: {
      badge: string;
      title1: string;
      titleHighlight: string;
      title2: string;
      subtitle: string;
      cta: string;
      ctaSecondary: string;
    };
    features: {
      free: string;
      encryption: string;
      offline: string;
    };
    featuresTitle: string;
    featuresSubtitle: string;
    featureCards: {
      budget: { title: string; description: string };
      categories: { title: string; description: string };
      envelopes: { title: string; description: string };
      impulse: { title: string; description: string };
    };
    e2e: { title: string; description: string };
    howItWorks: {
      title: string;
      step1: { title: string; description: string };
      step2: { title: string; description: string };
      step3: { title: string; description: string };
    };
    cta: { title: string; subtitle: string; button: string };
    footer: { tagline: string };
    phoneMockup: {
      freeFunds: string;
      dailyPrefix: string;
      dailyLabel: string;
      income: string;
      spent: string;
      fixedTitle: string;
      envelopesTitle: string;
    };
  };

  print: {
    print: string;
    close: string;
    loading: string;
    notFound: string;
    ongoing: string;
    income: string;
    fixedExpenses: string;
    name: string;
    plan: string;
    actual: string;
    status: string;
    total: string;
    envelopes: string;
    envelope: string;
    balance: string;
    summary: string;
    fixedPaid: string;
    envelopeExpenses: string;
    allocated: string;
    impulses: string;
    freeFunds: string;
    generatedAt: string;
  };

  pinLock: {
    title: string;
    error: string;
    forgot: string;
  };

  online: {
    offline: string;
  };

  nav: {
    dashboard: string;
    expenses: string;
    envelopes: string;
    stats: string;
  };

  sheets: {
    addEnvelope: {
      title: string;
      name: string;
      namePlaceholder: string;
      monthlyPlan: string;
      target: string;
      submit: string;
    };
    distribute: {
      title: string;
      available: string;
      proportional: string;
      manual: string;
      submit: string;
      clear: string;
      restToEmergency: string;
      plan: string;
      remaining: string;
      exceeds: string;
    };
    closePeriod: {
      title: string;
      incomeLabel: string;
      submit: string;
      summaryTitle: string;
      incomes: string;
      envelopeExpenses: string;
      allocated: string;
      impulses: string;
      issuesTitle: string;
      allGood: string;
      unpaidFixed: string;
      openTransfers: string;
      toTransfer: string;
      overdraftedEnvelopes: string;
      issuesNote: string;
      payDate: string;
    };
    addFixed: {
      title: string;
      name: string;
      namePlaceholder: string;
      amount: string;
      type: string;
      typeSingle: string;
      typeAccumulating: string;
      submit: string;
      hasEndDate: string;
      lastPayment: string;
      day: string;
      monthlyAmount: string;
    };
    withdrawal: {
      title: string;
      amount: string;
      submit: string;
    };
    transfer: {
      title: string;
      from: string;
      to: string;
      amount: string;
      submit: string;
      coverTitle: string;
      overdraftBy: string;
      coverFrom: string;
      noSource: string;
      exceedsSource: string;
    };
    editFixed: {
      title: string;
      actualAmount: string;
      submit: string;
    };
  };

  expensesList: {
    title: string;
    noExpenses: string;
    filterAll: string;
    filterImpulse: string;
    filters: string;
    searchPlaceholder: string;
    period: string;
    allPeriods: string;
    clearFilters: string;
    noResults: string;
    deleteConfirmText: string;
    onlyImpulse: string;
  };
};

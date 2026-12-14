// ============================================================
//  سجل الأنظمة (Modules Registry)
//  ------------------------------------------------------------
//  لإضافة نظام جديد:
//   1) انسخ المجلد modules/_template إلى modules/<id>
//   2) أضف عنصراً هنا بنفس الـ id
//   3) كل مجموعات (collections) النظام في Firestore يجب أن تبدأ بـ "<id>_"
//      — قواعد الحماية تمنح الصلاحية تلقائياً حسب هذه البادئة.
//
//  الحقول:
//   id          معرّف لاتيني قصير (حروف صغيرة/أرقام فقط، بدون _ )
//   title       الاسم الظاهر
//   description وصف مختصر يظهر في الصفحة الرئيسية
//   icon        أيقونة Font Awesome
//   color       لون النظام
//   path        مسار صفحة النظام
//   roles       (اختياري) أدوار داخلية للنظام — تظهر عند منح المستخدم الصلاحية
//   branchRefs  (اختياري) أين يُخزَّن اسم الفرع في سجلات النظام — لتحديثها عند إعادة تسمية فرع
//               مثال: [{ col: "inventory_items", field: "branch" }]
//   branchLists (اختياري) مستندات تحتوي قائمة أسماء فروع — مثال: [{ doc: "inventory_settings/main", field: "branches" }]
//   الفروع نفسها موحّدة لكل الأنظمة في core_branches (انظر core/shared.js)
// ============================================================
window.ALL_MODULES = [
  {
    id: 'finance',
    title: 'الخزينة',
    description: 'الإيرادات والمصروفات والعهدة والترحيل والتقارير المالية',
    icon: 'fa-cash-register',
    color: '#2a7de1',
    path: '/modules/finance/index.html',
    branchRefs: [{ col: 'finance_entries', field: 'branch' }],
    branchLists: [{ doc: 'finance_config/main', field: 'branches' }],
    roles: [
      { id: 'employee', label: 'موظف (إدخال فقط)' },
      { id: 'admin',    label: 'مسؤول الخزينة' }
    ]
  },
  {
    id: 'payroll',
    title: 'الرواتب',
    description: 'الموظفون والسلف والخصومات ومسيّر الرواتب والقسائم',
    icon: 'fa-file-invoice-dollar',
    color: '#22a861',
    path: '/modules/payroll/index.html',
    branchRefs: [
      { col: 'payroll_employees', field: 'dept' },
      { col: 'payroll_loans', field: 'dept' },
      { col: 'payroll_deductions', field: 'dept' },
      { col: 'payroll_branches', field: 'name', registry: true }
    ]
  },
  {
    id: 'docs',
    title: 'الوثائق والمهام',
    description: 'تنبيهات انتهاء الإقامات والتأمين والعقود والرخص، وقائمة المهام',
    icon: 'fa-bell',
    color: '#e8590c',
    path: '/modules/docs/index.html',
    // noCollect: أسماء الفروع في الوثائق مكتوبة يدوياً — تُحدَّث عند إعادة التسمية لكن لا تُضاف تلقائياً للقائمة الموحّدة
    branchRefs: [{ col: 'docs_documents', field: 'branch', noCollect: true }]
  },
  {
    id: 'journal',
    title: 'يوميات الفروع',
    description: 'اليومية الورقية للفروع: المصروفات والسلف والشبكة والخبز',
    icon: 'fa-book-open',
    color: '#7048e8',
    path: '/modules/journal/index.html',
    branchRefs: [{ col: 'journal_entries', field: 'branch' }],
    branchLists: [{ doc: 'journal_settings/main', field: 'branches' }]
  },
  {
    id: 'maint',
    title: 'الصيانة',
    description: 'صيانة السيارات والمعدات والمكيفات وأي أقسام أخرى، مع سجل كامل لكل أصل وتنبيه بالصيانات القادمة',
    icon: 'fa-screwdriver-wrench',
    color: '#0ca678',
    path: '/modules/maint/index.html',
    branchRefs: [{ col: 'maint_records', field: 'branch' }, { col: 'maint_assets', field: 'branch' }]
  },
  {
    id: 'meters',
    title: 'عدادات الكهرباء',
    description: 'قراءات العدادات الشهرية لكل محل، الاستهلاك والمبلغ والفرق عن الشهر السابق، مع صور العداد وتصدير Excel',
    icon: 'fa-bolt',
    color: '#f59f00',
    path: '/modules/meters/index.html'
  },
  {
    id: 'procs',
    title: 'متطلبات الإجراءات',
    description: 'متطلبات كل إجراء حكومي (نقل كفالة، تجديد إقامة، ...) مع الملاحظات والنسخ والطباعة',
    icon: 'fa-list-check',
    color: '#1971c2',
    path: '/modules/procs/index.html'
  },
  {
    id: 'hijri',
    title: 'محوّل التاريخ',
    description: 'تحويل التاريخ هجري (أم القرى) ↔ ميلادي لتواريخ الوثائق',
    icon: 'fa-calendar-days',
    color: '#5f3dc4',
    path: '/date.html'
  },
  {
    id: 'payquick',
    title: 'تسجيل سلفة / خصم',
    description: 'تسجيل سريع لسلفة عامل أو خصم إداري ينحفظ مباشرة في نظام الرواتب (يحتاج صلاحية الرواتب)',
    icon: 'fa-money-bill-transfer',
    color: '#2b8a3e',
    path: '/payroll-quick.html'
  },
  {
    id: 'vat',
    title: 'حاسبة الضريبة',
    description: 'احتساب ضريبة القيمة المضافة على سعر التكلفة وسعر البيع، وصافي الضريبة المستحقة والربح',
    icon: 'fa-percent',
    color: '#c2255c',
    path: '/vat.html'
  },
  {
    id: 'mail',
    title: 'رسائل الموظفين',
    description: 'إرسال رسالة واحدة من ايميل المؤسسة لكل الموظفين أو لمستلمين محددين (مثل: تم إيداع الراتب)',
    icon: 'fa-envelope',
    color: '#0b7285',
    path: '/mail.html'
  }
];

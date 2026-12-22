// The 18 CIS Controls of version 8.1, each with its first five safeguards, tools and advice in both languages.
// total is the number of safeguards in the control, from is the first implementation group that asks for any of them.
const controls = [
  {
    id: 1, total: 5, from: 1,
    en: { title: 'Inventory and Control of Enterprise Assets', text: 'Actively manage (inventory, track, and correct) all enterprise assets (end-user devices, including portable and mobile; network devices; non-computing/IoT devices; and servers) connected to the infrastructure physically, virtually, remotely, and those within cloud environments, to accurately know the totality of assets that need to be monitored and protected within the enterprise.' },
    ar: { title: 'جرد أصول المؤسسة ومراقبتها', text: 'تدير المؤسسة كل أصولها بالجرد والتتبع والتصحيح، من أجهزة المستخدمين وأجهزة الشبكة وإنترنت الأشياء إلى الخوادم، سواء اتصلت ببنيتها التحتية ماديا أو افتراضيا أو عن بعد أو كانت في السحابة، لتعرف بدقة ما عليها أن تراقبه وتحميه.' },
    safeguards: [
      { id: '1.1', group: 1, en: 'Establish and Maintain Detailed Enterprise Asset Inventory', ar: 'إعداد جرد مفصل لأصول المؤسسة وتحديثه' },
      { id: '1.2', group: 1, en: 'Address Unauthorized Assets', ar: 'معالجة الأصول غير المصرح بها' },
      { id: '1.3', group: 2, en: 'Utilize an Active Discovery Tool', ar: 'استخدام أداة اكتشاف نشطة' },
      { id: '1.4', group: 2, en: 'Use Dynamic Host Configuration Protocol (DHCP) Logging to Update Enterprise Asset Inventory', ar: 'تحديث جرد الأصول من سجلات بروتوكول DHCP' },
      { id: '1.5', group: 3, en: 'Use a Passive Asset Discovery Tool', ar: 'استخدام أداة اكتشاف سلبية للأصول' }
    ],
    tools: [
      { name: 'Open-AudIT', url: 'https://github.com/Opmantek/open-audit', en: 'Asset inventory and discovery', ar: 'جرد الأصول واكتشافها' },
      { name: 'OCS Inventory NG', url: 'https://ocsinventory-ng.org/', en: 'Hardware and software inventory', ar: 'جرد الأجهزة والبرمجيات' },
      { name: 'Snipe-IT', url: 'https://snipeitapp.com/', en: 'IT asset management', ar: 'إدارة أصول تقنية المعلومات' },
      { name: 'Ralph', url: 'https://github.com/allegro/ralph', en: 'Asset management for data centers', ar: 'إدارة أصول مراكز البيانات' }
    ],
    tips: [
      { en: 'Start with automated discovery to build the first inventory', ar: 'ابدأ بأدوات الاكتشاف التلقائي لتبني جردا أوليا' },
      { en: 'Feed the DHCP logs into the inventory so that new devices show up at once', ar: 'اربط سجلات DHCP بالجرد لتظهر فيه الأجهزة الجديدة فور اتصالها' },
      { en: 'Schedule regular scans to find unauthorized devices', ar: 'جدول فحصا منتظما يكشف الأجهزة غير المصرح بها' },
      { en: 'Record the owner and the criticality of every asset', ar: 'سجل لكل أصل مالكه ودرجة أهميته' }
    ]
  },
  {
    id: 2, total: 7, from: 1,
    en: { title: 'Inventory and Control of Software Assets', text: 'Actively manage (inventory, track, and correct) all software (operating systems and applications) on the network so that only authorized software is installed and can execute, and that unauthorized and unmanaged software is found and prevented from installation or execution.' },
    ar: { title: 'جرد الأصول البرمجية ومراقبتها', text: 'تدير المؤسسة كل البرمجيات بالجرد والتتبع والتصحيح، من أنظمة التشغيل إلى التطبيقات، فلا يثبت ولا يعمل منها إلا المصرح به، ويكتشف غيره ويمنع تثبيته وتشغيله.' },
    safeguards: [
      { id: '2.1', group: 1, en: 'Establish and Maintain a Software Inventory', ar: 'إعداد جرد للبرمجيات وتحديثه' },
      { id: '2.2', group: 1, en: 'Ensure Authorized Software is Currently Supported', ar: 'التأكد من أن البرمجيات المصرح بها ما زالت مدعومة' },
      { id: '2.3', group: 1, en: 'Address Unauthorized Software', ar: 'معالجة البرمجيات غير المصرح بها' },
      { id: '2.4', group: 2, en: 'Utilize Automated Software Inventory Tools', ar: 'استخدام أدوات آلية لجرد البرمجيات' },
      { id: '2.5', group: 2, en: 'Allowlist Authorized Software', ar: 'وضع قائمة سماح للبرمجيات المصرح بها' }
    ],
    tools: [
      { name: 'OCS Inventory NG', url: 'https://ocsinventory-ng.org/', en: 'Software inventory and deployment', ar: 'جرد البرمجيات وتوزيعها' },
      { name: 'osquery', url: 'https://osquery.io/', en: 'Queries endpoints with SQL', ar: 'الاستعلام عن حالة الأجهزة بلغة SQL' },
      { name: 'FOG Project', url: 'https://fogproject.org/', en: 'Computer imaging and inventory', ar: 'استنساخ أنظمة الحواسيب وجردها' },
      { name: 'AaronLocker', url: 'https://github.com/microsoft/AaronLocker', en: 'Application allowlisting for Windows', ar: 'قائمة سماح للتطبيقات على Windows' }
    ],
    tips: [
      { en: 'Put an application allowlist on critical systems', ar: 'طبق قائمة سماح للتطبيقات على الأنظمة الحرجة' },
      { en: 'Track software licenses to stay compliant', ar: 'تابع تراخيص البرمجيات لضمان الامتثال' },
      { en: 'Update the software inventory automatically', ar: 'حدث جرد البرمجيات آليا' },
      { en: 'Give users a list of approved software', ar: 'ضع للمستخدمين فهرسا بالبرمجيات المعتمدة' }
    ]
  },
  {
    id: 3, total: 14, from: 1,
    en: { title: 'Data Protection', text: 'Develop processes and technical controls to identify, classify, securely handle, retain, and dispose of data.' },
    ar: { title: 'حماية البيانات', text: 'تضع المؤسسة إجراءات وضوابط تقنية لتحديد البيانات وتصنيفها والتعامل معها بأمان والاحتفاظ بها والتخلص منها.' },
    safeguards: [
      { id: '3.1', group: 1, en: 'Establish and Maintain a Data Management Process', ar: 'وضع إجراء لإدارة البيانات وتحديثه' },
      { id: '3.2', group: 1, en: 'Establish and Maintain a Data Inventory', ar: 'إعداد جرد للبيانات وتحديثه' },
      { id: '3.3', group: 1, en: 'Configure Data Access Control Lists', ar: 'ضبط قوائم التحكم في الوصول إلى البيانات' },
      { id: '3.4', group: 1, en: 'Enforce Data Retention', ar: 'تطبيق مدد الاحتفاظ بالبيانات' },
      { id: '3.5', group: 1, en: 'Securely Dispose of Data', ar: 'التخلص من البيانات بطريقة آمنة' }
    ],
    tools: [
      { name: 'VeraCrypt', url: 'https://veracrypt.io/en/Home.html', en: 'Disk encryption', ar: 'تشفير الأقراص' },
      { name: 'Cryptomator', url: 'https://cryptomator.org/', en: 'Encryption of files kept in the cloud', ar: 'تشفير الملفات المحفوظة في السحابة' },
      { name: 'OpenDLP', url: 'https://github.com/ezarko/opendlp', en: 'Finds sensitive data on machines, last released in 2012', ar: 'البحث عن البيانات الحساسة على الأجهزة، وآخر إصدار منه عام 2012' },
      { name: 'BleachBit', url: 'https://www.bleachbit.org/', en: 'Secure deletion of files', ar: 'حذف الملفات حذفا آمنا' }
    ],
    tips: [
      { en: 'Classify data by its sensitivity', ar: 'صنف البيانات حسب حساسيتها' },
      { en: 'Encrypt data in storage and in transit', ar: 'شفر البيانات في التخزين وأثناء النقل' },
      { en: 'Write down how long each kind of data is kept', ar: 'ضع سياسة لمدة الاحتفاظ بالبيانات' },
      { en: 'Use a secure deletion tool when sensitive data is disposed of', ar: 'استخدم أدوات الحذف الآمن عند التخلص من البيانات الحساسة' }
    ]
  },
  {
    id: 4, total: 12, from: 1,
    en: { title: 'Secure Configuration of Enterprise Assets and Software', text: 'Establish and maintain the secure configuration of enterprise assets (end-user devices, including portable and mobile; network devices; non-computing/IoT devices; and servers) and software (operating systems and applications).' },
    ar: { title: 'التهيئة الآمنة للأصول والبرمجيات', text: 'تضع المؤسسة تهيئة آمنة لأصولها وبرمجياتها وتحافظ عليها، من أجهزة المستخدمين وأجهزة الشبكة وإنترنت الأشياء والخوادم إلى أنظمة التشغيل والتطبيقات.' },
    safeguards: [
      { id: '4.1', group: 1, en: 'Establish and Maintain a Secure Configuration Process', ar: 'وضع إجراء للتهيئة الآمنة وتحديثه' },
      { id: '4.2', group: 1, en: 'Establish and Maintain a Secure Configuration Process for Network Infrastructure', ar: 'وضع إجراء للتهيئة الآمنة لأجهزة الشبكة وتحديثه' },
      { id: '4.3', group: 1, en: 'Configure Automatic Session Locking on Enterprise Assets', ar: 'ضبط القفل التلقائي للجلسات على أصول المؤسسة' },
      { id: '4.4', group: 1, en: 'Implement and Manage a Firewall on Servers', ar: 'تشغيل جدار حماية على الخوادم وإدارته' },
      { id: '4.5', group: 1, en: 'Implement and Manage a Firewall on End-User Devices', ar: 'تشغيل جدار حماية على أجهزة المستخدمين وإدارته' }
    ],
    tools: [
      { name: 'OpenSCAP', url: 'https://www.open-scap.org/', en: 'Compliance checks and vulnerability assessment', ar: 'فحص الامتثال وتقييم الثغرات' },
      { name: 'Lynis', url: 'https://cisofy.com/lynis/', en: 'Security audit and hardening of Linux and Unix', ar: 'تدقيق أنظمة لينكس ويونكس وتحصينها' },
      { name: 'Ansible', url: 'https://www.ansible.com/', en: 'Automated configuration', ar: 'أتمتة تهيئة الأنظمة' },
      { name: 'Chef InSpec', url: 'https://www.chef.io/products/chef-inspec', en: 'Compliance tests written as code, with packages that need a license key since version 6', ar: 'اختبارات امتثال تكتب كما تكتب الشيفرة، وحزمه الجاهزة تحتاج إلى مفتاح ترخيص منذ الإصدار السادس' }
    ],
    tips: [
      { en: 'Take the CIS Benchmarks as your baseline', ar: 'اتخذ معايير CIS للتهيئة الآمنة أساسا لإعداداتك' },
      { en: 'Apply the configuration and verify it automatically', ar: 'انشر الإعدادات وتحقق منها آليا' },
      { en: 'Audit system configurations regularly', ar: 'راجع إعدادات الأنظمة بانتظام' },
      { en: 'Document every configuration standard', ar: 'وثق معايير التهيئة كلها' }
    ]
  },
  {
    id: 5, total: 6, from: 1,
    en: { title: 'Account Management', text: 'Use processes and tools to assign and manage authorization to credentials for user accounts, including administrator accounts, as well as service accounts, to enterprise assets and software.' },
    ar: { title: 'إدارة الحسابات', text: 'تمنح المؤسسة صلاحيات الحسابات على أصولها وبرمجياتها وتديرها بإجراءات وأدوات محددة، ومنها حسابات مديري الأنظمة وحسابات الخدمات.' },
    safeguards: [
      { id: '5.1', group: 1, en: 'Establish and Maintain an Inventory of Accounts', ar: 'إعداد جرد للحسابات وتحديثه' },
      { id: '5.2', group: 1, en: 'Use Unique Passwords', ar: 'استخدام كلمة مرور مختلفة لكل حساب' },
      { id: '5.3', group: 1, en: 'Disable Dormant Accounts', ar: 'تعطيل الحسابات الخاملة' },
      { id: '5.4', group: 1, en: 'Restrict Administrator Privileges to Dedicated Administrator Accounts', ar: 'قصر صلاحيات مدير النظام على حسابات مخصصة له' },
      { id: '5.5', group: 2, en: 'Establish and Maintain an Inventory of Service Accounts', ar: 'إعداد جرد لحسابات الخدمات وتحديثه' }
    ],
    tools: [
      { name: 'FreeIPA', url: 'https://www.freeipa.org/', en: 'Identity management for Linux', ar: 'إدارة الهويات في بيئات لينكس' },
      { name: 'Keycloak', url: 'https://www.keycloak.org/', en: 'Single sign-on and identity management', ar: 'الدخول الموحد وإدارة الهويات' },
      { name: 'OpenLDAP', url: 'https://www.openldap.org/', en: 'Directory service', ar: 'خدمة دليل للمستخدمين' },
      { name: 'Bitwarden', url: 'https://bitwarden.com/', en: 'Password manager', ar: 'إدارة كلمات المرور' }
    ],
    tips: [
      { en: 'Turn on multi-factor authentication for every account', ar: 'فعل المصادقة متعددة العوامل للحسابات كلها' },
      { en: 'Manage identities from one system', ar: 'أدر الهويات من نظام واحد' },
      { en: 'Review unused accounts regularly and disable them', ar: 'راجع الحسابات غير المستخدمة بانتظام وعطلها' },
      { en: 'Enforce a strong password policy', ar: 'افرض سياسة قوية لكلمات المرور' }
    ]
  },
  {
    id: 6, total: 8, from: 1,
    en: { title: 'Access Control Management', text: 'Use processes and tools to create, assign, manage, and revoke access credentials and privileges for user, administrator, and service accounts for enterprise assets and software.' },
    ar: { title: 'إدارة التحكم في الوصول', text: 'تنشئ المؤسسة بيانات الدخول والصلاحيات على أصولها وبرمجياتها وتمنحها وتديرها وتلغيها لحسابات المستخدمين ومديري الأنظمة والخدمات.' },
    safeguards: [
      { id: '6.1', group: 1, en: 'Establish an Access Granting Process', ar: 'وضع إجراء لمنح الصلاحيات' },
      { id: '6.2', group: 1, en: 'Establish an Access Revoking Process', ar: 'وضع إجراء لإلغاء الصلاحيات' },
      { id: '6.3', group: 1, en: 'Require MFA for Externally-Exposed Applications', ar: 'اشتراط المصادقة متعددة العوامل للتطبيقات المتاحة من خارج المؤسسة' },
      { id: '6.4', group: 1, en: 'Require MFA for Remote Network Access', ar: 'اشتراط المصادقة متعددة العوامل للوصول إلى الشبكة عن بعد' },
      { id: '6.5', group: 1, en: 'Require MFA for Administrative Access', ar: 'اشتراط المصادقة متعددة العوامل لوصول مديري الأنظمة' }
    ],
    tools: [
      { name: 'privacyIDEA', url: 'https://www.privacyidea.org/', en: 'Multi-factor authentication server', ar: 'خادم للمصادقة متعددة العوامل' },
      { name: 'LinOTP', url: 'https://www.linotp.org/', en: 'One-time password server', ar: 'خادم لكلمات المرور المستخدمة مرة واحدة' },
      { name: 'Apache Guacamole', url: 'https://guacamole.apache.org/', en: 'Remote desktop gateway in the browser', ar: 'بوابة للوصول إلى الأجهزة عن بعد من المتصفح' },
      { name: 'sudo', url: 'https://www.sudo.ws/', en: 'Limits and records commands run as administrator', ar: 'تقييد الأوامر التي تنفذ بصلاحية المدير وتسجيلها' }
    ],
    tips: [
      { en: 'Apply the principle of least privilege', ar: 'طبق مبدأ الحد الأدنى من الصلاحيات' },
      { en: 'Grant access by role (RBAC)', ar: 'امنح الصلاحيات حسب الدور الوظيفي (RBAC)' },
      { en: 'Require multi-factor authentication for all privileged access', ar: 'اشترط المصادقة متعددة العوامل لكل وصول بصلاحيات حساسة' },
      { en: 'Audit access permissions regularly', ar: 'راجع صلاحيات الوصول بانتظام' }
    ]
  },
  {
    id: 7, total: 7, from: 1,
    en: { title: 'Continuous Vulnerability Management', text: 'Develop a plan to continuously assess and track vulnerabilities on all enterprise assets within the enterprise\'s infrastructure, in order to remediate, and minimize, the window of opportunity for attackers.' },
    ar: { title: 'الإدارة المستمرة للثغرات', text: 'تضع المؤسسة خطة لتقييم الثغرات ومتابعتها باستمرار في كل أصولها، لتعالجها وتقصر الوقت المتاح للمهاجم.' },
    safeguards: [
      { id: '7.1', group: 1, en: 'Establish and Maintain a Vulnerability Management Process', ar: 'وضع إجراء لإدارة الثغرات وتحديثه' },
      { id: '7.2', group: 1, en: 'Establish and Maintain a Remediation Process', ar: 'وضع إجراء لمعالجة الثغرات وتحديثه' },
      { id: '7.3', group: 1, en: 'Perform Automated Operating System Patch Management', ar: 'تثبيت تحديثات أنظمة التشغيل آليا' },
      { id: '7.4', group: 1, en: 'Perform Automated Application Patch Management', ar: 'تثبيت تحديثات التطبيقات آليا' },
      { id: '7.5', group: 2, en: 'Perform Automated Vulnerability Scans of Internal Enterprise Assets', ar: 'فحص الأصول الداخلية آليا بحثا عن الثغرات' }
    ],
    tools: [
      { name: 'OpenVAS', url: 'https://www.openvas.org/', en: 'Vulnerability scanner', ar: 'ماسح ثغرات' },
      { name: 'Nessus Essentials', url: 'https://www.tenable.com/products/nessus/nessus-essentials', en: 'Vulnerability scanner, free for five addresses and non-commercial use, not open source', ar: 'ماسح ثغرات، مجاني لخمسة عناوين في غير العمل التجاري، وشيفرته غير متاحة' },
      { name: 'Trivy', url: 'https://github.com/aquasecurity/trivy', en: 'Scans containers and their packages', ar: 'فحص الحاويات وحزمها' },
      { name: 'Vuls', url: 'https://vuls.io/', en: 'Agentless vulnerability scanner', ar: 'فحص الثغرات بلا برنامج يثبت على الخوادم' }
    ],
    tips: [
      { en: 'Schedule automated vulnerability scans', ar: 'جدول فحص الثغرات آليا وبانتظام' },
      { en: 'Rank vulnerabilities by risk and ease of exploitation', ar: 'رتب الثغرات حسب خطرها وسهولة استغلالها' },
      { en: 'Automate patching where you can', ar: 'ثبت التحديثات الأمنية آليا حيث أمكن' },
      { en: 'Measure how fast vulnerabilities are fixed', ar: 'قس المدة التي تستغرقها معالجة الثغرات' }
    ]
  },
  {
    id: 8, total: 12, from: 1,
    en: { title: 'Audit Log Management', text: 'Collect, alert, review, and retain audit logs of events that could help detect, understand, or recover from an attack.' },
    ar: { title: 'إدارة سجلات التدقيق', text: 'تجمع المؤسسة سجلات الأحداث وتنبه عليها وتراجعها وتحتفظ بها، فتعينها على كشف الهجوم أو فهمه أو التعافي منه.' },
    safeguards: [
      { id: '8.1', group: 1, en: 'Establish and Maintain an Audit Log Management Process', ar: 'وضع إجراء لإدارة سجلات التدقيق وتحديثه' },
      { id: '8.2', group: 1, en: 'Collect Audit Logs', ar: 'جمع سجلات التدقيق' },
      { id: '8.3', group: 1, en: 'Ensure Adequate Audit Log Storage', ar: 'توفير مساحة كافية لسجلات التدقيق' },
      { id: '8.4', group: 2, en: 'Standardize Time Synchronization', ar: 'توحيد الوقت بين الأنظمة' },
      { id: '8.5', group: 2, en: 'Collect Detailed Audit Logs', ar: 'جمع سجلات تدقيق مفصلة' }
    ],
    tools: [
      { name: 'Elastic Stack', url: 'https://www.elastic.co/elastic-stack', en: 'Collects, searches and displays logs', ar: 'جمع السجلات والبحث فيها وعرضها' },
      { name: 'Graylog', url: 'https://graylog.org/', en: 'Log management, under a license that limits offering it as a service (SSPL)', ar: 'إدارة السجلات، ورخصته (SSPL) تقيد تقديمه خدمة للغير' },
      { name: 'Wazuh', url: 'https://wazuh.com/', en: 'Security monitoring and event management', ar: 'المراقبة الأمنية وإدارة الأحداث' },
      { name: 'OSSEC', url: 'https://www.ossec.net/', en: 'Intrusion detection on the host', ar: 'كشف التسلل على الجهاز' }
    ],
    tips: [
      { en: 'Bring the logs of every system to one place', ar: 'اجمع سجلات الأنظمة كلها في مكان واحد' },
      { en: 'Alert on critical events as they happen', ar: 'فعل التنبيه الفوري على الأحداث الحرجة' },
      { en: 'Protect logs from tampering and keep them long enough', ar: 'احم السجلات من التلاعب واحتفظ بها مدة كافية' },
      { en: 'Synchronize the time on every system (NTP)', ar: 'وحد الوقت بين الأنظمة كلها (NTP)' }
    ]
  },
  {
    id: 9, total: 7, from: 1,
    en: { title: 'Email and Web Browser Protections', text: 'Improve protections and detections of threats from email and web vectors, as these are opportunities for attackers to manipulate human behavior through direct engagement.' },
    ar: { title: 'حماية البريد الإلكتروني ومتصفح الويب', text: 'تحسن المؤسسة الحماية من تهديدات البريد والويب وكشفها، لأن المهاجم يخاطب الناس منهما مباشرة ويؤثر في سلوكهم.' },
    safeguards: [
      { id: '9.1', group: 1, en: 'Ensure Use of Only Fully Supported Browsers and Email Clients', ar: 'قصر الاستخدام على المتصفحات وبرامج البريد المدعومة' },
      { id: '9.2', group: 1, en: 'Use DNS Filtering Services', ar: 'استخدام خدمات ترشيح أسماء النطاقات (DNS)' },
      { id: '9.3', group: 2, en: 'Maintain and Enforce Network-Based URL Filters', ar: 'ترشيح عناوين المواقع على مستوى الشبكة وتحديث المرشح' },
      { id: '9.4', group: 2, en: 'Restrict Unnecessary or Unauthorized Browser and Email Client Extensions', ar: 'تقييد إضافات المتصفح وبرنامج البريد غير الضرورية أو غير المصرح بها' },
      { id: '9.5', group: 2, en: 'Implement DMARC', ar: 'تطبيق DMARC' }
    ],
    tools: [
      { name: 'Pi-hole', url: 'https://pi-hole.net/', en: 'Blocks advertising and malicious domains for a whole network', ar: 'حجب الإعلانات والنطاقات الضارة عن الشبكة كلها' },
      { name: 'MailScanner', url: 'https://mailscanner.info/', en: 'Email security gateway', ar: 'بوابة لحماية البريد' },
      { name: 'ClamAV', url: 'https://www.clamav.net/', en: 'Antivirus engine for mail gateways', ar: 'محرك لمكافحة الفيروسات في بوابات البريد' },
      { name: 'Rspamd', url: 'https://rspamd.com/', en: 'Spam filtering', ar: 'ترشيح البريد المزعج' }
    ],
    tips: [
      { en: 'Filter DNS to block malicious domains', ar: 'رشح أسماء النطاقات لحجب الضار منها' },
      { en: 'Set up email authentication (SPF, DKIM, DMARC)', ar: 'اضبط مصادقة البريد (SPF وDKIM وDMARC)' },
      { en: 'Allow only approved browser extensions', ar: 'اسمح بإضافات المتصفح المعتمدة وحدها' },
      { en: 'Open email attachments in an isolated environment first', ar: 'افحص مرفقات البريد في بيئة معزولة' }
    ]
  },
  {
    id: 10, total: 7, from: 1,
    en: { title: 'Malware Defenses', text: 'Prevent or control the installation, spread, and execution of malicious applications, code, or scripts on enterprise assets.' },
    ar: { title: 'الحماية من البرمجيات الخبيثة', text: 'تمنع المؤسسة تثبيت التطبيقات والشيفرات الخبيثة وانتشارها وتشغيلها على أصولها، أو تحد منها.' },
    safeguards: [
      { id: '10.1', group: 1, en: 'Deploy and Maintain Anti-Malware Software', ar: 'تثبيت برنامج لمكافحة البرمجيات الخبيثة وتحديثه' },
      { id: '10.2', group: 1, en: 'Configure Automatic Anti-Malware Signature Updates', ar: 'ضبط التحديث التلقائي لبصمات البرمجيات الخبيثة' },
      { id: '10.3', group: 1, en: 'Disable Autorun and Autoplay for Removable Media', ar: 'تعطيل التشغيل التلقائي للوسائط المحمولة' },
      { id: '10.4', group: 2, en: 'Configure Automatic Anti-Malware Scanning of Removable Media', ar: 'ضبط الفحص التلقائي للوسائط المحمولة' },
      { id: '10.5', group: 2, en: 'Enable Anti-Exploitation Features', ar: 'تفعيل خصائص منع استغلال الثغرات' }
    ],
    tools: [
      { name: 'ClamAV', url: 'https://www.clamav.net/', en: 'Antivirus engine', ar: 'محرك لمكافحة الفيروسات' },
      { name: 'Wazuh', url: 'https://wazuh.com/', en: 'Endpoint monitoring and malware detection', ar: 'مراقبة الأجهزة وكشف البرمجيات الخبيثة' },
      { name: 'YARA', url: 'https://virustotal.github.io/yara/', en: 'Rules that identify and classify malware, continued in YARA-X', ar: 'قواعد للتعرف على البرمجيات الخبيثة وتصنيفها، ويستمر تطويرها في YARA-X' },
      { name: 'osquery', url: 'https://osquery.io/', en: 'Queries endpoints when hunting for threats', ar: 'الاستعلام عن الأجهزة في صيد التهديدات' }
    ],
    tips: [
      { en: 'Install anti-malware on every endpoint and server', ar: 'ثبت مكافحة البرمجيات الخبيثة على الأجهزة والخوادم كلها' },
      { en: 'Turn on automatic signature updates', ar: 'فعل التحديث التلقائي لبصمات البرمجيات الخبيثة' },
      { en: 'Scan files as they are opened and on a schedule', ar: 'افحص الملفات عند فتحها وفي مواعيد مجدولة' },
      { en: 'Disable autorun for removable media', ar: 'عطل التشغيل التلقائي للوسائط المحمولة' }
    ]
  },
  {
    id: 11, total: 5, from: 1,
    en: { title: 'Data Recovery', text: 'Establish and maintain data recovery practices sufficient to restore in-scope enterprise assets to a pre-incident and trusted state.' },
    ar: { title: 'استعادة البيانات', text: 'تضع المؤسسة ممارسات لاستعادة البيانات تكفي لإعادة أصولها إلى حالة موثوقة سابقة للحادثة.' },
    safeguards: [
      { id: '11.1', group: 1, en: 'Establish and Maintain a Data Recovery Process', ar: 'وضع إجراء لاستعادة البيانات وتحديثه' },
      { id: '11.2', group: 1, en: 'Perform Automated Backups', ar: 'أخذ نسخ احتياطية آليا' },
      { id: '11.3', group: 1, en: 'Protect Recovery Data', ar: 'حماية بيانات الاستعادة' },
      { id: '11.4', group: 1, en: 'Establish and Maintain an Isolated Instance of Recovery Data', ar: 'حفظ نسخة معزولة من بيانات الاستعادة' },
      { id: '11.5', group: 2, en: 'Test Data Recovery', ar: 'اختبار استعادة البيانات' }
    ],
    tools: [
      { name: 'Bacula', url: 'https://www.bacula.org/', en: 'Backup for whole organizations', ar: 'نسخ احتياطي للمؤسسات' },
      { name: 'restic', url: 'https://restic.net/', en: 'Fast, encrypted backup', ar: 'نسخ احتياطي سريع ومشفر' },
      { name: 'BorgBackup', url: 'https://www.borgbackup.org/', en: 'Backup with deduplication', ar: 'نسخ احتياطي لا يكرر البيانات' },
      { name: 'UrBackup', url: 'https://www.urbackup.org/', en: 'Backup from clients to a server', ar: 'نسخ احتياطي من الأجهزة إلى خادم' }
    ],
    tips: [
      { en: 'Follow the 3-2-1 rule for backups', ar: 'اتبع قاعدة 3-2-1 في النسخ الاحتياطي' },
      { en: 'Encrypt backups in storage and in transit', ar: 'شفر النسخ الاحتياطية في التخزين وأثناء النقل' },
      { en: 'Test the restore procedure regularly', ar: 'اختبر إجراءات الاستعادة بانتظام' },
      { en: 'Keep a copy offline', ar: 'احفظ نسخة منفصلة عن الشبكة' }
    ]
  },
  {
    id: 12, total: 8, from: 1,
    en: { title: 'Network Infrastructure Management', text: 'Establish, implement, and actively manage (track, report, correct) network devices, in order to prevent attackers from exploiting vulnerable network services and access points.' },
    ar: { title: 'إدارة البنية التحتية للشبكة', text: 'تدير المؤسسة أجهزة الشبكة بالتتبع والإبلاغ والتصحيح، لتمنع المهاجم من استغلال الضعيف من خدمات الشبكة ونقاط الوصول.' },
    safeguards: [
      { id: '12.1', group: 1, en: 'Ensure Network Infrastructure is Up-to-Date', ar: 'إبقاء أجهزة الشبكة محدثة' },
      { id: '12.2', group: 2, en: 'Establish and Maintain a Secure Network Architecture', ar: 'وضع معمارية آمنة للشبكة والمحافظة عليها' },
      { id: '12.3', group: 2, en: 'Securely Manage Network Infrastructure', ar: 'إدارة أجهزة الشبكة بطريقة آمنة' },
      { id: '12.4', group: 2, en: 'Establish and Maintain Architecture Diagram(s)', ar: 'إعداد مخططات المعمارية وتحديثها' },
      { id: '12.5', group: 2, en: 'Centralize Network Authentication, Authorization, and Auditing (AAA)', ar: 'توحيد المصادقة ومنح الصلاحيات والتدقيق في الشبكة (AAA)' }
    ],
    tools: [
      { name: 'pfSense', url: 'https://www.pfsense.org/', en: 'Firewall and router', ar: 'جدار حماية وموجه' },
      { name: 'OpenWrt', url: 'https://openwrt.org/', en: 'Linux system for routers', ar: 'نظام لينكس لأجهزة التوجيه' },
      { name: 'Nmap', url: 'https://nmap.org/', en: 'Network discovery and security auditing', ar: 'اكتشاف الشبكة وتدقيق أمنها' },
      { name: 'NetBox', url: 'https://github.com/netbox-community/netbox', en: 'Records addresses, devices and racks', ar: 'سجل لعناوين الشبكة وأجهزتها' }
    ],
    tips: [
      { en: 'Document the network architecture and keep the diagrams current', ar: 'وثق معمارية الشبكة وحدث مخططاتها' },
      { en: 'Divide the network into security zones', ar: 'قسم الشبكة إلى نطاقات أمنية' },
      { en: 'Manage network devices over secure protocols', ar: 'أدر أجهزة الشبكة ببروتوكولات آمنة' },
      { en: 'Control what may join the network (NAC)', ar: 'تحكم فيما يتصل بالشبكة (NAC)' }
    ]
  },
  {
    id: 13, total: 11, from: 2,
    en: { title: 'Network Monitoring and Defense', text: 'Operate processes and tooling to establish and maintain comprehensive network monitoring and defense against security threats across the enterprise\'s network infrastructure and user base.' },
    ar: { title: 'مراقبة الشبكة والدفاع عنها', text: 'تشغل المؤسسة إجراءات وأدوات لمراقبة الشبكة والدفاع عنها من التهديدات، في بنيتها التحتية ولدى مستخدميها.' },
    safeguards: [
      { id: '13.1', group: 2, en: 'Centralize Security Event Alerting', ar: 'جمع تنبيهات الأحداث الأمنية في مكان واحد' },
      { id: '13.2', group: 2, en: 'Deploy a Host-Based Intrusion Detection Solution', ar: 'استخدام نظام لكشف التسلل على الأجهزة' },
      { id: '13.3', group: 2, en: 'Deploy a Network Intrusion Detection Solution', ar: 'استخدام نظام لكشف التسلل على الشبكة' },
      { id: '13.4', group: 2, en: 'Perform Traffic Filtering Between Network Segments', ar: 'ترشيح الحركة بين أجزاء الشبكة' },
      { id: '13.5', group: 2, en: 'Manage Access Control for Remote Assets', ar: 'ضبط وصول الأجهزة البعيدة' }
    ],
    tools: [
      { name: 'Suricata', url: 'https://suricata.io/', en: 'Network intrusion detection and prevention', ar: 'كشف التسلل على الشبكة ومنعه' },
      { name: 'Zeek', url: 'https://zeek.org/', en: 'Network traffic analysis', ar: 'تحليل حركة الشبكة' },
      { name: 'Security Onion', url: 'https://securityonionsolutions.com/', en: 'Network monitoring platform, under a license that limits offering it as a service (Elastic 2.0)', ar: 'منصة لمراقبة الشبكة، ورخصتها (Elastic 2.0) تقيد تقديمها خدمة للغير' },
      { name: 'Snort', url: 'https://www.snort.org/', en: 'Network intrusion detection', ar: 'كشف التسلل على الشبكة' }
    ],
    tips: [
      { en: 'Place intrusion detection and prevention at the network boundary', ar: 'انشر أنظمة كشف التسلل ومنعه على حدود الشبكة' },
      { en: 'Watch the traffic between internal segments', ar: 'راقب الحركة الداخلية بين أجزاء الشبكة' },
      { en: 'Send network alerts to the SIEM', ar: 'اربط مراقبة الشبكة بنظام إدارة المعلومات والأحداث الأمنية (SIEM)' },
      { en: 'Learn what normal traffic looks like', ar: 'اعرف النمط المعتاد لحركة الشبكة' }
    ]
  },
  {
    id: 14, total: 9, from: 1,
    en: { title: 'Security Awareness and Skills Training', text: 'Establish and maintain a security awareness program to influence behavior among the workforce to be security conscious and properly skilled to reduce cybersecurity risks to the enterprise.' },
    ar: { title: 'التوعية الأمنية والتدريب على المهارات', text: 'تضع المؤسسة برنامجا للتوعية الأمنية يؤثر في سلوك العاملين ويكسبهم المهارات، فتقل المخاطر السيبرانية عليها.' },
    safeguards: [
      { id: '14.1', group: 1, en: 'Establish and Maintain a Security Awareness Program', ar: 'وضع برنامج للتوعية الأمنية والمحافظة عليه' },
      { id: '14.2', group: 1, en: 'Train Workforce Members to Recognize Social Engineering Attacks', ar: 'تدريب العاملين على التعرف على هجمات الهندسة الاجتماعية' },
      { id: '14.3', group: 1, en: 'Train Workforce Members on Authentication Best Practices', ar: 'تدريب العاملين على الممارسات السليمة للمصادقة' },
      { id: '14.4', group: 1, en: 'Train Workforce on Data Handling Best Practices', ar: 'تدريب العاملين على التعامل السليم مع البيانات' },
      { id: '14.5', group: 1, en: 'Train Workforce Members on Causes of Unintentional Data Exposure', ar: 'تدريب العاملين على أسباب انكشاف البيانات بغير قصد' }
    ],
    tools: [
      { name: 'Gophish', url: 'https://getgophish.com/', en: 'Phishing simulation', ar: 'محاكاة التصيد' },
      { name: 'King Phisher', url: 'https://github.com/rsmusllp/king-phisher', en: 'Phishing simulation, no longer developed', ar: 'محاكاة التصيد، وقد توقف تطويره' },
      { name: 'OWASP Security Shepherd', url: 'https://github.com/OWASP/SecurityShepherd', en: 'Training in web and mobile application security', ar: 'تدريب على أمن تطبيقات الويب والهاتف' }
    ],
    tips: [
      { en: 'Run phishing simulations regularly', ar: 'أجر حملات محاكاة للتصيد بانتظام' },
      { en: 'Train each group on what its work needs', ar: 'درب كل فئة على ما يخص عملها' },
      { en: 'Track who completed the training and what it changed', ar: 'تابع إتمام التدريب وأثره' },
      { en: 'Update the material as threats change', ar: 'حدث مادة التدريب كلما تغيرت التهديدات' }
    ]
  },
  {
    id: 15, total: 7, from: 1,
    en: { title: 'Service Provider Management', text: 'Develop a process to evaluate service providers who hold sensitive data, or are responsible for an enterprise\'s critical IT platforms or processes, to ensure these providers are protecting those platforms and data appropriately.' },
    ar: { title: 'إدارة مقدمي الخدمات', text: 'تضع المؤسسة إجراء لتقييم مقدمي الخدمات الذين يحتفظون ببيانات حساسة أو يشغلون منصات وعمليات حيوية لها، لتتأكد من أنهم يحمونها كما يجب.' },
    safeguards: [
      { id: '15.1', group: 1, en: 'Establish and Maintain an Inventory of Service Providers', ar: 'إعداد جرد لمقدمي الخدمات وتحديثه' },
      { id: '15.2', group: 2, en: 'Establish and Maintain a Service Provider Management Policy', ar: 'وضع سياسة لإدارة مقدمي الخدمات وتحديثها' },
      { id: '15.3', group: 2, en: 'Classify Service Providers', ar: 'تصنيف مقدمي الخدمات' },
      { id: '15.4', group: 2, en: 'Ensure Service Provider Contracts Include Security Requirements', ar: 'تضمين المتطلبات الأمنية في عقود مقدمي الخدمات' },
      { id: '15.5', group: 3, en: 'Assess Service Providers', ar: 'تقييم مقدمي الخدمات' }
    ],
    tools: [
      { name: 'VSAQ', url: 'https://github.com/google/vsaq', en: 'Security questionnaires for suppliers, archived by Google', ar: 'استبانات أمنية للموردين، وقد أوقفتها Google' },
      { name: 'eramba', url: 'https://www.eramba.org/', en: 'Governance and risk, with questionnaires for suppliers, free in part and not open source', ar: 'الحوكمة والمخاطر، وفيه استبانات للموردين، ونسخته المجانية محدودة ورخصتها مقيدة' }
    ],
    tips: [
      { en: 'Keep a complete inventory of suppliers', ar: 'احتفظ بجرد كامل للموردين' },
      { en: 'Classify suppliers by risk', ar: 'صنف الموردين حسب الخطر' },
      { en: 'Put security requirements in the contracts', ar: 'ضمن العقود متطلبات أمنية' },
      { en: 'Assess the security of suppliers regularly', ar: 'قيم أمن الموردين بانتظام' }
    ]
  },
  {
    id: 16, total: 14, from: 2,
    en: { title: 'Application Software Security', text: 'Manage the security life cycle of in-house developed, hosted, or acquired software to prevent, detect, and remediate security weaknesses before they can impact the enterprise.' },
    ar: { title: 'أمن برمجيات التطبيقات', text: 'تدير المؤسسة أمن البرمجيات في كل مراحلها، ما طورته وما تستضيفه وما اشترته، فتمنع مواطن الضعف وتكشفها وتعالجها قبل أن تضر بها.' },
    safeguards: [
      { id: '16.1', group: 2, en: 'Establish and Maintain a Secure Application Development Process', ar: 'وضع إجراء للتطوير الآمن للتطبيقات وتحديثه' },
      { id: '16.2', group: 2, en: 'Establish and Maintain a Process to Accept and Address Software Vulnerabilities', ar: 'وضع إجراء لاستقبال بلاغات الثغرات البرمجية ومعالجتها' },
      { id: '16.3', group: 2, en: 'Perform Root Cause Analysis on Security Vulnerabilities', ar: 'تحليل السبب الجذري للثغرات الأمنية' },
      { id: '16.4', group: 2, en: 'Establish and Manage an Inventory of Third-Party Software Components', ar: 'إعداد جرد للمكونات البرمجية الخارجية وإدارته' },
      { id: '16.5', group: 2, en: 'Use Up-to-Date and Trusted Third-Party Software Components', ar: 'استخدام مكونات خارجية محدثة وموثوقة' }
    ],
    tools: [
      { name: 'SonarQube', url: 'https://www.sonarsource.com/open-source-editions/', en: 'Code quality and security analysis, with analyzers under a restricted license', ar: 'تحليل جودة الشيفرة وأمنها، وأدوات التحليل فيه برخصة مقيدة' },
      { name: 'ZAP', url: 'https://www.zaproxy.org/', en: 'Web application scanner', ar: 'فحص تطبيقات الويب' },
      { name: 'Dependency-Check', url: 'https://owasp.org/projects/dependency-check', en: 'Known vulnerabilities in the libraries you use', ar: 'الثغرات المعروفة في المكتبات المستخدمة' },
      { name: 'Bandit', url: 'https://github.com/PyCQA/bandit', en: 'Security checks for Python code', ar: 'فحص أمن شيفرة بايثون' }
    ],
    tips: [
      { en: 'Put security tests in the build and release pipeline (CI/CD)', ar: 'أدخل اختبار الأمن في مسار البناء والنشر (CI/CD)' },
      { en: 'Analyze the code before it runs and while it runs', ar: 'حلل الشيفرة قبل تشغيلها وأثناء عملها' },
      { en: 'Track vulnerabilities in third-party components', ar: 'تابع ثغرات المكونات الخارجية' },
      { en: 'Adopt secure coding standards', ar: 'اعتمد معايير للكتابة الآمنة للشيفرة' }
    ]
  },
  {
    id: 17, total: 9, from: 1,
    en: { title: 'Incident Response Management', text: 'Establish a program to develop and maintain an incident response capability (e.g., policies, plans, procedures, defined roles, training, and communications) to prepare, detect, and quickly respond to an attack.' },
    ar: { title: 'إدارة الاستجابة للحوادث', text: 'تنشئ المؤسسة برنامجا للاستجابة للحوادث بسياساته وخططه وإجراءاته وأدواره وتدريبه واتصالاته، تستعد به للهجوم وتكشفه وتستجيب له بسرعة.' },
    safeguards: [
      { id: '17.1', group: 1, en: 'Designate Personnel to Manage Incident Handling', ar: 'تكليف من يدير التعامل مع الحوادث' },
      { id: '17.2', group: 1, en: 'Establish and Maintain Contact Information for Reporting Security Incidents', ar: 'إعداد بيانات الاتصال اللازمة للإبلاغ عن الحوادث وتحديثها' },
      { id: '17.3', group: 1, en: 'Establish and Maintain an Enterprise Process for Reporting Incidents', ar: 'وضع إجراء مؤسسي للإبلاغ عن الحوادث وتحديثه' },
      { id: '17.4', group: 2, en: 'Establish and Maintain an Incident Response Process', ar: 'وضع إجراء للاستجابة للحوادث وتحديثه' },
      { id: '17.5', group: 2, en: 'Assign Key Roles and Responsibilities', ar: 'تحديد الأدوار والمسؤوليات الرئيسية' }
    ],
    tools: [
      { name: 'TheHive', url: 'https://strangebee.com/thehive/', en: 'Incident case management, commercial since version 5', ar: 'إدارة قضايا الحوادث، وهو تجاري منذ إصداره الخامس' },
      { name: 'MISP', url: 'https://www.misp-project.org/', en: 'Sharing of threat intelligence', ar: 'تبادل استخبارات التهديدات' },
      { name: 'Cortex', url: 'https://github.com/TheHive-Project/Cortex', en: 'Analyzes addresses, files and other observables', ar: 'تحليل العناوين والملفات وغيرها من المؤشرات' },
      { name: 'FIR', url: 'https://github.com/certsocietegenerale/FIR', en: 'Incident tracking', ar: 'متابعة الحوادث' }
    ],
    tips: [
      { en: 'Write an incident response plan', ar: 'ضع خطة للاستجابة للحوادث ووثقها' },
      { en: 'Name the roles of the response team', ar: 'حدد أدوار فريق الاستجابة' },
      { en: 'Hold tabletop exercises regularly', ar: 'أجر تمارين محاكاة على الطاولة بانتظام' },
      { en: 'Bring threat intelligence into the response', ar: 'أدخل استخبارات التهديدات في إجراءات الاستجابة' }
    ]
  },
  {
    id: 18, total: 5, from: 2,
    en: { title: 'Penetration Testing', text: 'Test the effectiveness and resiliency of enterprise assets through identifying and exploiting weaknesses in controls (people, processes, and technology), and simulating the objectives and actions of an attacker.' },
    ar: { title: 'اختبار الاختراق', text: 'تختبر المؤسسة صمود أصولها، فتبحث عن مواطن الضعف في ضوابطها من ناس وإجراءات وتقنية وتستغلها، وتحاكي أهداف المهاجم وأفعاله.' },
    safeguards: [
      { id: '18.1', group: 2, en: 'Establish and Maintain a Penetration Testing Program', ar: 'وضع برنامج لاختبار الاختراق والمحافظة عليه' },
      { id: '18.2', group: 2, en: 'Perform Periodic External Penetration Tests', ar: 'إجراء اختبارات اختراق خارجية دورية' },
      { id: '18.3', group: 2, en: 'Remediate Penetration Test Findings', ar: 'معالجة نتائج اختبار الاختراق' },
      { id: '18.4', group: 3, en: 'Validate Security Measures', ar: 'التحقق من التدابير الأمنية' },
      { id: '18.5', group: 3, en: 'Perform Periodic Internal Penetration Tests', ar: 'إجراء اختبارات اختراق داخلية دورية' }
    ],
    tools: [
      { name: 'Metasploit', url: 'https://www.metasploit.com/', en: 'Exploitation framework', ar: 'إطار لاختبار استغلال الثغرات' },
      { name: 'Kali Linux', url: 'https://www.kali.org/', en: 'Distribution for penetration testing', ar: 'توزيعة لينكس لاختبار الاختراق' },
      { name: 'Burp Suite Community', url: 'https://portswigger.net/burp/communitydownload', en: 'Web testing, free to use but not open source', ar: 'اختبار تطبيقات الويب، مجاني وشيفرته غير متاحة' },
      { name: 'OpenVAS', url: 'https://www.openvas.org/', en: 'Vulnerability assessment', ar: 'تقييم الثغرات' }
    ],
    tips: [
      { en: 'Schedule penetration tests', ar: 'جدول اختبارات اختراق منتظمة' },
      { en: 'Test what is exposed to the internet and what lies inside', ar: 'اختبر ما يظهر من الخارج وما في الداخل' },
      { en: 'Fix the findings in order of risk', ar: 'عالج النتائج حسب خطورتها' },
      { en: 'Verify that the security controls work', ar: 'تحقق من فعالية الضوابط الأمنية' }
    ]
  }
];

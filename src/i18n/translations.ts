import type { LanguageCode } from '../utils/i18n';
import type { SiteTranslations } from './types';

export const TRANSLATIONS: Record<LanguageCode, SiteTranslations> = {
  en: {
    meta: {
      title: 'TimeFence — Monitor. Schedule. Control.',
      description:
        'Take control of your screen time. Monitor applications and websites, establish usage limits, and create schedules — all from one native Windows application.',
    },
    nav: {
      primaryLabel: 'Primary navigation',
      mobileLabel: 'Mobile navigation',
      features: 'Features',
      privacy: 'Privacy',
      download: 'Download',
      github: 'GitHub',
      downloadCta: 'Download for Windows',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Change language',
    },
    hero: {
      badge: 'Windows 10 & 11 (x64) · .NET 8 / WinUI 3 · MIT',
      line1: 'Monitor.',
      line2: 'Schedule.',
      line3: 'Control.',
      subtitle:
        'Monitor applications and websites, set usage limits, and schedule access — all from one native Windows application.',
      primaryCta: 'Download for Windows',
      secondaryCta: 'View on GitHub',
    },
    features: {
      pillars: [
        { title: 'App limits', detail: 'Per-process .exe daily timers' },
        { title: 'Website rules', detail: 'Domain tracking, no extension' },
        { title: 'App groups', detail: 'Shared timers across programs' },
        { title: 'Idle & alerts', detail: 'AFK pause and lock warnings' },
      ],
      statsTitle: 'Usage Statistics',
      statsDescription:
        'Daily, weekly, and monthly screen time by hour, category, program, and website.',
      statCategories: ['Work & Dev', 'Browsers', 'Social', 'Media', 'Games'],
      schedulerTitle: 'Weekly Scheduler',
      schedulerDescription:
        'Recurring weekly rules and one-off restrictions with full blocking or daily time limits.',
      protectionTitle: 'Protection & Backups',
      protectionItems: [
        { title: 'Watchdog', detail: 'Restarts monitoring if stopped' },
        { title: 'Password lock', detail: 'Protects settings and rules' },
        { title: 'Blocking delay', detail: 'Grace countdown before closing' },
        { title: 'Export & import', detail: 'Portable config and history backups' },
      ],
    },
    privacy: {
      title: 'Local only',
      subtitle: 'Usage history and configuration stay on your Windows PC.',
      items: [
        'No user accounts',
        'No cloud sync',
        'No telemetry',
        'Data stays on device',
        'No subscription',
      ],
    },
    download: {
      titlePrefix: 'Download v',
      requirements:
        'Windows 10 (1809 / 17763+) & Windows 11, x64 · Self-contained (.NET 8 included)',
      allReleases: 'All releases',
      installer: {
        name: 'Windows Installer',
        formatLabel: 'Setup .exe',
        summary: 'Standard setup with Start Menu shortcuts.',
        cta: 'Download Installer',
      },
      portable: {
        name: 'Portable Version',
        formatLabel: 'Portable .zip',
        summary: 'Extract and run from any folder.',
        cta: 'Download Portable',
      },
    },
    footer: {
      mitLicense: 'MIT License',
      navLabel: 'Footer links',
      github: 'GitHub',
      releases: 'Releases',
      bugReports: 'Bug Reports',
      licenseLink: 'MIT License',
    },
    gallery: {
      expand: 'Expand',
      inspectAriaTemplate: 'Inspect {title} screenshot in full view',
      prevAria: 'Previous screenshot',
      nextAria: 'Next screenshot',
      closeAria: 'Close screenshot viewer',
      screenshots: {
        dashboard: {
          title: 'Dashboard',
          sectionLabel: 'Dashboard',
          alt: 'TimeFence Dashboard showing application limit controls, application groups, and active rules.',
          caption: 'Application limits, groups, and active rules.',
        },
        statistics: {
          title: 'Statistics',
          sectionLabel: 'Statistics',
          alt: 'TimeFence Statistics view displaying hourly stacked bar chart, category share, and per-app and website usage.',
          caption: 'Hourly breakdown, category share, and program/website totals.',
        },
        scheduler: {
          title: 'Scheduler',
          sectionLabel: 'Scheduler',
          alt: 'TimeFence Scheduler displaying a Monday through Sunday weekly calendar with color-coded blocking and time-limited rules.',
          caption: 'Weekly recurring and one-off schedule rules.',
        },
        settings: {
          title: 'Settings',
          sectionLabel: 'Settings',
          alt: 'TimeFence Settings screen with watchdog protection, password protection, AFK detection, blocking delay, and backup export.',
          caption: 'Watchdog, password lock, AFK detection, blocking delay, and backups.',
        },
      },
    },
  },

  ch: {
    meta: {
      title: 'TimeFence — 监控 · 规划 · 掌控',
      description:
        '掌控你的屏幕使用时间。监控应用与网站时长、设置每日限额并规划可用时段——一切尽在原生 Windows 应用。',
    },
    nav: {
      primaryLabel: '主导航',
      mobileLabel: '移动端导航',
      features: '功能特性',
      privacy: '隐私保护',
      download: '下载',
      github: 'GitHub',
      downloadCta: '下载 Windows 版',
      openMenu: '打开导航菜单',
      closeMenu: '关闭导航菜单',
      languageLabel: '切换语言',
    },
    hero: {
      badge: 'Windows 10 & 11 (x64) · .NET 8 / WinUI 3 · MIT 开源',
      line1: '监控。',
      line2: '规划。',
      line3: '掌控。',
      subtitle:
        '集中监控应用与网站使用情况，设定每日限额并灵活规划时段——一切尽在原生 Windows 应用。',
      primaryCta: '下载 Windows 版',
      secondaryCta: '在 GitHub 查看',
    },
    features: {
      pillars: [
        { title: '应用限额', detail: '按 .exe 进程设置每日计时' },
        { title: '网站规则', detail: '域名级时长追踪，无需扩展' },
        { title: '应用分组', detail: '多个程序共享同一限额' },
        { title: '空闲检测与提醒', detail: '离开自动暂停，锁定前提醒' },
      ],
      statsTitle: '使用统计',
      statsDescription:
        '按小时、分类、程序与网站查看每日、每周及每月的屏幕使用时长。',
      statCategories: ['办公开发', '浏览器', '社交', '影音媒体', '游戏'],
      schedulerTitle: '每周日程',
      schedulerDescription:
        '支持每周循环规则与单次时段限制，可选择完全禁用或每日限额。',
      protectionTitle: '防护与备份',
      protectionItems: [
        { title: '守护进程', detail: '监控意外中止时自动重启' },
        { title: '密码锁定', detail: '保护设置与规则不被修改' },
        { title: '拦截缓冲', detail: '关闭程序前显示倒计时提醒' },
        { title: '导入与导出', detail: '便携备份配置文件与历史记录' },
      ],
    },
    privacy: {
      title: '纯本地运行',
      subtitle: '使用记录与所有配置均保留在你的 Windows 电脑本地。',
      items: [
        '无需注册账号',
        '无云端同步',
        '无任何遥测',
        '数据完全本地保存',
        '无订阅付费',
      ],
    },
    download: {
      titlePrefix: '下载 v',
      requirements:
        'Windows 10 (1809 / 17763+) 与 Windows 11，x64 · 独立运行（已内置 .NET 8）',
      allReleases: '全部版本',
      installer: {
        name: 'Windows 安装版',
        formatLabel: 'Setup .exe',
        summary: '标准安装程序，自动创建开始菜单快捷方式。',
        cta: '下载安装版',
      },
      portable: {
        name: '绿色便携版',
        formatLabel: 'Portable .zip',
        summary: '解压即可在任意文件夹中直接运行。',
        cta: '下载便携版',
      },
    },
    footer: {
      mitLicense: 'MIT 许可证',
      navLabel: '页脚链接',
      github: 'GitHub',
      releases: '发布版本',
      bugReports: '问题反馈',
      licenseLink: 'MIT 许可证',
    },
    gallery: {
      expand: '放大查看',
      inspectAriaTemplate: '全屏查看 {title} 截图',
      prevAria: '上一张截图',
      nextAria: '下一张截图',
      closeAria: '关闭截图查看器',
      screenshots: {
        dashboard: {
          title: '控制面板',
          sectionLabel: '控制面板',
          alt: 'TimeFence 控制面板界面，展示应用限额控制、应用分组与当前生效规则。',
          caption: '应用限额、分组管理与当前生效规则。',
        },
        statistics: {
          title: '使用统计',
          sectionLabel: '使用统计',
          alt: 'TimeFence 使用统计界面，展示按小时堆叠柱状图、分类占比以及各应用和网站使用时长。',
          caption: '分时段统计、分类占比与程序/网站总时长。',
        },
        scheduler: {
          title: '日程规划',
          sectionLabel: '日程规划',
          alt: 'TimeFence 日程规划界面，展示周一至周日周历及分色标记的禁用与限时规则。',
          caption: '每周循环规则与单次时段限制。',
        },
        settings: {
          title: '系统设置',
          sectionLabel: '系统设置',
          alt: 'TimeFence 设置界面，包含守护进程、密码保护、离开检测、拦截延迟与备份导出功能。',
          caption: '守护进程、密码锁、离开检测、拦截缓冲与数据备份。',
        },
      },
    },
  },

  es: {
    meta: {
      title: 'TimeFence — Supervisa. Programa. Controla.',
      description:
        'Toma el control de tu tiempo frente a la pantalla. Supervisa aplicaciones y sitios web, fija límites de uso y programa horarios desde una app nativa para Windows.',
    },
    nav: {
      primaryLabel: 'Navegación principal',
      mobileLabel: 'Navegación móvil',
      features: 'Funciones',
      privacy: 'Privacidad',
      download: 'Descargar',
      github: 'GitHub',
      downloadCta: 'Descargar para Windows',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      languageLabel: 'Cambiar idioma',
    },
    hero: {
      badge: 'Windows 10 & 11 (x64) · .NET 8 / WinUI 3 · MIT',
      line1: 'Supervisa.',
      line2: 'Programa.',
      line3: 'Controla.',
      subtitle:
        'Controla el uso de aplicaciones y sitios web, establece límites diarios y programa horarios de acceso desde una sola app nativa para Windows.',
      primaryCta: 'Descargar para Windows',
      secondaryCta: 'Ver en GitHub',
    },
    features: {
      pillars: [
        { title: 'Límites por app', detail: 'Temporizadores diarios por proceso .exe' },
        { title: 'Reglas web', detail: 'Control por dominio, sin extensiones' },
        { title: 'Grupos de apps', detail: 'Tiempo compartido entre programas' },
        { title: 'Inactividad y avisos', detail: 'Pausa por ausencia y alertas previas' },
      ],
      statsTitle: 'Estadísticas de uso',
      statsDescription:
        'Tiempo de pantalla diario, semanal y mensual por hora, categoría, programa y sitio web.',
      statCategories: ['Trabajo y Dev', 'Navegadores', 'Social', 'Multimedia', 'Juegos'],
      schedulerTitle: 'Planificador semanal',
      schedulerDescription:
        'Reglas semanales recurrentes y restricciones puntuales con bloqueo total o límite diario.',
      protectionTitle: 'Protección y copias',
      protectionItems: [
        { title: 'Supervisor', detail: 'Reinicia el control si se detiene' },
        { title: 'Bloqueo con clave', detail: 'Protege ajustes y reglas' },
        { title: 'Demora de cierre', detail: 'Cuenta regresiva antes de bloquear' },
        { title: 'Exportar e importar', detail: 'Copias portables de ajustes e historial' },
      ],
    },
    privacy: {
      title: 'Solo en local',
      subtitle: 'Tu historial de uso y configuración permanecen en tu PC Windows.',
      items: [
        'Sin cuentas',
        'Sin nube',
        'Sin telemetría',
        'Datos en tu equipo',
        'Sin suscripciones',
      ],
    },
    download: {
      titlePrefix: 'Descargar v',
      requirements:
        'Windows 10 (1809 / 17763+) y Windows 11, x64 · Autónomo (.NET 8 incluido)',
      allReleases: 'Todas las versiones',
      installer: {
        name: 'Instalador de Windows',
        formatLabel: 'Setup .exe',
        summary: 'Instalación estándar con accesos directos en el menú Inicio.',
        cta: 'Descargar instalador',
      },
      portable: {
        name: 'Versión portátil',
        formatLabel: 'Portable .zip',
        summary: 'Descomprime y ejecuta desde cualquier carpeta.',
        cta: 'Descargar portátil',
      },
    },
    footer: {
      mitLicense: 'Licencia MIT',
      navLabel: 'Enlaces del pie de página',
      github: 'GitHub',
      releases: 'Versiones',
      bugReports: 'Reportar errores',
      licenseLink: 'Licencia MIT',
    },
    gallery: {
      expand: 'Ampliar',
      inspectAriaTemplate: 'Ver captura de {title} en tamaño completo',
      prevAria: 'Captura anterior',
      nextAria: 'Siguiente captura',
      closeAria: 'Cerrar visor de capturas',
      screenshots: {
        dashboard: {
          title: 'Panel principal',
          sectionLabel: 'Panel principal',
          alt: 'Panel principal de TimeFence con controles de límites, grupos de aplicaciones y reglas activas.',
          caption: 'Límites de aplicaciones, grupos y reglas activas.',
        },
        statistics: {
          title: 'Estadísticas',
          sectionLabel: 'Estadísticas',
          alt: 'Vista de estadísticas de TimeFence con gráfico por horas, reparto por categorías y totales por app y web.',
          caption: 'Desglose por hora, categorías y totales por programa y web.',
        },
        scheduler: {
          title: 'Planificador',
          sectionLabel: 'Planificador',
          alt: 'Planificador de TimeFence con calendario semanal de lunes a domingo y reglas por colores.',
          caption: 'Horarios semanales recurrentes y reglas puntuales.',
        },
        settings: {
          title: 'Ajustes',
          sectionLabel: 'Ajustes',
          alt: 'Pantalla de ajustes de TimeFence con supervisor, bloqueo por contraseña, detección de inactividad y copias.',
          caption: 'Supervisor, contraseña, detección AFK, demora de cierre y copias.',
        },
      },
    },
  },

  fr: {
    meta: {
      title: 'TimeFence — Surveillez. Planifiez. Maîtrisez.',
      description:
        'Reprenez le contrôle de votre temps d’écran. Suivez vos applications et sites web, fixez des limites et planifiez des créneaux dans une app Windows native.',
    },
    nav: {
      primaryLabel: 'Navigation principale',
      mobileLabel: 'Navigation mobile',
      features: 'Fonctions',
      privacy: 'Confidentialité',
      download: 'Télécharger',
      github: 'GitHub',
      downloadCta: 'Télécharger pour Windows',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      languageLabel: 'Changer de langue',
    },
    hero: {
      badge: 'Windows 10 & 11 (x64) · .NET 8 / WinUI 3 · MIT',
      line1: 'Surveillez.',
      line2: 'Planifiez.',
      line3: 'Maîtrisez.',
      subtitle:
        'Suivez vos applications et sites web, fixez des limites d’utilisation et planifiez vos créneaux — le tout dans une application Windows native.',
      primaryCta: 'Télécharger pour Windows',
      secondaryCta: 'Voir sur GitHub',
    },
    features: {
      pillars: [
        { title: 'Limites d’apps', detail: 'Compteurs quotidiens par processus .exe' },
        { title: 'Règles web', detail: 'Suivi par domaine, sans extension' },
        { title: 'Groupes d’apps', detail: 'Temps partagé entre plusieurs logiciels' },
        { title: 'Inactivité & alertes', detail: 'Pause AFK et avertissements avant blocage' },
      ],
      statsTitle: 'Statistiques d’utilisation',
      statsDescription:
        'Temps d’écran quotidien, hebdomadaire et mensuel par heure, catégorie, logiciel et site web.',
      statCategories: ['Travail & Dev', 'Navigateurs', 'Réseaux', 'Médias', 'Jeux'],
      schedulerTitle: 'Planificateur hebdomadaire',
      schedulerDescription:
        'Règles hebdomadaires récurrentes et restrictions ponctuelles avec blocage complet ou limite journalière.',
      protectionTitle: 'Protection & sauvegardes',
      protectionItems: [
        { title: 'Service de veille', detail: 'Relance le suivi s’il est interrompu' },
        { title: 'Mot de passe', detail: 'Protège les paramètres et les règles' },
        { title: 'Délai de blocage', detail: 'Compte à rebours avant fermeture' },
        { title: 'Export & import', detail: 'Sauvegarde portable des réglages et données' },
      ],
    },
    privacy: {
      title: '100 % local',
      subtitle: 'L’historique d’utilisation et vos réglages restent sur votre PC Windows.',
      items: [
        'Aucun compte requis',
        'Aucune synchro cloud',
        'Aucune télémétrie',
        'Données sur l’appareil',
        'Sans abonnement',
      ],
    },
    download: {
      titlePrefix: 'Télécharger v',
      requirements:
        'Windows 10 (1809 / 17763+) & Windows 11, x64 · Autonome (.NET 8 inclus)',
      allReleases: 'Toutes les versions',
      installer: {
        name: 'Installateur Windows',
        formatLabel: 'Setup .exe',
        summary: 'Installation standard avec raccourcis dans le menu Démarrer.',
        cta: 'Télécharger l’installateur',
      },
      portable: {
        name: 'Version portable',
        formatLabel: 'Portable .zip',
        summary: 'Extrayez et lancez depuis n’importe quel dossier.',
        cta: 'Télécharger la portable',
      },
    },
    footer: {
      mitLicense: 'Licence MIT',
      navLabel: 'Liens de pied de page',
      github: 'GitHub',
      releases: 'Versions',
      bugReports: 'Signaler un bug',
      licenseLink: 'Licence MIT',
    },
    gallery: {
      expand: 'Agrandir',
      inspectAriaTemplate: 'Afficher la capture {title} en plein écran',
      prevAria: 'Capture précédente',
      nextAria: 'Capture suivante',
      closeAria: 'Fermer l’aperçu',
      screenshots: {
        dashboard: {
          title: 'Tableau de bord',
          sectionLabel: 'Tableau de bord',
          alt: 'Tableau de bord TimeFence affichant les limites d’applications, groupes et règles actives.',
          caption: 'Limites d’applications, groupes et règles actives.',
        },
        statistics: {
          title: 'Statistiques',
          sectionLabel: 'Statistiques',
          alt: 'Vue Statistiques de TimeFence avec graphique horaire empilé, répartition par catégorie et détails par app et site.',
          caption: 'Détail horaire, répartition par catégorie et totaux par logiciel/site.',
        },
        scheduler: {
          title: 'Planificateur',
          sectionLabel: 'Planificateur',
          alt: 'Planificateur TimeFence montrant un calendrier hebdomadaire du lundi au dimanche avec règles codées par couleur.',
          caption: 'Règles hebdomadaires récurrentes et créneaux ponctuels.',
        },
        settings: {
          title: 'Paramètres',
          sectionLabel: 'Paramètres',
          alt: 'Écran Paramètres de TimeFence avec veille automatique, mot de passe, détection AFK, délai de blocage et sauvegarde.',
          caption: 'Veille, mot de passe, détection AFK, délai de blocage et sauvegardes.',
        },
      },
    },
  },

  ge: {
    meta: {
      title: 'TimeFence — Überwachen. Planen. Steuern.',
      description:
        'Volle Kontrolle über Ihre Bildschirmzeit. Überwachen Sie Programme und Websites, setzen Sie Zeitlimits und erstellen Sie Zeitpläne – alles in einer nativen Windows-App.',
    },
    nav: {
      primaryLabel: 'Hauptnavigation',
      mobileLabel: 'Mobile Navigation',
      features: 'Funktionen',
      privacy: 'Datenschutz',
      download: 'Download',
      github: 'GitHub',
      downloadCta: 'Für Windows laden',
      openMenu: 'Navigationsmenü öffnen',
      closeMenu: 'Navigationsmenü schließen',
      languageLabel: 'Sprache wechseln',
    },
    hero: {
      badge: 'Windows 10 & 11 (x64) · .NET 8 / WinUI 3 · MIT',
      line1: 'Überwachen.',
      line2: 'Planen.',
      line3: 'Steuern.',
      subtitle:
        'Behalten Sie Programme und Websites im Blick, legen Sie Nutzungslimits fest und planen Sie Sperrzeiten — alles in einer nativen Windows-App.',
      primaryCta: 'Für Windows laden',
      secondaryCta: 'Auf GitHub ansehen',
    },
    features: {
      pillars: [
        { title: 'App-Limits', detail: 'Tageslimits pro .exe-Prozess' },
        { title: 'Website-Regeln', detail: 'Domain-Tracking ohne Erweiterung' },
        { title: 'App-Gruppen', detail: 'Gemeinsame Limits für mehrere Apps' },
        { title: 'Inaktivität & Warnung', detail: 'AFK-Pause und Vorwarnung vor Sperre' },
      ],
      statsTitle: 'Nutzungsstatistik',
      statsDescription:
        'Tägliche, wöchentliche und monatliche Bildschirmzeit nach Uhrzeit, Kategorie, Programm und Website.',
      statCategories: ['Arbeit & Dev', 'Browser', 'Soziales', 'Medien', 'Spiele'],
      schedulerTitle: 'Wochenplaner',
      schedulerDescription:
        'Wiederkehrende Wochenregeln und einmalige Beschränkungen mit Vollsperre oder Tageslimit.',
      protectionTitle: 'Schutz & Backups',
      protectionItems: [
        { title: 'Watchdog', detail: 'Startet Überwachung nach Stopp neu' },
        { title: 'Passwortschutz', detail: 'Sichert Einstellungen und Regeln' },
        { title: 'Sperrverzögerung', detail: 'Countdown-Vorlauf vor dem Schließen' },
        { title: 'Export & Import', detail: 'Portable Sicherung von Konfig & Verlauf' },
      ],
    },
    privacy: {
      title: 'Rein lokal',
      subtitle: 'Nutzungsverlauf und Einstellungen bleiben auf Ihrem Windows-PC.',
      items: [
        'Kein Benutzerkonto',
        'Keine Cloud-Sync',
        'Keine Telemetrie',
        'Daten bleiben lokal',
        'Kein Abo',
      ],
    },
    download: {
      titlePrefix: 'Download v',
      requirements:
        'Windows 10 (1809 / 17763+) & Windows 11, x64 · Eigenständig (.NET 8 enthalten)',
      allReleases: 'Alle Versionen',
      installer: {
        name: 'Windows-Installer',
        formatLabel: 'Setup .exe',
        summary: 'Standard-Setup mit Startmenü-Verknüpfungen.',
        cta: 'Installer laden',
      },
      portable: {
        name: 'Portable Version',
        formatLabel: 'Portable .zip',
        summary: 'Entpacken und aus jedem Ordner direkt starten.',
        cta: 'Portable laden',
      },
    },
    footer: {
      mitLicense: 'MIT-Lizenz',
      navLabel: 'Fußzeilenlinks',
      github: 'GitHub',
      releases: 'Releases',
      bugReports: 'Fehler melden',
      licenseLink: 'MIT-Lizenz',
    },
    gallery: {
      expand: 'Vergrößern',
      inspectAriaTemplate: 'Screenshot „{title}“ in voller Größe ansehen',
      prevAria: 'Vorheriger Screenshot',
      nextAria: 'Nächster Screenshot',
      closeAria: 'Screenshot-Ansicht schließen',
      screenshots: {
        dashboard: {
          title: 'Dashboard',
          sectionLabel: 'Dashboard',
          alt: 'TimeFence-Dashboard mit App-Limits, Anwendungsgruppen und aktiven Regeln.',
          caption: 'Anwendungslimits, Gruppen und aktive Regeln.',
        },
        statistics: {
          title: 'Statistik',
          sectionLabel: 'Statistik',
          alt: 'TimeFence-Statistikansicht mit gestapeltem Stundendiagramm, Kategorieanteilen sowie App- und Websitenutzung.',
          caption: 'Stundenübersicht, Kategorieanteile und Programm-/Website-Summen.',
        },
        scheduler: {
          title: 'Zeitplaner',
          sectionLabel: 'Zeitplaner',
          alt: 'TimeFence-Zeitplaner mit Wochenkalender von Montag bis Sonntag und farblich markierten Sperr- und Zeitregeln.',
          caption: 'Wöchentlich wiederkehrende und einmalige Zeitregeln.',
        },
        settings: {
          title: 'Einstellungen',
          sectionLabel: 'Einstellungen',
          alt: 'TimeFence-Einstellungsseite mit Watchdog-Schutz, Passwortsperre, AFK-Erkennung, Sperrverzögerung und Backup-Export.',
          caption: 'Watchdog, Passwortschutz, AFK-Erkennung, Sperrverzögerung und Backups.',
        },
      },
    },
  },

  jp: {
    meta: {
      title: 'TimeFence — 監視・スケジュール・管理',
      description:
        'PCのスクリーンタイムを自分の手に。アプリやWebサイトの使用時間を記録し、利用上限やスケジュールを設定できるネイティブWindowsアプリ。',
    },
    nav: {
      primaryLabel: 'メインナビゲーション',
      mobileLabel: 'モバイルナビゲーション',
      features: '機能',
      privacy: 'プライバシー',
      download: 'ダウンロード',
      github: 'GitHub',
      downloadCta: 'Windows版を入手',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
      languageLabel: '言語を切り替え',
    },
    hero: {
      badge: 'Windows 10 & 11 (x64) · .NET 8 / WinUI 3 · MIT',
      line1: '監視。',
      line2: '計画。',
      line3: '管理。',
      subtitle:
        'アプリとWebサイトの利用状況を把握し、使用時間の上限やスケジュールを設定。すべてをネイティブWindowsアプリひとつで。',
      primaryCta: 'Windows版をダウンロード',
      secondaryCta: 'GitHubで見る',
    },
    features: {
      pillars: [
        { title: 'アプリ制限', detail: '.exeプロセス単位の1日タイマー' },
        { title: 'サイトルール', detail: '拡張機能なしでドメイン計測' },
        { title: 'アプリグループ', detail: '複数アプリで上限時間を共有' },
        { title: '離席検知・通知', detail: 'AFK自動停止とロック前警告' },
      ],
      statsTitle: '利用統計',
      statsDescription:
        '日別・週別・月別の使用時間を時間帯・カテゴリ・アプリ・Webサイトごとに可視化。',
      statCategories: ['仕事・開発', 'ブラウザ', 'SNS', 'メディア', 'ゲーム'],
      schedulerTitle: '週間スケジューラ',
      schedulerDescription:
        '毎週繰り返すルールや単発の制限を、完全ブロックまたは時間上限付きで設定できます。',
      protectionTitle: '保護とバックアップ',
      protectionItems: [
        { title: 'ウォッチドッグ', detail: '監視が停止した際に自動で再起動' },
        { title: 'パスワード保護', detail: '設定やルールの変更をロック' },
        { title: '終了猶予タイマー', detail: 'アプリ終了前のカウントダウン通知' },
        { title: 'エクスポート＆復元', detail: '設定と履歴をポータブルに保存' },
      ],
    },
    privacy: {
      title: '完全ローカル動作',
      subtitle: '利用履歴や設定データはすべてお使いのWindows PC内に保存されます。',
      items: [
        'アカウント登録不要',
        'クラウド同期なし',
        'テレメトリ収集なし',
        '端末内にデータを保持',
        'サブスク課金なし',
      ],
    },
    download: {
      titlePrefix: 'ダウンロード v',
      requirements:
        'Windows 10 (1809 / 17763+) & Windows 11, x64 · 自己完結型 (.NET 8 同梱)',
      allReleases: 'すべてのリリース',
      installer: {
        name: 'Windows インストーラー',
        formatLabel: 'Setup .exe',
        summary: 'スタートメニューへの登録を含む標準セットアップ。',
        cta: 'インストーラーを入手',
      },
      portable: {
        name: 'ポータブル版',
        formatLabel: 'Portable .zip',
        summary: '解凍するだけで任意のフォルダからそのまま実行可能。',
        cta: 'ポータブル版を入手',
      },
    },
    footer: {
      mitLicense: 'MIT ライセンス',
      navLabel: 'フッターリンク',
      github: 'GitHub',
      releases: 'リリース一覧',
      bugReports: 'バグ報告',
      licenseLink: 'MIT ライセンス',
    },
    gallery: {
      expand: '拡大表示',
      inspectAriaTemplate: '{title} のスクリーンショットを拡大表示',
      prevAria: '前のスクリーンショット',
      nextAria: '次のスクリーンショット',
      closeAria: '拡大表示を閉じる',
      screenshots: {
        dashboard: {
          title: 'ダッシュボード',
          sectionLabel: 'ダッシュボード',
          alt: 'アプリ制限コントロール、アプリグループ、有効なルールを表示するTimeFenceダッシュボード。',
          caption: 'アプリごとの時間制限、グループ設定、適用中のルール。',
        },
        statistics: {
          title: '統計',
          sectionLabel: '統計',
          alt: '時間帯別積み上げ棒グラフ、カテゴリ比率、アプリ・サイト別利用時間を表示するTimeFence統計画面。',
          caption: '時間帯別グラフ、カテゴリ割合、アプリ・サイト別の合計時間。',
        },
        scheduler: {
          title: 'スケジューラ',
          sectionLabel: 'スケジューラ',
          alt: '月曜から日曜の週間カレンダーに色分けされたブロック・制限ルールを表示するTimeFenceスケジューラ。',
          caption: '毎週の繰り返しルールと単発の制限スケジュール。',
        },
        settings: {
          title: '設定',
          sectionLabel: '設定',
          alt: 'ウォッチドッグ保護、パスワードロック、AFK検知、終了猶予、バックアップ機能を備えたTimeFence設定画面。',
          caption: 'ウォッチドッグ、パスワード保護、AFK検知、終了猶予、バックアップ。',
        },
      },
    },
  },

  pt: {
    meta: {
      title: 'TimeFence — Monitore. Agende. Controle.',
      description:
        'Assuma o controle do seu tempo de tela. Monitore aplicativos e sites, defina limites de uso e crie horários — tudo em um aplicativo nativo para Windows.',
    },
    nav: {
      primaryLabel: 'Navegação principal',
      mobileLabel: 'Navegação móvel',
      features: 'Recursos',
      privacy: 'Privacidade',
      download: 'Baixar',
      github: 'GitHub',
      downloadCta: 'Baixar para Windows',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
      languageLabel: 'Alterar idioma',
    },
    hero: {
      badge: 'Windows 10 & 11 (x64) · .NET 8 / WinUI 3 · MIT',
      line1: 'Monitore.',
      line2: 'Agende.',
      line3: 'Controle.',
      subtitle:
        'Acompanhe aplicativos e sites, defina limites de uso e agende horários de acesso — tudo em um aplicativo nativo para Windows.',
      primaryCta: 'Baixar para Windows',
      secondaryCta: 'Ver no GitHub',
    },
    features: {
      pillars: [
        { title: 'Limites de apps', detail: 'Temporizadores diários por processo .exe' },
        { title: 'Regras de sites', detail: 'Rastreamento por domínio, sem extensão' },
        { title: 'Grupos de apps', detail: 'Limites compartilhados entre programas' },
        { title: 'Ociosidade e alertas', detail: 'Pausa por ausência e avisos antes do bloqueio' },
      ],
      statsTitle: 'Estatísticas de uso',
      statsDescription:
        'Tempo de tela diário, semanal e mensal por hora, categoria, programa e site.',
      statCategories: ['Trabalho e Dev', 'Navegadores', 'Social', 'Mídia', 'Jogos'],
      schedulerTitle: 'Agendador semanal',
      schedulerDescription:
        'Regras semanais recorrentes e restrições pontuais com bloqueio total ou limite diário.',
      protectionTitle: 'Proteção e backups',
      protectionItems: [
        { title: 'Monitor guardião', detail: 'Reinicia o monitoramento se for encerrado' },
        { title: 'Trava por senha', detail: 'Protege configurações e regras' },
        { title: 'Atraso de bloqueio', detail: 'Contagem regressiva antes de fechar' },
        { title: 'Exportar e importar', detail: 'Backups portáteis de ajustes e histórico' },
      ],
    },
    privacy: {
      title: 'Somente local',
      subtitle: 'O histórico de uso e as configurações ficam salvos no seu PC Windows.',
      items: [
        'Sem contas',
        'Sem nuvem',
        'Sem telemetria',
        'Dados no dispositivo',
        'Sem assinatura',
      ],
    },
    download: {
      titlePrefix: 'Baixar v',
      requirements:
        'Windows 10 (1809 / 17763+) e Windows 11, x64 · Independente (.NET 8 incluído)',
      allReleases: 'Todas as versões',
      installer: {
        name: 'Instalador do Windows',
        formatLabel: 'Setup .exe',
        summary: 'Instalação padrão com atalhos no Menu Iniciar.',
        cta: 'Baixar instalador',
      },
      portable: {
        name: 'Versão portátil',
        formatLabel: 'Portable .zip',
        summary: 'Extraia e execute a partir de qualquer pasta.',
        cta: 'Baixar portátil',
      },
    },
    footer: {
      mitLicense: 'Licença MIT',
      navLabel: 'Links do rodapé',
      github: 'GitHub',
      releases: 'Versões',
      bugReports: 'Relatar bugs',
      licenseLink: 'Licença MIT',
    },
    gallery: {
      expand: 'Ampliar',
      inspectAriaTemplate: 'Ver captura de {title} em tela cheia',
      prevAria: 'Captura anterior',
      nextAria: 'Próxima captura',
      closeAria: 'Fechar visualizador',
      screenshots: {
        dashboard: {
          title: 'Painel',
          sectionLabel: 'Painel',
          alt: 'Painel do TimeFence exibindo limites de aplicativos, grupos de apps e regras ativas.',
          caption: 'Limites de aplicativos, grupos e regras ativas.',
        },
        statistics: {
          title: 'Estatísticas',
          sectionLabel: 'Estatísticas',
          alt: 'Tela de Estatísticas do TimeFence com gráfico por hora, participação por categoria e uso por app e site.',
          caption: 'Detalhamento por hora, categorias e totais por programa/site.',
        },
        scheduler: {
          title: 'Agendador',
          sectionLabel: 'Agendador',
          alt: 'Agendador do TimeFence exibindo calendário semanal de segunda a domingo com regras coloridas de bloqueio e limite.',
          caption: 'Regras semanais recorrentes e agendamentos pontuais.',
        },
        settings: {
          title: 'Configurações',
          sectionLabel: 'Configurações',
          alt: 'Tela de Configurações do TimeFence com guardião, proteção por senha, detecção AFK, atraso de bloqueio e backup.',
          caption: 'Guardião, trava por senha, detecção AFK, atraso e backups.',
        },
      },
    },
  },

  ru: {
    meta: {
      title: 'TimeFence — Отслеживайте. Планируйте. Контролируйте.',
      description:
        'Возьмите экранное время под контроль. Отслеживайте программы и сайты, задавайте лимиты и настраивайте расписание — всё в одном нативном приложении для Windows.',
    },
    nav: {
      primaryLabel: 'Основная навигация',
      mobileLabel: 'Мобильная навигация',
      features: 'Возможности',
      privacy: 'Приватность',
      download: 'Скачать',
      github: 'GitHub',
      downloadCta: 'Скачать для Windows',
      openMenu: 'Открыть меню навигации',
      closeMenu: 'Закрыть меню навигации',
      languageLabel: 'Выбрать язык',
    },
    hero: {
      badge: 'Windows 10 и 11 (x64) · .NET 8 / WinUI 3 · MIT',
      line1: 'Отслеживайте.',
      line2: 'Планируйте.',
      line3: 'Контролируйте.',
      subtitle:
        'Отслеживайте время в программах и на сайтах, задавайте лимиты и настраивайте расписание доступа — в одном нативном приложении для Windows.',
      primaryCta: 'Скачать для Windows',
      secondaryCta: 'Открыть на GitHub',
    },
    features: {
      pillars: [
        { title: 'Лимиты программ', detail: 'Дневные таймеры по процессам .exe' },
        { title: 'Правила для сайтов', detail: 'Учёт доменов без расширений браузера' },
        { title: 'Группы приложений', detail: 'Общий лимит сразу на несколько программ' },
        { title: 'Простой и уведомления', detail: 'Пауза при отходе (AFK) и предупреждения' },
      ],
      statsTitle: 'Статистика использования',
      statsDescription:
        'Экранное время за день, неделю и месяц: по часам, категориям, программам и сайтам.',
      statCategories: ['Работа и код', 'Браузеры', 'Соцсети', 'Медиа', 'Игры'],
      schedulerTitle: 'Недельный планировщик',
      schedulerDescription:
        'Повторяющиеся правила по дням недели и разовые ограничения с полной блокировкой или суточным лимитом.',
      protectionTitle: 'Защита и резервные копии',
      protectionItems: [
        { title: 'Сторожевой сервис', detail: 'Перезапускает мониторинг при остановке' },
        { title: 'Защита паролем', detail: 'Блокирует изменение настроек и правил' },
        { title: 'Задержка блокировки', detail: 'Обратный отсчёт перед закрытием окна' },
        { title: 'Экспорт и импорт', detail: 'Переносимые бэкапы настроек и истории' },
      ],
    },
    privacy: {
      title: 'Только локально',
      subtitle: 'История активности и настройки хранятся исключительно на вашем ПК с Windows.',
      items: [
        'Без учётных записей',
        'Без облачной синхронизации',
        'Без телеметрии',
        'Данные только на устройстве',
        'Без подписки',
      ],
    },
    download: {
      titlePrefix: 'Скачать v',
      requirements:
        'Windows 10 (1809 / 17763+) и Windows 11, x64 · Автономная сборка (.NET 8 включён)',
      allReleases: 'Все релизы',
      installer: {
        name: 'Установщик Windows',
        formatLabel: 'Setup .exe',
        summary: 'Стандартная установка с ярлыками в меню «Пуск».',
        cta: 'Скачать установщик',
      },
      portable: {
        name: 'Портативная версия',
        formatLabel: 'Portable .zip',
        summary: 'Распакуйте и запускайте из любой папки.',
        cta: 'Скачать портативную',
      },
    },
    footer: {
      mitLicense: 'Лицензия MIT',
      navLabel: 'Ссылки в подвале',
      github: 'GitHub',
      releases: 'Релизы',
      bugReports: 'Сообщить об ошибке',
      licenseLink: 'Лицензия MIT',
    },
    gallery: {
      expand: 'Увеличить',
      inspectAriaTemplate: 'Открыть скриншот «{title}» в полном размере',
      prevAria: 'Предыдущий скриншот',
      nextAria: 'Следующий скриншот',
      closeAria: 'Закрыть просмотр скриншота',
      screenshots: {
        dashboard: {
          title: 'Главная панель',
          sectionLabel: 'Главная панель',
          alt: 'Главная панель TimeFence с настройкой лимитов программ, группами приложений и активными правилами.',
          caption: 'Лимиты программ, группы приложений и активные правила.',
        },
        statistics: {
          title: 'Статистика',
          sectionLabel: 'Статистика',
          alt: 'Экран статистики TimeFence с почасовым графиком, долями категорий и таблицей программ и сайтов.',
          caption: 'Почасовая разбивка, доли категорий и итоги по программам и сайтам.',
        },
        scheduler: {
          title: 'Планировщик',
          sectionLabel: 'Планировщик',
          alt: 'Планировщик TimeFence с календарём с понедельника по воскресенье и цветными правилами блокировки и лимитов.',
          caption: 'Еженедельные повторяющиеся правила и разовые ограничения.',
        },
        settings: {
          title: 'Настройки',
          sectionLabel: 'Настройки',
          alt: 'Экран настроек TimeFence со сторожевым сервисом, защитой паролем, отслеживанием AFK, задержкой блокировки и экспортом.',
          caption: 'Сторожевой сервис, пароль, AFK-пауза, задержка и бэкапы.',
        },
      },
    },
  },
};

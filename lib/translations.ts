export type Language = 'en' | 'ru';

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      compiler: 'Compiler',
      docs: 'Documentation',
      github: 'GitHub',
    },
    // Landing page
    landing: {
      title: 'NDK/JAVA Compiler',
      subtitle: 'Fast, Reliable Online Code Compilation',
      description: 'Compile NDK and Java code instantly without installing anything. Support for both legacy and modern versions.',
      cta: 'Start Compiling',
      stats: {
        compiles: 'Compiles/Day',
        compilesValue: '10K+',
        speed: 'Average Speed',
        speedValue: '<2s',
        uptime: 'Uptime',
        uptimeValue: '99.9%',
      },
      features: {
        title: 'Powerful Features',
        fast: {
          title: 'Lightning Fast',
          description: 'Compile your code in milliseconds with our optimized infrastructure',
        },
        secure: {
          title: 'Secure & Private',
          description: 'Your code is compiled in isolated containers and never stored',
        },
        versions: {
          title: 'Multiple Versions',
          description: 'Support for legacy and modern NDK and Java versions',
        },
        download: {
          title: 'Easy Download',
          description: 'Get your compiled artifacts instantly with a single click',
        },
        git: {
          title: 'Git Integration',
          description: 'Push code directly to GitHub or pull from repositories',
        },
        api: {
          title: 'API Available',
          description: 'Automate compilation with our comprehensive REST API',
        },
      },
      faq: {
        title: 'Frequently Asked Questions',
        q1: 'How long does compilation take?',
        a1: 'Most compilations complete in under 2 seconds. Complex projects may take 5-10 seconds.',
        q2: 'Is my code stored on your servers?',
        a2: 'No. Your code is compiled in isolated containers and permanently deleted after compilation.',
        q3: 'Can I use this in production?',
        a3: 'Yes! Our infrastructure is designed for production use with 99.9% uptime guarantee.',
        q4: 'Are there API rate limits?',
        a4: 'Free tier: 100 compiles/day. Pro tier: Unlimited with dedicated support.',
      },
    },
    // Compiler page
    compiler: {
      title: 'NDK/JAVA Compiler',
      subtitle: 'Compile your code online',
      back: 'Back to Home',
      settings: 'Compilation Settings',
      uploadFile: 'Upload Source Code',
      dragDrop: 'Drag and drop your files here or click to browse',
      compilerType: 'Compiler Type',
      ndk: 'NDK (C/C++)',
      java: 'Java',
      ndkVersion: 'NDK Version',
      javaVersion: 'Java Version',
      compile: 'Compile',
      compiling: 'Compiling...',
      logs: 'Compilation Logs',
      results: 'Results',
      downloadUrl: 'Download URL',
      size: 'Size',
      time: 'Time',
      download: 'Download',
      copy: 'Copy',
      copied: 'Copied!',
      noResults: 'No results yet. Click "Compile" to start.',
      error: 'Compilation Error',
      success: 'Compilation Successful',
    },
    // Common
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      cancel: 'Cancel',
      submit: 'Submit',
    },
  },
  ru: {
    // Navigation
    nav: {
      home: 'Главная',
      compiler: 'Компилятор',
      docs: 'Документация',
      github: 'GitHub',
    },
    // Landing page
    landing: {
      title: 'NDK/JAVA Компилятор',
      subtitle: 'Быстрая и надежная компиляция кода онлайн',
      description: 'Компилируйте код NDK и Java мгновенно без установки. Поддержка старых и новых версий.',
      cta: 'Начать компиляцию',
      stats: {
        compiles: 'Компиляций/день',
        compilesValue: '10K+',
        speed: 'Среднее время',
        speedValue: '<2с',
        uptime: 'Доступность',
        uptimeValue: '99.9%',
      },
      features: {
        title: 'Мощные возможности',
        fast: {
          title: 'Молниеносная скорость',
          description: 'Компилируйте код за миллисекунды с нашей оптимизированной инфраструктурой',
        },
        secure: {
          title: 'Безопасность и приватность',
          description: 'Ваш код компилируется в изолированных контейнерах и никогда не сохраняется',
        },
        versions: {
          title: 'Несколько версий',
          description: 'Поддержка старых и новых версий NDK и Java',
        },
        download: {
          title: 'Легко скачать',
          description: 'Получите скомпилированные артефакты мгновенно одним кликом',
        },
        git: {
          title: 'Интеграция с Git',
          description: 'Загружайте код прямо на GitHub или получайте из репозиториев',
        },
        api: {
          title: 'API доступен',
          description: 'Автоматизируйте компиляцию с помощью нашего REST API',
        },
      },
      faq: {
        title: 'Часто задаваемые вопросы',
        q1: 'Сколько времени занимает компиляция?',
        a1: 'Большинство компиляций завершается менее чем за 2 секунды. Сложные проекты могут занять 5-10 секунд.',
        q2: 'Сохраняется ли мой код на ваших серверах?',
        a2: 'Нет. Ваш код компилируется в изолированных контейнерах и удаляется после компиляции.',
        q3: 'Могу ли я использовать это в production?',
        a3: 'Да! Наша инфраструктура разработана для использования в production с гарантией 99,9% доступности.',
        q4: 'Есть ли ограничения по API?',
        a4: 'Бесплатный тариф: 100 компиляций/день. Pro: Неограниченно с поддержкой.',
      },
    },
    // Compiler page
    compiler: {
      title: 'NDK/JAVA Компилятор',
      subtitle: 'Компилируйте код онлайн',
      back: 'Вернуться на главную',
      settings: 'Параметры компиляции',
      uploadFile: 'Загрузить исходный код',
      dragDrop: 'Перетащите файлы сюда или нажмите для выбора',
      compilerType: 'Тип компилятора',
      ndk: 'NDK (C/C++)',
      java: 'Java',
      ndkVersion: 'Версия NDK',
      javaVersion: 'Версия Java',
      compile: 'Компилировать',
      compiling: 'Компилирование...',
      logs: 'Логи компиляции',
      results: 'Результаты',
      downloadUrl: 'Ссылка для скачивания',
      size: 'Размер',
      time: 'Время',
      download: 'Скачать',
      copy: 'Копировать',
      copied: 'Скопировано!',
      noResults: 'Нет результатов. Нажмите "Компилировать" чтобы начать.',
      error: 'Ошибка компиляции',
      success: 'Компиляция успешна',
    },
    // Common
    common: {
      loading: 'Загрузка...',
      error: 'Ошибка',
      success: 'Успешно',
      cancel: 'Отмена',
      submit: 'Отправить',
    },
  },
};

export const NDK_VERSIONS = [
  'r19c',
  'r20b',
  'r21e',
  'r22b',
  'r23b',
  'r25b',
  'r26d',
];

export const JAVA_VERSIONS = [
  'Java 7',
  'Java 8',
  'Java 11',
  'Java 17',
  'Java 21',
];

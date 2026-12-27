<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

type PlanCopy = {
  freeName: string
  freePrice: string
  freeBody: string
  freePoints: string[]
  proName: string
  proPrice: string
  proBody: string
  proPoints: string[]
  download: string
  compare: string
}

const copyByLocale: Record<string, PlanCopy> = {
  en: {
    freeName: 'Free',
    freePrice: '$0',
    freeBody: 'A full encrypted vault, including export and encrypted backups.',
    freePoints: [
      'Unlimited logins, cards, wallets, and secrets',
      'Self-hosted server sync, autofill, and passkeys',
      'Import, export, and encrypted .okbak backup',
    ],
    proName: 'OpenKey Pro',
    proPrice: 'Store subscription or lifetime',
    proBody: 'Unlocks Nearby, sharing, attachments, and a custom app icon.',
    proPoints: [
      'Nearby LAN vault sync',
      'Organizations and sharing',
      'Attachments and a custom app icon',
      '14-day trial after the vault is in use',
    ],
    download: 'Download',
    compare: 'Compare Free and Pro',
  },
  ar: {
    freeName: 'مجاني',
    freePrice: '0',
    freeBody: 'خزنة مشفّرة كاملة، بما فيها التصدير والنسخ الاحتياطي المشفّر.',
    freePoints: [
      'تسجيلات وبطاقات ومحافظ وأسرار بلا حد',
      'مزامنة خادم ذاتي وملء تلقائي ومفاتيح مرور',
      'استيراد وتصدير ونسخة .okbak مشفّرة',
    ],
    proName: 'OpenKey Pro',
    proPrice: 'اشتراك المتجر أو مدى الحياة',
    proBody: 'يفتح Nearby والمشاركة والمرفقات وأيقونة التطبيق.',
    proPoints: [
      'مزامنة Nearby على الشبكة المحلية',
      'المنظمات والمشاركة',
      'المرفقات وأيقونة تطبيق مخصصة',
      'تجربة 14 يوماً بعد استخدام الخزنة',
    ],
    download: 'تنزيل',
    compare: 'قارن المجاني وPro',
  },
  zh: {
    freeName: '免费',
    freePrice: '$0',
    freeBody: '完整加密保险库，包括导出和加密备份。',
    freePoints: [
      '登录、卡片、钱包和机密不限数量',
      '自托管同步、自动填充与通行密钥',
      '导入、导出和加密 .okbak 备份',
    ],
    proName: 'OpenKey Pro',
    proPrice: '商店订阅或终身',
    proBody: '解锁 Nearby、共享、附件和自定义应用图标。',
    proPoints: [
      'Nearby 局域网保险库同步',
      '组织与共享',
      '附件和自定义应用图标',
      '保险库开始使用后可试用 14 天',
    ],
    download: '下载',
    compare: '比较免费版与 Pro',
  },
  es: {
    freeName: 'Gratis',
    freePrice: '$0',
    freeBody: 'Un vault cifrado completo, incluida la exportación y las copias cifradas.',
    freePoints: [
      'Inicios, tarjetas, monederos y secretos ilimitados',
      'Sync del servidor propio, autocompletado y passkeys',
      'Importar, exportar y copia .okbak cifrada',
    ],
    proName: 'OpenKey Pro',
    proPrice: 'Suscripción de la tienda o de por vida',
    proBody: 'Desbloquea Nearby, compartición, adjuntos y un icono personalizado.',
    proPoints: [
      'Sync Nearby del vault en LAN',
      'Organizaciones y compartición',
      'Adjuntos e icono personalizado',
      'Prueba de 14 días cuando el vault ya está en uso',
    ],
    download: 'Descargar',
    compare: 'Comparar Gratis y Pro',
  },
  fr: {
    freeName: 'Gratuit',
    freePrice: '$0',
    freeBody: 'Un coffre chiffré complet, y compris l’export et les sauvegardes chiffrées.',
    freePoints: [
      'Identifiants, cartes, portefeuilles et secrets illimités',
      'Sync du serveur auto-hébergé, saisie auto et passkeys',
      'Import, export et sauvegarde .okbak chiffrée',
    ],
    proName: 'OpenKey Pro',
    proPrice: 'Abonnement boutique ou à vie',
    proBody: 'Débloque Nearby, le partage, les pièces jointes et une icône personnalisée.',
    proPoints: [
      'Sync Nearby du coffre en LAN',
      'Organisations et partage',
      'Pièces jointes et icône personnalisée',
      'Essai de 14 jours une fois le coffre utilisé',
    ],
    download: 'Télécharger',
    compare: 'Comparer Gratuit et Pro',
  },
  hi: {
    freeName: 'Free',
    freePrice: '$0',
    freeBody: 'पूर्ण encrypted vault, export और encrypted backups सहित।',
    freePoints: [
      'असीमित logins, cards, wallets और secrets',
      'Self-hosted server sync, autofill और passkeys',
      'Import, export और encrypted .okbak backup',
    ],
    proName: 'OpenKey Pro',
    proPrice: 'Store subscription या lifetime',
    proBody: 'Nearby, sharing, attachments और custom icon खोलता है।',
    proPoints: [
      'Nearby LAN vault sync',
      'Organizations और sharing',
      'Attachments और custom app icon',
      'vault इस्तेमाल के बाद 14-दिन का trial',
    ],
    download: 'Download',
    compare: 'Free और Pro तुलना करें',
  },
  bn: {
    freeName: 'Free',
    freePrice: '$0',
    freeBody: 'সম্পূর্ণ encrypted ভল্ট, export ও encrypted backupসহ।',
    freePoints: [
      'সীমাহীন login, card, wallet ও secret',
      'Self-hosted server sync, autofill ও passkeys',
      'Import, export ও encrypted .okbak backup',
    ],
    proName: 'OpenKey Pro',
    proPrice: 'Store subscription বা lifetime',
    proBody: 'Nearby, sharing, attachments ও custom icon খোলে।',
    proPoints: [
      'Nearby LAN vault sync',
      'Organizations ও sharing',
      'Attachments ও custom app icon',
      'ভল্ট ব্যবহারের পর ১৪ দিনের trial',
    ],
    download: 'Download',
    compare: 'Free ও Pro তুলনা করুন',
  },
  pt: {
    freeName: 'Grátis',
    freePrice: '$0',
    freeBody: 'Um cofre criptografado completo, incluindo exportação e backups criptografados.',
    freePoints: [
      'Logins, cartões, carteiras e segredos ilimitados',
      'Sync do servidor próprio, preenchimento e passkeys',
      'Importar, exportar e backup .okbak criptografado',
    ],
    proName: 'OpenKey Pro',
    proPrice: 'Assinatura da loja ou vitalício',
    proBody: 'Desbloqueia Nearby, compartilhamento, anexos e um ícone personalizado.',
    proPoints: [
      'Sync Nearby do cofre na LAN',
      'Organizações e compartilhamento',
      'Anexos e ícone personalizado',
      'Teste de 14 dias depois que o cofre estiver em uso',
    ],
    download: 'Baixar',
    compare: 'Comparar Grátis e Pro',
  },
  ru: {
    freeName: 'Бесплатно',
    freePrice: '$0',
    freeBody: 'Полный зашифрованный сейф, включая экспорт и зашифрованные копии.',
    freePoints: [
      'Безлимитные логины, карты, кошельки и секреты',
      'Синхронизация своего сервера, автозаполнение и passkeys',
      'Импорт, экспорт и зашифрованная копия .okbak',
    ],
    proName: 'OpenKey Pro',
    proPrice: 'Подписка магазина или навсегда',
    proBody: 'Открывает Nearby, общий доступ, вложения и свою иконку.',
    proPoints: [
      'Синхронизация сейфа Nearby по LAN',
      'Организации и общий доступ',
      'Вложения и своя иконка приложения',
      'Пробный период 14 дней после начала использования',
    ],
    download: 'Скачать',
    compare: 'Сравнить бесплатно и Pro',
  },
  ur: {
    freeName: 'مفت',
    freePrice: '$0',
    freeBody: 'مکمل encrypted vault، بشمول export اور encrypted backups۔',
    freePoints: [
      'لا محدود logins، cards، wallets اور secrets',
      'Self-hosted server sync، autofill اور passkeys',
      'Import، export اور encrypted .okbak backup',
    ],
    proName: 'OpenKey Pro',
    proPrice: 'اسٹور سبسکرپشن یا lifetime',
    proBody: 'Nearby، sharing، attachments اور custom icon کھولتا ہے۔',
    proPoints: [
      'Nearby LAN vault sync',
      'Organizations اور sharing',
      'Attachments اور custom app icon',
      'vault استعمال کے بعد 14 دن کا trial',
    ],
    download: 'ڈاؤن لوڈ',
    compare: 'مفت اور Pro کا موازنہ',
  },
}

const { lang } = useData()
const locale = computed(() => (lang.value || 'en').split('-')[0] || 'en')
const copy = computed(() => copyByLocale[locale.value] ?? copyByLocale.en)
const prefix = computed(() => (locale.value === 'en' ? '' : `/${locale.value}`))
const downloadHref = computed(() => `${prefix.value}/guide/download`)
</script>

<template>
  <div class="ok-plans">
    <article class="ok-plan" :aria-labelledby="'ok-plan-free'">
      <h2 id="ok-plan-free" class="ok-plan__name">{{ copy.freeName }}</h2>
      <p class="ok-plan__price">{{ copy.freePrice }}</p>
      <p class="ok-plan__body">{{ copy.freeBody }}</p>
      <ul class="ok-plan__points">
        <li v-for="point in copy.freePoints" :key="point">{{ point }}</li>
      </ul>
      <a class="ok-plan__cta ok-plan__cta--ghost" :href="downloadHref">{{ copy.download }}</a>
    </article>
    <article class="ok-plan ok-plan--pro" :aria-labelledby="'ok-plan-pro'">
      <h2 id="ok-plan-pro" class="ok-plan__name">{{ copy.proName }}</h2>
      <p class="ok-plan__price">{{ copy.proPrice }}</p>
      <p class="ok-plan__body">{{ copy.proBody }}</p>
      <ul class="ok-plan__points">
        <li v-for="point in copy.proPoints" :key="point">{{ point }}</li>
      </ul>
      <a class="ok-plan__cta" href="#free-vs-openkey-pro">{{ copy.compare }}</a>
    </article>
  </div>
</template>

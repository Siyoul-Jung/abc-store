import Link from 'next/link'
import Image from 'next/image'
import LanguageSwitcher from './LanguageSwitcher'

type Dict = {
  nav: { shop: string; why: string; about: string; qa: string }
  footer: {
    about: string; cs: string; faq: string; privacy: string; terms: string
    refund: string; returns: string; qa: string; company: string; copyright: string
  }
}

type Props = { lang: string; dict: Dict }

// 사업자 정보 — 사업자등록증과 동일하게(엑심베이·토스 심사가 사이트 하단에서 대조). 항상 펼쳐 둔다.
// [한국어 라벨, 영문 라벨, 한국어 값, 해외(ja/en) 값 — 생략 시 한국어 값 그대로]
const bizInfo: [string, string, string, string?][] = [
  ['상호',             'Company',         '주식회사 에이치에프에프에프', 'HFFF Co., Ltd.'],
  ['대표자',           'CEO',             '구승범', 'Koo Seungbum'],
  ['사업자등록번호',   'Business Reg.',   '846-81-02489'],
  ['통신판매업신고',   'E-commerce Reg.', '제 2022-다산-1147 호', '2022-Dasan-1147'],
  ['주소',             'Address',
    '(12265) 경기도 남양주시 다산순환로 20, 10층 제비에이 10-006호 (다산동)',
    'Room 10-006, Jebiei, 10F, 20 Dasansunhwan-ro, Namyangju-si, Gyeonggi-do 12265, Republic of Korea'],
  ['대표 이메일',      'Email',           'applebuttercollege.official@gmail.com'],
  ['개인정보보호책임자', 'Privacy Officer', '구승범', 'Koo Seungbum'],
  ['구매안전서비스',   'Escrow',          'Toss Payments · A08-260827-0001'],
  ['호스팅',           'Hosting',         'Vercel'],
]

export default function Footer({ lang, dict }: Props) {
  // 고객지원: 문의·도움 동선
  const csLinks = [
    { label: dict.footer.faq,     href: `/${lang}/faq` },
    { label: dict.footer.returns, href: `/${lang}/returns` },
  ]
  // 회사·정책
  const companyLinks = [
    { label: dict.footer.privacy, href: `/${lang}/privacy` },
    { label: dict.footer.terms,   href: `/${lang}/terms` },
    { label: dict.footer.refund,  href: `/${lang}/refund` },
  ]

  // 시안의 대표 링크 한 줄 — 나머지 고객지원·정책 링크는 아래 칸 유지
  const mainLinks = [
    { label: dict.nav.shop,  href: `/${lang}/products` },
    { label: dict.nav.why,   href: `/${lang}#why` },
    { label: dict.nav.about, href: `/${lang}/about` },
    { label: dict.nav.qa,    href: `/${lang}/qa` },
  ]

  const colTitle = 'text-[11px] font-semibold tracking-widest uppercase text-ink mb-1.5'
  const colLink = 'text-xs text-ink-muted hover:text-ink transition-colors w-fit py-1.5'

  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 flex flex-col gap-8">

        {/* 로고 + 대표 링크 */}
        <div className="flex flex-col items-center gap-4">
          <Link href={`/${lang}`} className="block hover:opacity-60 transition-opacity">
            <Image src="/logo.png" alt="applebuttercollege" width={300} height={44} className="block h-[44px] w-auto object-contain" />
          </Link>
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {mainLinks.map((l) => (
              <Link key={l.href} href={l.href} className="font-headline text-[15px] tracking-[0.06em] uppercase text-forest hover:opacity-60 transition-opacity">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* 상단: 3컬럼 (모바일 = 브랜드 전체폭 + 링크 2열) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">

          {/* 브랜드 */}
          <div className="col-span-2 sm:col-span-1 flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <a href="mailto:applebuttercollege.official@gmail.com" className="text-xs text-ink-muted hover:text-ink transition-colors [overflow-wrap:anywhere]">
                applebuttercollege.official@gmail.com
              </a>
              {/* 전화는 국내 통신판매 표시용. 해외 고객은 이메일·문의 게시판으로 안내 */}
              {lang === 'ko' && (
                <a href="tel:01023398492" className="text-xs text-ink-muted hover:text-ink transition-colors w-fit">
                  010-2339-8492
                </a>
              )}
            </div>
            <a
              href="https://www.instagram.com/applebuttercollege"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-ink-muted hover:text-ink transition-colors w-fit mt-1"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </a>
          </div>

          {/* 고객지원 */}
          <nav className="flex flex-col">
            <p className={colTitle}>{dict.footer.cs}</p>
            {csLinks.map((l) => (
              <Link key={l.href} href={l.href} className={colLink}>{l.label}</Link>
            ))}
          </nav>

          {/* 회사·정책 */}
          <nav className="flex flex-col">
            <p className={colTitle}>{dict.footer.company}</p>
            {companyLinks.map((l) => (
              <Link key={l.href} href={l.href} className={colLink}>{l.label}</Link>
            ))}
          </nav>

        </div>

        {/* 사업자 정보 (항상 표시 — 심사·전자상거래법 표시) */}
        <div className="flex flex-col gap-1.5">
          <p className={colTitle}>{lang === 'ko' ? '사업자 정보' : 'Business Info'}</p>
          {bizInfo.map(([ko, en, value, intl]) => (
            <div key={en} className="flex gap-3 text-xs text-ink-muted">
              <span className="shrink-0 w-24 text-ink-muted/70 break-keep">{lang === 'ko' ? ko : en}</span>
              <span className="min-w-0 [overflow-wrap:anywhere]">{lang === 'ko' ? value : intl ?? value}</span>
            </div>
          ))}
          {/* 대표 전화는 국내 표시용(해외 필수 아님) — 해외 고객은 이메일·문의 게시판으로 안내 */}
          {lang === 'ko' && (
            <div className="flex gap-3 text-xs text-ink-muted">
              <span className="shrink-0 w-24 text-ink-muted/70">대표 전화</span>
              <a href="tel:01023398492" className="hover:text-ink transition-colors">010-2339-8492</a>
            </div>
          )}
          {/* 구매안전서비스(에스크로) 가입사실 확인 — 한국 계좌이체 전용 법적 표시 */}
          {lang === 'ko' && (
            <Link
              href={`/${lang}/escrow`}
              className="mt-1.5 w-fit text-xs text-ink-muted underline underline-offset-4 hover:text-ink transition-colors"
            >
              구매안전서비스 가입사실 확인 →
            </Link>
          )}
        </div>

        {/* 하단 바: 저작권 + 언어 */}
        <div className="flex flex-col sm:flex-row justify-between gap-3 border-t border-border pt-5">
          <p className="text-xs text-ink-muted">{dict.footer.copyright}</p>
          <LanguageSwitcher lang={lang} />
        </div>

      </div>
    </footer>
  )
}

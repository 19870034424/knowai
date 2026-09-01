import { Link } from "react-router-dom";
import { siteConfig } from "../data/types";
import { GitHubIcon, MailIcon } from "./Icons";

interface FooterLink {
  label: string;
  to: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

// 三列核心链接（对应设计稿）：内容按项目真实路由组织
const columns: FooterColumn[] = [
  {
    title: "文档",
    links: [
      { label: "深入理解 AI Agent", to: "/docs" },
      { label: "AI Agent 入门", to: "/docs/01" },
    ],
  },
  {
    title: "AI 日报",
    links: [{ label: "全部日报", to: "/ai-daily" }],
  },
  {
    title: "作品",
    links: [{ label: "全部作品", to: "/works" }],
  },
];

const isExternal = (to: string) => to.startsWith("http") || to.startsWith("mailto");

// 社交圆框图标：36px 圆形 + 暖米描边
const SocialLink = ({
  href,
  label,
  children,
  external = false,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  external?: boolean;
}) => (
  <a
    href={href}
    aria-label={label}
    {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    className="w-9 h-9 rounded-full border border-border-light flex items-center justify-center text-ink-secondary hover:text-charcoal hover:border-charcoal/40 transition-colors"
  >
    {children}
  </a>
);

export default function Footer() {
  return (
    <footer className="bg-cream">
      {/* 顶部暖米分隔线 */}
      <div className="h-px bg-border-light" />

      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-8 flex flex-col gap-12">
        {/* 品牌区 + 社交图标 + 三列链接 */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10">
          <div className="flex flex-col gap-3 max-w-[320px]">
            <Link to="/" className="flex items-center gap-2 no-underline">
              <span className="flex items-center justify-center w-7 h-7 rounded-[6px] bg-charcoal text-cream text-[14px] font-bold btn-inset">
                K
              </span>
              <span className="text-[18px] font-semibold text-charcoal">KnowAI</span>
            </Link>
            <p className="text-[15px] text-ink-secondary m-0 leading-relaxed">{siteConfig.tagline}</p>
            <div className="flex gap-3 mt-1">
              <SocialLink href="https://github.com/19870034424/knowai" label="GitHub" external>
                <GitHubIcon />
              </SocialLink>
              <SocialLink href="mailto:hello@knowai.site" label="邮箱">
                <MailIcon />
              </SocialLink>
            </div>
          </div>

          <div className="flex flex-wrap gap-10 lg:gap-20">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h4 className="text-[13px] font-semibold text-charcoal m-0">{col.title}</h4>
                <ul className="list-none m-0 p-0 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {isExternal(link.to) ? (
                        <a
                          href={link.to}
                          target={link.to.startsWith("http") ? "_blank" : undefined}
                          rel={link.to.startsWith("http") ? "noreferrer noopener" : undefined}
                          className="text-[14px] text-ink-secondary no-underline hover:opacity-70 transition-opacity"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.to}
                          className="text-[14px] text-ink-secondary no-underline hover:opacity-70 transition-opacity"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 底部版权 + 备案 */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-ink-tertiary">
          <p className="m-0">&copy; 2026 KnowAI &middot; {siteConfig.tagline}</p>
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-ink-tertiary no-underline hover:opacity-70 transition-opacity"
          >
            {siteConfig.icp}
          </a>
        </div>
      </div>
    </footer>
  );
}

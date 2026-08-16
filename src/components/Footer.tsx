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

// 五列站点地图：内容按项目真实路由组织，外部/mailto 用 a 标签，站内用 Link
const columns: FooterColumn[] = [
  {
    title: "文档",
    links: [
      { label: "深入理解 AI Agent", to: "/docs" },
      { label: "第 1 章 · AI Agent 入门", to: "/docs/01" },
      { label: "第 2 章 · 上下文工程", to: "/docs/02" },
      { label: "第 3 章 · 记忆和知识库", to: "/docs/03" },
    ],
  },
  {
    title: "AI 日报",
    links: [{ label: "全部日报", to: "/ai-daily" }],
  },
  {
    title: "作品",
    links: [
      { label: "全部作品", to: "/works" },
      { label: "DocMind · 文档助手", to: "/works/p8" },
      { label: "行业信息助手", to: "/works/p9" },
      { label: "update-daily", to: "/works/p7" },
    ],
  },
  {
    title: "关于",
    links: [
      { label: "关于我", to: "#" },
      { label: "提意见", to: "mailto:hello@knowai.site" },
    ],
  },
  {
    title: "关注",
    links: [
      { label: "GitHub", to: "https://github.com" },
      { label: "邮箱", to: "mailto:hello@knowai.site" },
    ],
  },
];

const isExternal = (to: string) => to.startsWith("http") || to.startsWith("mailto");

export default function Footer() {
  return (
    <footer className="border-t border-border-light">
      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-8">
        {/* 品牌栏 + 社交图标 */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-12">
          <div>
            <Link to="/" className="flex items-center gap-2 no-underline mb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-[6px] bg-charcoal text-offwhite text-[13px] font-semibold btn-inset">
                K
              </span>
              <span className="text-[18px] font-semibold text-charcoal">KnowAI</span>
            </Link>
            <p className="text-[15px] text-muted m-0 max-w-[340px] leading-relaxed">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer noopener"
              className="w-9 h-9 rounded-full border border-border-light flex items-center justify-center text-muted hover:text-charcoal hover:border-charcoal/40 transition-colors"
              aria-label="GitHub"
            >
              <GitHubIcon />
            </a>
            <a
              href="mailto:hello@knowai.site"
              className="w-9 h-9 rounded-full border border-border-light flex items-center justify-center text-muted hover:text-charcoal hover:border-charcoal/40 transition-colors"
              aria-label="邮箱"
            >
              <MailIcon />
            </a>
          </div>
        </div>

        {/* 五列站点地图 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-12 border-t border-border-light">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[13px] font-semibold text-charcoal m-0 mb-4">{col.title}</h4>
              <ul className="list-none m-0 p-0 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {isExternal(link.to) ? (
                      <a
                        href={link.to}
                        target={link.to.startsWith("http") ? "_blank" : undefined}
                        rel={link.to.startsWith("http") ? "noreferrer noopener" : undefined}
                        className="text-[14px] text-muted no-underline hover:opacity-70 transition-opacity"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.to}
                        className="text-[14px] text-muted no-underline hover:opacity-70 transition-opacity"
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

        {/* 免责声明 / fine-print */}
        <div className="pt-8 border-t border-border-light flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-muted">
          <p className="m-0">&copy; 2026 KnowAI &middot; {siteConfig.tagline}</p>
          <p className="m-0">本站内容仅供学习交流</p>
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-muted no-underline hover:opacity-70 transition-opacity"
          >
            {siteConfig.icp}
          </a>
        </div>
      </div>
    </footer>
  );
}

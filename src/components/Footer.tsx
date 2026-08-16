import { siteConfig } from "../data/types";

export default function Footer() {
  return (
    <footer className="border-t border-border-light">
      <div className="max-w-[1200px] mx-auto px-6 py-10 text-center">
        <p className="text-sm text-muted m-0">
          &copy; 2026 KnowAI &middot; 驾驭大模型，构建智能体
        </p>
        <p className="text-[13px] text-muted mt-2 m-0">
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-muted no-underline hover:opacity-70 transition-opacity"
          >
            {siteConfig.icp}
          </a>
        </p>
      </div>
    </footer>
  );
}

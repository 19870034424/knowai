import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("页面未找到");
  const navigate = useNavigate();

  return (
    <div className="max-w-[720px] mx-auto px-6 pt-[160px] pb-24 text-center">
      <p className="text-[12px] text-muted tracking-[0.1em] m-0 mb-3">404</p>
      <h1 className="text-[36px] font-semibold text-charcoal tracking-[-0.02em] m-0 mb-4">
        页面走丢了
      </h1>
      <p className="text-base text-muted m-0 mb-8">
        你访问的页面不存在，可能已被移动或删除。
      </p>
      <div className="flex items-center justify-center gap-5">
        <Button variant="primary" onClick={() => navigate("/")}>
          回到首页
        </Button>
        <Link
          to="/ai-daily"
          className="text-sm text-charcoal no-underline hover:opacity-70 transition-opacity"
        >
          看看最新日报
        </Link>
      </div>
    </div>
  );
}

import { useLayoutEffect, useRef } from "react";

// 弹窗可能嵌在页面内部，只隔离通向弹窗的 DOM 路径以外的兄弟节点。
export function useModalFocus(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useLayoutEffect(() => {
    const box = ref.current;
    if (!open || !box) return;
    const trigger = document.activeElement;
    const background: HTMLElement[] = [];
    for (let el: HTMLElement = box; el.parentElement && el !== document.body; el = el.parentElement) {
      for (const sibling of Array.from(el.parentElement.children)) {
        if (sibling !== el && sibling instanceof HTMLElement && !sibling.inert) {
          sibling.inert = true;
          background.push(sibling);
        }
      }
    }
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const controls = () => Array.from(box.querySelectorAll<HTMLElement>(
      'a[href],button,input,select,textarea,[tabindex]'
    )).filter(el => el.tabIndex >= 0 && !el.matches(":disabled") && el.getClientRects().length);
    const keydown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close.current();
      } else if (e.key === "Tab") {
        const items = controls();
        const first = items[0], last = items[items.length - 1];
        if (document.activeElement === (e.shiftKey ? first : last) || !box.contains(document.activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first)?.focus();
        }
      }
    };
    box.addEventListener("keydown", keydown);
    (box.querySelector<HTMLElement>("[data-initial-focus]") ?? controls()[0])?.focus({ preventScroll: true });
    return () => {
      box.removeEventListener("keydown", keydown);
      background.forEach(el => { el.inert = false; });
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [open]);
  return ref;
}

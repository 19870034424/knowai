const RELOADED_FLAG = "chunk-reloaded";

/**
 * 包装动态 import：重新部署后，旧标签页里的 chunk hash 文件名已在服务器上被替换，
 * import 会 404。此时整页刷新一次（拿最新的 index.html 与资源清单）即可自愈。
 * 用 sessionStorage 打标防止刷新后仍失败造成循环；应用成功启动（main.tsx）会清掉标记。
 */
export function reloadOnStaleChunk<T>(load: () => Promise<T>): () => Promise<T> {
  return () =>
    load().catch((err) => {
      if (sessionStorage.getItem(RELOADED_FLAG) !== "1") {
        sessionStorage.setItem(RELOADED_FLAG, "1");
        window.location.reload();
      }
      throw err;
    });
}

/** 应用启动成功后调用，允许下一次部署再次触发自动刷新 */
export function clearChunkReloadFlag() {
  sessionStorage.removeItem(RELOADED_FLAG);
}

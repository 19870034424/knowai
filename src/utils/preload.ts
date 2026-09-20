/**
 * 预取文档页的重型 3D 分包（Lanyard：three.js + rapier 物理引擎）。
 * - 应用启动后主动预取，并在悬停「文档」导航时再次触发
 * - 同时预热 rapier 的 wasm 编译（init 幂等，点击「文档」时无需再编译），
 *   把点击导航瞬间的主线程阻塞提前消化在首页空闲期
 */
export function preloadLanyard() {
  const js = import("../components/Lanyard");
  const wasm = import("@dimforge/rapier3d-compat")
    .then((rapier) => rapier.init())
    .catch(() => {
      /* 预热失败不影响后续正常加载 */
    });
  return Promise.all([js, wasm]);
}

/**
 * 预取文档页的重型 3D 分包（Lanyard：three.js + rapier 物理引擎）。
 * 在应用启动后主动预取，并在悬停「文档」导航时再次触发，使点击「文档」时
 * 分包已在缓存中，避免下载等待造成的卡顿。
 */
export function preloadLanyard() {
  return import("../components/Lanyard");
}

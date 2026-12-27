// 单文件版没有 Service Worker，用这个空实现代替 virtual:pwa-register
export const registerSW = (_options?: unknown) => async (_reload?: boolean) => {}

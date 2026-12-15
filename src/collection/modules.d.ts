declare module 'aihong:previews' {
  const previews: Record<string, [string, string]>
  export default previews
}
declare module 'aihong:sulianyan' {
  export const mountSkin: typeof import('../client/index').mountSkin
}
declare module 'aihong:mansui' {
  export const mountSkin: typeof import('../client/index').mountSkin
}

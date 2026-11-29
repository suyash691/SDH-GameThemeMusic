// `export {}` makes this a module, so the declaration augments @decky/ui instead of shadowing it.
export {}

declare module '@decky/ui' {
  interface MenuItemProps {
    key?: string | number | null
  }
}

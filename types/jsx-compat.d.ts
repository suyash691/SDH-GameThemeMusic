// React 19 types with the classic jsxFactory runtime need an explicit JSX namespace.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: Record<string, unknown>
    }
    // The classic runtime does not count nested JSX as a required `children` prop.
    type LibraryManagedAttributes<_C, P> = P extends { children: infer CH }
      ? Omit<P, 'children'> & { children?: CH }
      : P
  }
}

export {}

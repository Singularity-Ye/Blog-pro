let mermaidPromise = null;

export function loadMermaid(themeVariables = {}) {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid').then((module) => module.default || module);
  }

  return mermaidPromise.then((mermaid) => {
    if (typeof window !== 'undefined') {
      mermaid.initialize({
        startOnLoad: false,
        suppressErrors: true,
        theme: 'base',
        securityLevel: 'strict',
        themeVariables: {
          background: 'transparent',
          ...themeVariables,
        },
      });
    }

    return mermaid;
  });
}

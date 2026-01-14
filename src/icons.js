
export const icons = {
  commit: `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M10.5 7.75a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm1.424-.551a4 4 0 0 0-7.848 0H1.75a.75.75 0 0 0 0 1.5h2.326a4 4 0 0 0 7.848 0h2.326a.75.75 0 0 0 0-1.5h-2.326Z"></path>
    </svg>
  `,
  pr: `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="18" cy="18" r="3"></circle>
      <circle cx="6" cy="6" r="3"></circle>
      <path d="M13 6h3a2 2 0 0 1 2 2v7"></path>
      <line x1="6" y1="9" x2="6" y2="21"></line>
    </svg>
  `,
  merge: `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="18" cy="18" r="3"></circle>
      <circle cx="6" cy="6" r="3"></circle>
      <path d="M6 21V9a9 9 0 0 0 9 9"></path>
    </svg>
  `,
  issue: `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path>
      <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path>
    </svg>
  `,
  flame: `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.1.2-2.2.5-3.3.3-1.2 1-2.4 1-3.2"></path>
    </svg>
  `,
  flameFilled: `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
       <path d="M8 16c3.314 0 6-2 6-5.5 0-1.5-.5-4-2.5-6 .25 1.5-1.25 2-1.25 2C11 4 9 .5 6 0c.357 2 .5 4-2 6-1.25 1-2 2.729-2 4.5C2 14 4.686 16 8 16Zm0-1c-1.657 0-3-1-3-3.06 0-1.57.94-2.457 1.59-3.44.47-.71 1.056-1.597 1.41-2.5.353.903.94 1.79 1.41 2.5.65.983 1.59 1.87 1.59 3.44C11 14 9.657 15 8 15Z" fill-rule="evenodd"></path>
    </svg>
  `,
  star: `
     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
       <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"></path>
     </svg>
  `,
  calendar: `
     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
       <path d="M4.75 0a.75.75 0 0 1 .75.75V2h5V.75a.75.75 0 0 1 1.5 0V2h1.25c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 13.25 16H2.75A1.75 1.75 0 0 1 1 14.25V3.75C1 2.784 1.784 2 2.75 2H4V.75A.75.75 0 0 1 4.75 0ZM2.5 7.5v6.75c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25V7.5h-11ZM2.5 6h11V3.75a.25.25 0 0 0-.25-.25H10.5v.75a.75.75 0 0 1-1.5 0V3.5h-2v.75a.75.75 0 0 1-1.5 0V3.5h-2.75a.25.25 0 0 0-.25.25V6Z"></path>
     </svg>
  `
};

export const themes = {
  light: {
    bg: '#ffffff',
    border: '#e4e2e2',
    text: '#333333',
    title: '#2f80ed',
    icon: '#4c71f2',
    secondary: '#666666'
  },
  dark: {
    bg: '#0d1117',
    border: '#30363d',
    text: '#c9d1d9',
    title: '#58a6ff',
    icon: '#8b949e',
    secondary: '#8b949e'
  },
  highcontrast: {
    bg: '#000000',
    border: '#ffffff',
    text: '#ffffff',
    title: '#00ffff',
    icon: '#00ffff',
    secondary: '#ffffff'
  },
  dracula: {
    bg: '#282a36',
    border: '#44475a',
    text: '#f8f8f2',
    title: '#ff79c6',
    icon: '#8be9fd',
    secondary: '#6272a4'
  },
  tokyonight: {
    bg: '#1a1b26',
    border: '#414868',
    text: '#a9b1d6',
    title: '#7aa2f7',
    icon: '#7dcfff',
    secondary: '#565f89'
  },
  onedark: {
    bg: '#282c34',
    border: '#4b5263',
    text: '#abb2bf',
    title: '#61afef',
    icon: '#98c379',
    secondary: '#5c6370'
  },
  cobalt: {
    bg: '#193549',
    border: '#193549',
    text: '#e1efff',
    title: '#ffc600',
    icon: '#0088ff',
    secondary: '#e1efff'
  }
};

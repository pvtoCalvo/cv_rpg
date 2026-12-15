const icons = {
  chip: <>
    <path d="M4 0h2v3H4zm3 0h2v3H7zm3 0h2v3h-2zM4 13h2v3H4zm3 0h2v3H7zm3 0h2v3h-2zM0 4h3v2H0zm0 3h3v2H0zm0 3h3v2H0zM13 4h3v2h-3zm0 3h3v2h-3zm0 3h3v2h-3z" />
    <path fillRule="evenodd" d="M2 2h12v12H2zm2 2v8h8V4zM6 6h4v4H6z" />
  </>,
  map: <path fillRule="evenodd" d="M1 3h2V2h2V1h2v1h2v1h2V2h2V1h2v12h-2v1h-2v1H9v-1H7v-1H5v1H3v1H1zm2 1v8h2V4zm4 0v7h2v1h1V5H9V4zm5 1v7h1V5z" />,
  flask: <path fillRule="evenodd" d="M5 1h6v2h-1v3h1v2h2v2h1v4h-2v1H4v-1H2v-4h1V8h2V6h1V3H5zm2 2v4H6v2h4V7H9V3zm-2 8v2h2v-2z" />,
  trophy: <path fillRule="evenodd" d="M4 1h8v2h4v4h-1v1h-1v1h-3v1H9v3h3v2H4v-2h3v-3H5V9H2V8H1V7H0V3h4zm0 4H2v2h2zm8 0v2h2V5zM6 3v3h1V3z" />,
  profile: <path fillRule="evenodd" d="M6 1h4v1h1v1h1v4h-1v1h-1v1H6V8H5V7H4V3h1V2h1zm0 2v4h4V3zM4 10h8v1h2v1h1v3H1v-3h1v-1h2zm0 2v1h8v-1z" />,
  download: <path d="M7 1h2v6h2V5h2v2h-1v1h-1v1h-1v1H9v1H7v-1H6V9H5V8H4V7H3V5h2v2h2zM1 10h2v3h10v-3h2v5H1z" />,
  heart: <>
    <path fill="#300e30" d="M1 3h1V2h5v1h2V2h5v1h1v1h1v5h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3v-1H2v-1H1V9H0V4h1z"/>
    <path fill="#c11e49" d="M1 4h1V3h4v1h1v1h2V4h1V3h4v1h1v5h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3v-1H2V9H1z"/>
    <path fill="#ff485c" d="M1 4h1V3h4v1h1v1h2V4h1V3h3v1h1v3h-1v1h-1v1h-1v1h-1v1H9v1H6v-1H4v-1H3V9H2V8H1z"/>
    <path fill="#fff2cf" d="M3 4h2v1H4v2H2V5h1z"/>
  </>,
  mail: <path fillRule="evenodd" d="M1 2h14v1h1v10h-1v1H1v-1H0V3h1zm2 2v1h2v1h2v1h2V6h2V5h2V4zm-1 3v5h12V7h-2v1h-2v1H6V8H4V7z" />,
  linkedin: <>
    <path fill="#77beff" d="M0 1h16v15H0z"/>
    <path fill="#151535" d="M2 3h2v2H2zm0 4h2v7H2zm4 0h2v1h1V7h4v1h1v6h-2V9H9v1H8v4H6z"/>
  </>,
  external: <path d="M5 3h8v8h-2V7h-1v1H9v1H8v1H7v1H6v1H5v1H3v-2h1v-1h1V9h1V8h1V7h1V6h1V5H5z" />,
  scroll: <>
    <path fill="#704052" d="M3 1h11v1h1v1h1v3h-4v8h-1v1H1v-1H0v-4h2V2h1z"/>
    <path fill="#d77631" d="M3 2h11v1h1v2h-3V4h-1v10H1v-3h2z"/>
    <path fill="#ffda86" d="M4 2h8v1h-1v9h-1v-2H4z"/>
    <path fill="#fff4b7" d="M4 2h8v1H5v7H4zM1 11h7v1H1z"/>
    <path fill="#ae5d33" d="M6 4h4v1H6zM5 6h5v1H5zM5 8h3v1H5zM8 11h1v2H8z"/>
    <path fill="#e23853" d="M10 8h3v6h-1v-1h-1v1h-1z"/>
    <path fill="#ffbd36" d="M10 8h3v3h-3z"/><path fill="#fff6b8" d="M10 8h2v2h-2z"/>
  </>,
  caret: <path d="M5 2h2v1h1v1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1H8v1H7v1H5z"/>,
  flag: <path d="M2 1h2v1h5v1h5v7H9V9H4v6H2z"/>,
  calendar: <path fillRule="evenodd" d="M3 1h2v2h6V1h2v2h2v12H1V3h2zM3 7v6h10V7zm2 1h2v1H5zm4 0h2v1H9zm-4 3h2v1H5zm4 0h2v1H9z"/>,
  star: <path d="M7 1h2v2h1v2h2v1h3v2h-1v1h-1v1h-2v2h1v3h-2v-1H9v-1H7v1H6v1H4v-3h1v-2H3V9H2V8H1V6h3V5h2V3h1z"/>,
  book: <path fillRule="evenodd" d="M1 1h5v1h1v1h2V2h1V1h5v12h-5v1H9v1H7v-1H6v-1H1zm2 2v8h3v1h1V5H6V4H5V3zm10 0h-2v1h-1v1H9v7h1v-1h3z"/>
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" className={`icon icon-${name}`} viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges">
      {icons[name]}
    </svg>
  );
}

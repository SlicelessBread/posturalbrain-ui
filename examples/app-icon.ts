// A made-up app icon for the previews. An app passes the address of its own (a square picture, such as
// /icons/icon-192.png). Named colours on purpose: a picture is not part of the palette, and nothing here may
// look like a colour written by hand.
export const APP_ICON =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="royalblue"/><path d="M378 134 128 222l118 40z" fill="white"/><path d="M378 134 262 278l40 106z" fill="lightsteelblue"/></svg>',
  );

const art = {
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1z"/>',
  compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.7 7.3-2.9 6.5-6.5 2.9 2.9-6.5z"/>',
  book:'<path d="M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Zm0 0v15"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4M8 14h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1"/>',
  cart:'<path d="M2 3h2l3 12a2 2 0 0 0 2 1.5h9a2 2 0 0 0 2-1.5l2-8H5"/><circle cx="9" cy="20" r="1"/><circle cx="19" cy="20" r="1"/>',
  heart:'<path d="M20.2 5.4A5.5 5.5 0 0 0 12 6a5.5 5.5 0 0 0-8.2-.6C.9 8.3 2 12.2 4.4 14.6L12 21l7.6-6.4C22 12.2 23.1 8.3 20.2 5.4Z"/>',
  chart:'<path d="M12 2v10h10A10 10 0 1 1 12 2Z"/><path d="M16 2.8a10 10 0 0 1 5.2 5.3H16Z"/>',
  user:'<circle cx="12" cy="7.5" r="4.5"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m9 4 1-2h4l1 2 2 .9 2.3-.2 2 3.5-1.4 2V14l1.4 2-2 3.3-2.4-.2-2 .9-1 2h-4l-1-2-2-.9-2.4.2-2-3.4L4 14v-4L2.6 8l2-3.4 2.4.3Z"/>',
  search:'<circle cx="10.8" cy="10.8" r="7.4"/><path d="m16.3 16.3 5 5"/>',
  sliders:'<path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>',
  bell:'<path d="M18.7 9c0-4-3.1-6-6.7-6S5.3 5 5.3 9c0 6-2.1 6-2.1 8a1 1 0 0 0 1 1h15.6a1 1 0 0 0 1-1c0-2-2.1-2-2.1-8ZM10 21q2 2 4 0"/>',
  down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',
  left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5v6l4 2"/>',
  flame:'<path d="M12 2c.5 5-7.5 7.6-7.5 13a7.5 7.5 0 1 0 15 0c0-3.3-1.6-6-3-7 .2 3-1.4 4-1.4 4C16 7 14.6 4 12 2Z"/><path d="M9 21c-2.5-4 2-6 3-8 1 2 5.5 4 3 8" stroke="none" fill="#ffda5e"/>',
  star:'<path d="m12 2 3 6.5 7 1-5 5 1.1 7L12 18l-6.1 3.5 1.1-7-5-5 7-1z"/>',
  chef:'<path d="M6 14a4.6 4.6 0 0 1 1-9 5.6 5.6 0 0 1 10 0 4.6 4.6 0 0 1 1 9v6a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1Zm0 3h12m-8-3-.5-2m5 0-.5 2"/>',
  plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5 11-11"/>',
  edit:'<path d="m16 4 4 4m-2-6 4 4L8 20l-6 2 2-6z"/>',
  trash:'<path d="M3 6h18M9 3h6l1 3H8ZM5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
  list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  timer:'<circle cx="12" cy="13.5" r="8.5"/><path d="M12 9v5m-3-12h6m-3 0v3m6 2 2-2"/>',
  play:'<path d="M7 4v16l13-8Z" fill="currentColor"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
  restart:'<path d="M3 3v6h6M3.3 9a9 9 0 1 1 .2 7"/>',
  leaf:'<path d="M21 3C16 6 7 1 4 11a7 7 0 0 0 9 9C22 17 21 8 21 3ZM3 21l11-11"/>',
  bowl:'<path d="M2 12h20c-1 12-19 12-20 0Zm6 9h8M6 9C3 7 6 4 9 6c-1-5 6-5 6 0 6-2 6 4 3 6M9 12q3-7 7 0"/>',
  more:'<path stroke-width="3.5" d="M5 12h.01M12 12h.01M19 12h.01"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 4V3H3v12h1"/>',
  download:'<path d="M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6m0-10v.1"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  utensils:'<path d="M3 3v6q4 6 8 0V3M7 3v18M20 21V3c-4 1-5 6-5 11h5"/>',
  'check-circle':'<circle cx="12" cy="12" r="10"/><path d="m7 12 3.5 3.5 6.5-7"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M2 12h2m16 0h2M12 2v2m0 16v2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  moon:'<path d="M11 3c-6 10 0 14 10 12A9.4 9.4 0 1 1 11 3Z"/>'
}
art.share='<path d="M20.7 12A8.6 8.6 0 0 1 8 19.7L3 21l1.4-4.8A8.7 8.7 0 1 1 20.7 12ZM8.4 7.5c-2.2 3.1 3.2 9 6.5 8.4l1.5-2-2.5-1.3-1 1q-2-.7-2.8-3l1-1-1.3-2.1Z"/>'
art.arrow='<path d="M4 12h16m-6-6 6 6-6 6"/>'
art.x=art.close
art.log=art['check-circle']
art.sparkle=art.star
export function icon(name,size=20){
  return `<svg aria-hidden="true" class="icon icon-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${art[name]||art.info}</svg>`
}

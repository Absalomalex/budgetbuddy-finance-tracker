import React from 'react';
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const IconWallet = ({ size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h3v-4z"/></svg>);
export const IconTrendUp = ({ size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/></svg>);
export const IconTrendDown = ({ size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M23 18l-9.5-9.5-5 5L1 6"/><path d="M17 18h6v-6"/></svg>);
export const IconTag = ({ size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M20.59 13.41L11 22l-9-9 8.59-8.59A2 2 0 0 1 12 4h7a1 1 0 0 1 1 1v7a2 2 0 0 1-.41 1.41z"/><circle cx="15" cy="9" r="1.2"/></svg>);
export const IconList = ({ size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/></svg>);
export const IconGrid = ({ size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>);
export const IconSearch = ({ size = 18 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>);
export const IconPlus = ({ size = 18 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M12 5v14M5 12h14"/></svg>);
export const IconEdit = ({ size = 16 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>);
export const IconTrash = ({ size = 16 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>);
export const IconBell = ({ size = 18 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>);
export const IconLogout = ({ size = 18 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>);
export const IconX = ({ size = 18 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M18 6L6 18M6 6l12 12"/></svg>);
export const IconPiggyBank = ({ size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M19 9V7a2 2 0 0 0-2-2h-1V3l-3 2h-3a6 6 0 0 0-6 6c0 2 1 3 1 3v3a2 2 0 0 0 2 2h1v2h3v-2h2v2h3v-3s2-1 2-4"/><circle cx="16" cy="11" r="0.5" fill="currentColor"/></svg>);

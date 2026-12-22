// Componente de servidor incluido no head do layout raiz.
// Entrega o CSS de todos os temas e um script curto que marca o html com o
// tema do curso salvo antes da primeira pintura, evitando o piscar do tema base.
import React from 'react';
import { PREFS_COOKIE } from '@/modules/preferences/prefsCookie';
import { buildThemeCss, THEME_ATTRIBUTE } from './css';
import { COURSE_THEME_MAP, THEMES } from './registry';

function buildPrePaintScript(): string {
  const map = JSON.stringify(COURSE_THEME_MAP).replace(/</g, '\\u003c');
  const prefix = `${PREFS_COOKIE}=`;
  return [
    '(function(){try{',
    `var map=${map};`,
    `var entry=document.cookie.split('; ').filter(function(part){return part.indexOf('${prefix}')===0})[0];`,
    'if(!entry)return;',
    `var prefs=JSON.parse(decodeURIComponent(entry.slice(${prefix.length})));`,
    'var theme=prefs&&map[prefs.course];',
    `if(theme)document.documentElement.setAttribute('${THEME_ATTRIBUTE}',theme);`,
    '}catch(error){}})();',
  ].join('');
}

const themeCss = buildThemeCss(THEMES);
const prePaintScript = buildPrePaintScript();

export function ThemeStyles() {
  return (
    <>
      <style id="course-themes" dangerouslySetInnerHTML={{ __html: themeCss }} />
      <script id="course-theme-init" dangerouslySetInnerHTML={{ __html: prePaintScript }} />
    </>
  );
}

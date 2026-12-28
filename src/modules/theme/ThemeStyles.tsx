// Componente de servidor incluido no head do layout raiz.
// Entrega o CSS de todos os temas e um script curto que marca o html com o
// modo de cor e o tema do curso salvos antes da primeira pintura, evitando o
// piscar do tema base. No modo escuro o tema do curso segue marcado: forma e
// tipografia do tema valem, e as cores dele dao lugar as do modo escuro.
import React from 'react';
import { PREFS_COOKIE } from '@/modules/preferences/prefsCookie';
import { buildThemeCss, COLOR_MODE_ATTRIBUTE, DARK_MODE_VALUE, THEME_ATTRIBUTE } from './css';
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
    `if(prefs&&prefs.colorMode==='${DARK_MODE_VALUE}')document.documentElement.setAttribute('${COLOR_MODE_ATTRIBUTE}','${DARK_MODE_VALUE}');`,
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

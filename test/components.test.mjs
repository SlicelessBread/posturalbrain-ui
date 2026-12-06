// Markup of the components for the inputs the previews do not show.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as ui from '../src/index.ts';

const html = (type, props, ...children) => renderToStaticMarkup(h(type, props, ...children));

test('fraction keeps a bar between 0 and 1 whatever it is given', () => {
  assert.equal(ui.fraction(-5, 100), 0);
  assert.equal(ui.fraction(150, 100), 1);
  assert.equal(ui.fraction(1, 0), 0);
  assert.equal(ui.fraction(NaN, 100), 0);
  assert.equal(ui.fraction(2810, 5400), 0.52);
  assert.equal(ui.fraction(40, 100), 0.4);
});

test('Button: a button by default, a link with href, busy while loading', () => {
  assert.match(html(ui.Button, null, 'Annulla'), /^<button type="button" class="pb-btn">Annulla<\/button>$/);
  assert.match(html(ui.Button, { type: 'submit', variant: 'primary', block: true }, 'Entra'), /^<button type="submit" class="pb-btn pb-btn--primary pb-btn--block">/);
  assert.match(html(ui.Button, { href: '/pazienti', variant: 'ghost', size: 'small' }, 'Vedi tutte'), /^<a class="pb-btn pb-btn--ghost pb-btn--small" href="\/pazienti">Vedi tutte<\/a>$/);
  assert.match(html(ui.Button, { loading: true }, 'Salvataggio…'), /aria-busy="true" disabled=""/);
  assert.match(html(ui.Button, { loading: true, href: '/x' }, 'Apri'), /^<a class="pb-btn" aria-busy="true" href="\/x">Apri<\/a>$/);
  assert.match(html(ui.Button, { disabled: true }, 'Pubblica'), /disabled=""/);
  assert.doesNotMatch(html(ui.Button, null, 'Salva'), /aria-busy/);
  assert.match(html(ui.Button, { icon: 'plus' }, 'Aggiungi'), /<svg class="pb-icon"[^>]*aria-hidden="true"><path/);
});

test('Icon: sizes, and an unknown name draws an empty icon instead of failing', () => {
  assert.match(html(ui.Icon, { name: 'check', size: 'sm' }), /^<svg class="pb-icon pb-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">/);
  assert.match(html(ui.Icon, { name: 'non-esiste' }), /^<svg class="pb-icon"[^>]*><\/svg>$/);
  for (const name of ['constructor', 'toString', '__proto__']) assert.match(html(ui.Icon, { name }), /^<svg class="pb-icon"[^>]*><\/svg>$/, name);
});

test('layout helpers carry their class and pass everything else through', () => {
  assert.equal(html(ui.Stack, { gap: 'tight', as: 'section', id: 'a' }), '<section class="pb-stack pb-stack--tight" id="a"></section>');
  assert.equal(html(ui.Row, { between: true, nowrap: true, as: 'span' }), '<span class="pb-row pb-row--between pb-row--nowrap"></span>');
  assert.equal(html(ui.Grid2, { className: 'x' }), '<div class="pb-grid-2 x"></div>');
  assert.equal(html(ui.Page), '<main class="pb-page"></main>');
  assert.equal(html(ui.Frame), '<div class="pb-frame"></div>');
  assert.equal(html(ui.List), '<ul class="pb-list"></ul>');
  assert.equal(html(ui.List, { as: 'div' }), '<div class="pb-list"></div>');
  assert.equal(html(ui.List, { plain: true }), '<ul class="pb-list pb-list--plain"></ul>');
});

test('IconButton: named by its label, optional dot, a link with href', () => {
  assert.equal(html(ui.IconButton, { label: 'Chiudi', icon: 'x', variant: 'ghost' }).replace(/<svg.*<\/svg>/, '<svg/>'), '<button type="button" class="pb-icon-btn pb-icon-btn--ghost" aria-label="Chiudi"><svg/></button>');
  assert.match(html(ui.IconButton, { label: 'Notifiche, 2 non lette', icon: 'bell', dot: true }), /<\/svg><span class="pb-dot" aria-hidden="true"><\/span><\/button>$/);
  assert.match(html(ui.IconButton, { label: 'Torna ai pazienti', icon: 'chevron-left', href: '/pazienti', className: 'pb-page-head__back' }), /^<a class="pb-icon-btn pb-page-head__back" aria-label="Torna ai pazienti" href="\/pazienti">/);
});

test('Chip and Segmented state their selection with aria-pressed', () => {
  assert.match(html(ui.Chip, { pressed: true, icon: 'check' }, 'YouTube'), /^<button type="button" class="pb-chip" aria-pressed="true"><svg class="pb-icon pb-icon--sm"/);
  assert.match(html(ui.Chip, { pressed: false }, 'TikTok'), /aria-pressed="false">TikTok</);
  const segmented = html(ui.Segmented, { label: 'Vista', value: 'b', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] });
  // The highlight slides to the chosen option: the stylesheet is told which one, out of how many.
  assert.match(segmented, /^<div class="pb-segmented" role="group" aria-label="Vista" style="--pb-count:2;--pb-index:1">/);
  // Nothing chosen: no index, so no highlight. The caller's own style is kept.
  assert.match(html(ui.Segmented, { label: 'Vista', value: 'zzz', style: { marginTop: 4 }, options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] }), /style="margin-top:4px;--pb-count:2">/);
  assert.match(segmented, /aria-pressed="false" data-value="a">A<\/button><button type="button" aria-pressed="true" data-value="b">B</);
  assert.equal(html(ui.Segmented, { label: 'Vuoto', value: '', options: [] }), '<div class="pb-segmented" role="group" aria-label="Vuoto"></div>');
});

test('Progress stays a drawable bar for values outside its scale', () => {
  const value = (props) => /--value:([^;"]*)/.exec(html(ui.Progress, { label: 'x', ...props }))[1];
  assert.equal(value({ value: 40 }), '0.4');
  assert.equal(value({ value: -1 }), '0');
  assert.equal(value({ value: 150 }), '1');
  assert.equal(value({ value: NaN }), '0');
  assert.equal(value({ value: 3, max: 0 }), '0');
  for (const props of [{ value: NaN }, { value: 5, max: NaN }, { value: Infinity }, { value: 3, max: 0 }]) assert.doesNotMatch(html(ui.Progress, { label: 'x', ...props }), /NaN|Infinity/);
  assert.match(html(ui.Progress, { label: 'Rate incassate', value: 3, max: 3 }), /aria-valuemin="0" aria-valuemax="3" aria-valuenow="3"/);
  assert.match(html(ui.Progress, { label: 'x', value: 1234, max: 5000 }), /aria-valuenow="1234" style="--value:0.25"/, 'the exact value is reported, only the bar is rounded');
  assert.match(html(ui.Progress, { label: 'x', value: 150 }), /aria-valuenow="100"/);
  const unknown = html(ui.Progress, { label: 'Pubblicazione in corso' });
  assert.match(unknown, /class="pb-progress pb-progress--indeterminate" role="progressbar" aria-label="Pubblicazione in corso"/);
  assert.doesNotMatch(unknown, /aria-valuenow/);
});

test('an error is announced at once: Banner and Toast use role="alert" only for danger', () => {
  assert.match(html(ui.Banner, { tone: 'danger', title: 'Errore' }), /role="alert"/);
  assert.match(html(ui.Banner, { tone: 'warn', title: 'Attenzione' }), /role="status"/);
  assert.match(html(ui.Toast, { tone: 'danger' }, 'Errore'), /role="alert"/);
  assert.match(html(ui.Toast, null, 'Link copiato'), /^<div class="pb-toast" role="status"><span class="pb-toast__text">Link copiato<\/span><\/div>$/);
  // A toast that is not open draws nothing; an icon set to nothing on purpose stays off.
  assert.equal(html(ui.Toast, { open: false }, 'Link copiato'), '');
  assert.doesNotMatch(html(ui.Toast, { tone: 'ok', icon: null }, 'Salvato'), /<svg/);
  assert.match(html(ui.Toast, { tone: 'ok' }, 'Salvato'), /<svg/);
  assert.match(html(ui.Toast, { tone: 'ok', icon: undefined }, 'Salvato'), /<svg/, 'an icon left undefined falls back to the icon of the tone');
  assert.match(html(ui.Banner, { tone: 'ok', title: 'Fatto' }), /<div class="pb-banner__body"><strong>Fatto<\/strong><\/div>/);
});

test('BottomNav: an empty list draws an empty bar, and only the current section is marked', () => {
  assert.equal(html(ui.BottomNav, { items: [] }), '<nav class="pb-bottomnav" aria-label="Sezioni"></nav>');
  const nav = html(ui.BottomNav, { items: [{ href: '/a', label: 'A', icon: 'house' }, { href: '/b', label: 'B', icon: 'user', current: true }] });
  assert.equal(nav.match(/aria-current="page"/g).length, 1);
  assert.match(nav, /^<nav class="pb-bottomnav" aria-label="Sezioni" style="--pb-count:2;--pb-index:1">/);
  assert.match(html(ui.BottomNav, { items: [{ href: '/a', label: 'A', icon: 'house' }] }), /style="--pb-count:1">/);
  assert.match(nav, /<a href="\/b" aria-current="page"><svg[^>]*>.*?<\/svg><span>B<\/span><\/a>/);

  // Without progress, alert or note a destination draws only its icon and label.
  assert.doesNotMatch(nav, /pb-bottomnav__progress|pb-dot|pb-sr-only/);
});

test('BottomNav: work in a section shows as a bar, a problem as a dot, and both are said in words', () => {
  const nav = html(ui.BottomNav, { items: [{ href: '/', label: 'Nuovo', icon: 'plus', progress: 0.42, note: 'caricamento al 42%' }, { href: '/post', label: 'Post', icon: 'film', alert: true, note: 'caricamento non riuscito' }] });
  assert.match(nav, /<span>Nuovo<\/span><span class="pb-sr-only">, caricamento al 42%<\/span><i class="pb-bottomnav__progress" aria-hidden="true" style="--value:0.42"><i><\/i><\/i><\/a>/);
  assert.match(nav, /<span>Post<\/span><span class="pb-sr-only">, caricamento non riuscito<\/span><span class="pb-dot" aria-hidden="true"><\/span><\/a>/);
  // The bar is never empty below nothing nor overfull: the share is kept between 0 and 1.
  assert.match(html(ui.BottomNav, { items: [{ href: '/', label: 'A', icon: 'plus', progress: 3 }] }), /--value:1"/);
  assert.match(html(ui.BottomNav, { items: [{ href: '/', label: 'A', icon: 'plus', progress: 0 }] }), /--value:0"/);
});

test('Tabs: only the chosen tab is in the Tab order, the first one when nothing matches', () => {
  const tabs = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }, { value: 'c', label: 'C' }];
  const order = (value) => [...html(ui.Tabs, { label: 'x', tabs, value }).matchAll(/tabindex="(-?\d)"/g)].map((m) => m[1]);
  assert.deepEqual(order('b'), ['-1', '0', '-1']);
  assert.deepEqual(order('zzz'), ['0', '-1', '-1']);
  assert.equal(html(ui.Tabs, { label: 'x', tabs: [], value: 'a' }), '<div class="pb-tabs" role="tablist" aria-label="x"></div>');
});

test('PageHeader and PeriodSwitch: optional parts appear only when given', () => {
  assert.equal(html(ui.PageHeader, { title: 'Pazienti' }), '<header class="pb-page-head"><div class="pb-page-head__text"><h1 class="pb-page-head__title text-title">Pazienti</h1></div></header>');
  assert.match(html(ui.PageHeader, { title: 'Buongiorno', display: true }), /class="pb-page-head__title text-display"/);
  assert.match(html(ui.PageHeader, { title: 'Anna', back: { href: '/pazienti', label: 'Torna ai pazienti' } }), /^<header class="pb-page-head"><a class="pb-icon-btn pb-icon-btn--ghost pb-page-head__back" aria-label="Torna ai pazienti" href="\/pazienti">/);
  const month = html(ui.PeriodSwitch, { label: 'Novembre 2026', prevLabel: 'Mese precedente', nextLabel: 'Mese successivo' });
  assert.doesNotMatch(month, /pb-period--week|Oggi/);
  assert.match(html(ui.PeriodSwitch, { week: true, label: 'x', prevLabel: 'p', nextLabel: 'n' }), /class="pb-period pb-period--week".*<button type="button" class="pb-btn pb-btn--small">Oggi<\/button><\/div>$/);
  assert.match(html(ui.PeriodSwitch, { week: true, todayDisabled: true, label: 'x', prevLabel: 'p', nextLabel: 'n' }), /<button type="button" class="pb-btn pb-btn--small" disabled="">Oggi<\/button><\/div>$/);
});

test('YearBars draws nothing it cannot measure: zeros, a loss, an empty year', () => {
  const values = (bars, max) => [...html(ui.YearBars, { title: 'x', bars, max }).matchAll(/--value:([^;"]*)/g)].map((m) => m[1]);
  const bar = (value) => ({ label: 'M', value, description: 'm' });
  assert.deepEqual(values([bar(0), bar(0)]), ['0', '0']);
  assert.deepEqual(values([bar(-500), bar(1000), bar(500)]), ['0', '1', '0.5']);
  assert.deepEqual(values([bar(NaN), bar(200)]), ['0', '1']);
  assert.deepEqual(values([bar(2810)], 5400), ['0.52']);
  assert.equal(html(ui.YearBars, { title: 'Anno', bars: [] }), '<figure class="pb-bars"><figcaption class="pb-row pb-row--between"><span class="text-body-strong">Anno</span></figcaption><ol class="pb-bars__plot"></ol></figure>');
  assert.doesNotMatch(html(ui.YearBars, { title: 'x', bars: [bar(NaN), bar(-1)], max: NaN }), /NaN/);
});

test('StatCard is a button only when it can be pressed; ListRow is a link only when it goes somewhere', () => {
  const pressed = html(ui.StatCard, { icon: 'megaphone', label: 'Pubblicità', value: '350', onClick() {} });
  assert.match(pressed, /^<button type="button" class="pb-stat pb-stat--interactive">.*<span class="pb-stat__body">.*<\/span><svg class="pb-icon"[^>]*>.*<\/svg><\/button>$/);
  assert.doesNotMatch(pressed, /<div/);
  assert.match(html(ui.StatCard, { icon: 'wallet', label: 'Lordo', value: '6.480', tone: 'highlight' }), /^<div class="pb-stat pb-stat--highlight">.*<div class="pb-stat__body">.*class="pb-stat__value text-figure-lg pb-num"/);
  // A loss on the highlighted card keeps the large figure and takes the danger colour; said twice, it is one class.
  assert.match(html(ui.StatCard, { icon: 'wallet', label: 'Netto', value: '−412', tone: 'highlight', negative: true }), /^<div class="pb-stat pb-stat--highlight pb-stat--negative">.*class="pb-stat__value text-figure-lg pb-num"/);
  assert.match(html(ui.StatCard, { icon: 'wallet', label: 'Netto', value: '−412', tone: 'negative', negative: true }), /^<div class="pb-stat pb-stat--negative">/);
  assert.equal(html(ui.ListRow, { title: 'Anna' }), '<li><div class="pb-list-row"><span class="pb-list-row__body"><span class="pb-list-row__title text-body-strong">Anna</span></span></div></li>');
  assert.match(html(ui.ListRow, { title: 'Anna', href: '/pazienti/1' }), /^<li><a class="pb-list-row" href="\/pazienti\/1">.*<span class="pb-list-row__trail"><svg/);
  assert.match(html(ui.Card, { href: '/x' }, 'Apri'), /^<a class="pb-card pb-card--interactive" href="\/x">Apri<\/a>$/);
  assert.equal(html(ui.Card, { raised: true }, 'Testo'), '<section class="pb-card pb-card--raised">Testo</section>');
});

test('KeyValue and SectionTitle: empty and optional parts', () => {
  assert.equal(html(ui.KeyValue, { items: [] }), '<dl class="pb-kv"></dl>');
  assert.match(html(ui.KeyValue, { items: [{ label: 'Totale', value: '900', numeric: true }] }), /<div><dt>Totale<\/dt><dd class="pb-num">900<\/dd><\/div>/);
  assert.equal(html(ui.SectionTitle, { count: 0 }, 'Video'), '<div class="pb-section-title"><h2 class="text-section">Video <span class="pb-section-title__count">0</span></h2></div>');
});

test('a field with an error is marked invalid and its control points at the message', () => {
  for (const Field of [ui.TextField, ui.DateField, ui.MoneyField, ui.Select]) {
    const out = html(Field, { label: 'Campo', error: 'Manca il valore', help: 'Aiuto' });
    assert.match(out, /^<label class="pb-field pb-field--invalid">/);
    const id = /aria-describedby="([^"]+)" aria-invalid="true"/.exec(out)?.[1];
    assert.ok(id, 'control is not linked to a note');
    assert.ok(out.includes(`<span id="${id}" class="pb-field__error text-caption">`), 'the id does not belong to the error text');
    assert.doesNotMatch(out, /pb-field__help/, 'the error replaces the help');
  }
  const plain = html(ui.TextField, { label: 'Nome' });
  const [, labelId, named] = /^<label class="pb-field"><span id="([^"]+)" class="pb-field__label text-label">Nome<\/span><input type="text" class="pb-input" aria-labelledby="([^"]+)"\/><\/label>$/.exec(plain);
  assert.equal(named, labelId, 'the control is named by the label text alone, not by the note under it');
  // What the caller says about the control is kept: its own description is read too, and an error still wins.
  const own = html(ui.TextField, { label: 'Nome', error: 'Manca', 'aria-describedby': 'altro', 'aria-invalid': false });
  assert.match(own, /aria-describedby="altro [^" ]+" aria-invalid="true"/);
  assert.match(html(ui.TextField, { label: 'Nome', 'aria-describedby': 'altro', 'aria-invalid': true }), /aria-describedby="altro" aria-invalid="true"/);
  assert.match(html(ui.TextField, { label: 'Note', multiline: true, help: '64 di 2.200', helpNumeric: true }), /<textarea class="pb-input" aria-labelledby="[^"]+" aria-describedby="[^"]+"><\/textarea><span id="[^"]+" class="pb-field__help text-caption pb-num">/);
  // A hidden label still names the control, and does not reach the control as an attribute.
  for (const Field of [ui.TextField, ui.DateField, ui.MoneyField, ui.Select]) {
    const out = html(Field, { label: 'Data rata 1', hideLabel: true });
    const [, id] = /^<label class="pb-field"><span id="([^"]+)" class="pb-sr-only">Data rata 1<\/span>/.exec(out);
    assert.ok(out.includes(`aria-labelledby="${id}"`), 'the control is not named by the hidden label');
    assert.doesNotMatch(out, /hidelabel/i);
  }
  assert.match(html(ui.MoneyField, { label: 'Costo' }), /<input class="pb-input pb-num" type="text" inputMode="decimal" autoComplete="off" aria-labelledby="[^"]+"\/><span class="pb-input-group__suffix" aria-hidden="true">€<\/span>/i);
});

test('PasswordField: hidden, never corrected by the keyboard, with an eye that says its state', () => {
  const out = html(ui.PasswordField, { label: 'Password', autoComplete: 'current-password' });
  assert.match(out, /^<label class="pb-field"><span id="[^"]+" class="pb-field__label text-label">Password<\/span><span class="pb-input-group"><input class="pb-input" type="password" autoCapitalize="none" autoCorrect="off" spellCheck="false" autoComplete="current-password" aria-labelledby="[^"]+"\/>/i);
  assert.match(out, /<button type="button" class="pb-icon-btn pb-icon-btn--ghost" aria-label="Mostra la password" aria-pressed="false">/);
  // An error marks it like any field.
  assert.match(html(ui.PasswordField, { label: 'Password', error: 'Manca' }), /^<label class="pb-field pb-field--invalid">.*aria-invalid="true"/);
  assert.match(html(ui.PasswordField, { label: 'Password', showLabel: 'Mostra' }), /aria-label="Mostra"/);
});

test('SearchField offers to clear only when it can and there is something to clear', () => {
  const noop = () => {};
  const clear = /aria-label="Cancella la ricerca"/;
  assert.match(html(ui.SearchField, { label: 'Cerca', value: 'colom', onChange: noop, onClear: noop }), clear);
  assert.doesNotMatch(html(ui.SearchField, { label: 'Cerca', value: '', onChange: noop, onClear: noop }), clear);
  assert.doesNotMatch(html(ui.SearchField, { label: 'Cerca', value: 'colom', onChange: noop }), clear);
  assert.match(html(ui.SearchField, { label: 'Cerca un paziente' }), /^<div class="pb-input-group pb-input-group--search">.*<input class="pb-input" type="search" aria-label="Cerca un paziente"/);
});

test('Checkbox and Switch: the label names the control, a description sits under it', () => {
  assert.equal(html(ui.Checkbox, { label: 'Rinnovo', defaultChecked: true }), '<label class="pb-check"><input type="checkbox" data-pb-compact="" checked=""/><span>Rinnovo</span></label>');
  assert.match(html(ui.Checkbox, { label: 'Pagata', description: 'Oggi' }), /<span class="pb-check__text">Pagata<span class="text-caption pb-subtle">Oggi<\/span><\/span>/);
  const on = html(ui.Switch, { label: 'Notifiche', checked: true });
  const id = /<span id="([^"]+)" class="pb-switch-row__text">Notifiche<\/span>/.exec(on)?.[1];
  assert.ok(id && on.includes(`role="switch" aria-checked="true" aria-labelledby="${id}"`));
  assert.match(html(ui.Switch, { label: 'Face ID', checked: false, disabled: true }), /aria-checked="false" aria-labelledby="[^"]+" disabled=""/);
});

test('Sheet and ConfirmDialog: drawn in place only when asked, empty while closed', () => {
  const noop = () => {};
  const sheet = (props) => html(ui.Sheet, { onClose: noop, title: 'Aggiungi', ...props }, 'Contenuto');
  assert.match(sheet({ open: true, modal: false }), /^<div class="pb-sheet-backdrop"><\/div><dialog class="pb-sheet" aria-labelledby="([^"]+)" open="" tabindex="-1" closedby="any"><span class="pb-sheet__grabber" aria-hidden="true"><\/span><header class="pb-sheet__head"><h2 id="\1" class="text-section">Aggiungi<\/h2>/);
  assert.match(sheet({ open: false, modal: false }), /^<dialog class="pb-sheet" aria-labelledby="[^"]+" tabindex="-1" closedby="any"><\/dialog>$/);
  // Over the page the browser opens it (showModal): the markup carries no `open` and no veil of its own.
  assert.doesNotMatch(sheet({ open: true }), /open=""|pb-sheet-backdrop/);
  assert.doesNotMatch(sheet({ open: true, modal: false }), /pb-sheet__actions/);
  const confirm = html(ui.ConfirmDialog, { open: true, modal: false, onCancel: noop, onConfirm: noop, title: 'Eliminare?', confirmLabel: 'Elimina', pending: true }, 'Non si può annullare.');
  const [, title, text] = /<dialog class="pb-dialog" role="alertdialog" aria-labelledby="([^"]+)" aria-describedby="([^"]+)" open="">/.exec(confirm);
  assert.ok(confirm.includes(`<h2 id="${title}" class="text-section">Eliminare?</h2><p id="${text}" class="pb-muted">Non si può annullare.</p>`));
  assert.doesNotMatch(confirm, /closedby/, 'a confirmation must be answered: no light dismiss');
  assert.match(confirm, /<button type="button" class="pb-btn">Annulla<\/button><button type="button" class="pb-btn pb-btn--danger" aria-busy="true" disabled="">Elimina<\/button>/);
});

test('calendar: a crowded day shows three dots, an empty day says so, empty weeks and months draw nothing', () => {
  const cell = (events) => ({ id: 'a', day: 1, label: '1 dicembre', events });
  const dots = (events) => (html(ui.MonthGrid, { label: 'Dicembre', cells: [cell(events)] }).match(/pb-month__dot /g) ?? []).length;
  assert.equal(dots(['due', 'start', 'paid', 'end', 'post']), 3);
  assert.equal(dots(['due']), 1);
  assert.equal(dots(undefined), 0);
  assert.match(html(ui.MonthGrid, { label: 'Vuoto', cells: [] }), /^<div class="pb-month"><div class="pb-month__grid" role="group" aria-label="Vuoto">(<span class="pb-month__dow" aria-hidden="true">.<\/span>){7}<\/div><\/div>$/);
  assert.equal(html(ui.WeekColumns, { days: [] }), '<div class="pb-week"><div class="pb-week__grid"></div></div>');
  assert.equal(html(ui.DayListDay, { date: 'Martedì 1 dicembre' }), '<section class="pb-daylist__day"><h3 class="pb-daylist__date text-caption">Martedì 1 dicembre</h3><p class="pb-daylist__empty text-label">Nessun evento</p></section>');
  assert.doesNotMatch(html(ui.DayListDay, { date: 'Lunedì' }, h(ui.EventChip, { kind: 'due', title: 'Rata' })), /pb-daylist__empty/);
  // Conditional children that turn out empty are not events.
  for (const nothing of [false, null, [false, null], []]) assert.match(html(ui.DayListDay, { date: 'Lunedì' }, nothing), /pb-daylist__empty/);
  const week = html(ui.WeekColumns, { selected: 'b', days: [{ id: 'a', weekday: 'Lun', day: 30, label: 'Lunedì', today: true }, { id: 'b', weekday: 'Mar', day: 1, label: 'Martedì', events: [{ kind: 'due', text: 'AC' }] }] });
  assert.match(week, /class="pb-week__day pb-week__day--today" aria-pressed="false" aria-label="Lunedì"/);
  assert.match(week, /class="pb-week__day" aria-pressed="true" aria-label="Martedì">.*<span class="pb-event pb-event--compact pb-event--due"><svg class="pb-icon pb-icon--sm"/);
});

test('events: each kind has its icon and name; a chip is a link only with href; the legend can be narrowed', () => {
  for (const kind of ui.EVENT_KINDS) assert.ok(ui.ICONS[ui.EVENT_ICONS[kind]] && ui.EVENT_LABELS[kind], kind);
  assert.match(html(ui.EventChip, { kind: 'due', title: 'Rata', meta: '300', numeric: true }), /^<div class="pb-event pb-event--due">.*<span class="pb-event__meta text-label pb-num">300<\/span><\/span><\/div>$/);
  assert.match(html(ui.EventChip, { kind: 'start', title: 'Inizio', href: '/pazienti/3' }), /^<a class="pb-event pb-event--start" href="\/pazienti\/3">/);
  assert.equal((html(ui.EventLegend).match(/<li>/g) ?? []).length, 5);
  const narrowed = html(ui.EventLegend, { kinds: ['due', 'paid'], labels: { due: 'Da incassare' } });
  assert.equal((narrowed.match(/<li>/g) ?? []).length, 2);
  assert.match(narrowed, /Da incassare<\/span><\/li><li>.*Pagata<\/span><\/li>/);
});

test('UploadZone: the bar never passes its end, and each status shows its own parts', () => {
  const bar = (progress) => /--value:([^;"]*)/.exec(html(ui.UploadZone, { status: 'uploading', title: 't', name: 'video.mp4', progress }))?.[1];
  assert.equal(bar(1.7), '1');
  assert.equal(bar(0.4), '0.4');
  assert.equal(bar(-0.2), '0');
  assert.match(html(ui.UploadZone, { status: 'uploading', title: 't', name: 'video.mp4' }), /pb-progress--indeterminate/);
  assert.doesNotMatch(html(ui.UploadZone, { status: 'done', title: 't', name: 'video.mp4' }), /pb-progress/);
  assert.match(html(ui.UploadZone, { status: 'done', title: 't', name: 'video.mp4' }), /^<div class="pb-upload pb-upload--done" role="status">/);
  assert.match(html(ui.UploadZone, { status: 'error', title: 't', name: 'Interrotto' }), /^<div class="pb-upload pb-upload--error" role="alert">/);
  assert.match(html(ui.UploadZone, { status: 'done', title: 't', name: 'video.mp4', detail: '780 MB' }), /class="text-label pb-muted pb-num">780 MB</);
  assert.match(html(ui.UploadZone, { status: 'error', title: 't', name: 'Interrotto', detail: 'Riprova più tardi.' }), /class="text-label pb-muted">Riprova/);
  const idle = html(ui.UploadZone, { status: 'idle', title: 'Scegli un video', hint: 'MP4 o MOV', accept: 'video/mp4' });
  assert.match(idle, /^<label class="pb-upload pb-upload--idle"><input class="pb-sr-only" type="file" accept="video\/mp4" data-pb-compact=""\/>/);
  const dragging = html(ui.UploadZone, { status: 'idle', dragging: true, title: 'Scegli un video', dropTitle: 'Rilascia qui', hint: 'MP4 o MOV' });
  assert.match(dragging, /^<label class="pb-upload pb-upload--dragging">.*<strong class="text-body-strong">Rilascia qui<\/strong><\/label>$/);
});

test('VideoPlayer: a real video replaces the placeholder; VideoCard states its favourite', () => {
  const real = html(ui.VideoPlayer, { duration: '4:32' }, h('video', { controls: true }));
  assert.match(real, /<div class="pb-player__frame"><video controls=""><\/video><\/div>/);
  assert.doesNotMatch(real, /pb-player__play|pb-player__duration/);
  assert.match(html(ui.VideoPlayer, { state: 'loading' }, h('video')), /<video><\/video><span class="pb-spinner pb-spinner--lg pb-player__spinner" role="status"><span class="pb-sr-only">Caricamento del video</);
  assert.match(html(ui.VideoPlayer, { state: 'error' }, h('video')), /^<figure class="pb-player"><div class="pb-player__frame pb-player__frame--error"><span class="pb-player__message">/);
  assert.match(html(ui.VideoPlayer, {}), /<button class="pb-player__play" type="button" aria-label="Riproduci">/);
  const fav = html(ui.VideoCard, { href: '/v/1', title: 'Mobilità', favourite: true });
  assert.match(fav, /<a class="pb-video-card__thumb" href="\/v\/1" aria-label="Guarda: Mobilità">/);
  assert.match(fav, /class="pb-icon-btn pb-icon-btn--ghost pb-video-card__fav" aria-label="Nei preferiti: Mobilità" aria-pressed="true"/);
  assert.match(html(ui.VideoCard, { href: '/v/1', title: 'Mobilità', favourite: false }), /aria-label="Nei preferiti: Mobilità" aria-pressed="false"/);
  assert.doesNotMatch(html(ui.VideoCard, { href: '/v/1', title: 'Mobilità' }), /pb-video-card__fav/);
  const locked = html(ui.VideoCard, { href: '/v/1', title: 'Mobilità', duration: '4:32', locked: true });
  assert.match(locked, /aria-label="Mobilità: Riservato"/);
  assert.match(locked, /pb-video-card__play--locked/);
  assert.doesNotMatch(locked, /4:32/);
  assert.match(html(ui.VideoCard, { href: '/v/1', title: 'Mobilità', locked: true, lockedLabel: 'Chiuso' }), /aria-label="Mobilità: Chiuso"/);
  assert.match(html(ui.VideoCard, { href: '/v/1', title: 'Mobilità', thumbnail: h('img', { src: '/t.jpg', alt: '' }) }), /aria-label="Guarda: Mobilità"><img src="\/t.jpg" alt=""\/><span class="pb-video-card__play"/);
});

test('PlatformStatus words each status; LoginScreen is a frame for the app\'s own form', () => {
  const words = { published: 'Pubblicato', processing: 'In pubblicazione', pending: 'In coda', failed: 'Non riuscito' };
  for (const [status, word] of Object.entries(words)) {
    const out = html(ui.PlatformStatus, { mark: 'YT', name: 'YouTube', status });
    assert.match(out, new RegExp(`^<li class="pb-platform pb-platform--${status}">`));
    assert.ok(out.includes(`${word}</span>`), status);
  }
  assert.match(html(ui.PlatformStatus, { mark: 'FB', name: 'Facebook', status: 'failed', statusLabel: 'Scollegato' }), /Scollegato<\/span>/);
  assert.equal(html(ui.LoginForm, null, h(ui.LoginDivider)), '<form class="pb-login__form pb-stack"><span class="pb-login__or text-caption">oppure</span></form>');
  assert.match(html(ui.LoginScreen, { title: 'SociAll', mark: 'send' }, 'x'), /^<main class="pb-login"><span class="pb-login__mark" aria-hidden="true"><svg class="pb-icon pb-icon--lg"/);
  // The app's own icon takes the glyph's place, and stays out of what is read aloud.
  assert.match(html(ui.LoginScreen, { title: 'SociAll', markSrc: '/icons/icon-192.png' }, 'x'), /<main class="pb-login"><span class="pb-login__mark pb-login__mark--image" aria-hidden="true"><img src="\/icons\/icon-192\.png" alt=""\/><\/span><h1/);
  assert.match(html(ui.TopBar, { brand: 'SociAll', mark: 'send', markSrc: '/icons/icon-192.png' }), /<div class="pb-topbar__brand"><span class="pb-topbar__mark pb-topbar__mark--image" aria-hidden="true"><img src="\/icons\/icon-192\.png" alt=""\/><\/span>SociAll<\/div>/);
  assert.match(html(ui.TopBar, { brand: 'SociAll', mark: 'send' }), /<span class="pb-topbar__mark" aria-hidden="true"><svg/);
});

test('UploadZone: several files may be chosen only when asked', () => {
  assert.match(html(ui.UploadZone, { status: 'idle', title: 't', multiple: true }), /<input class="pb-sr-only" type="file" multiple="" data-pb-compact=""\/>/);
  assert.doesNotMatch(html(ui.UploadZone, { status: 'idle', title: 't' }), /multiple/);
});

test('TreeRow: the state in words, an arrow only for what holds something, named after its item; a lock said in words', () => {
  const row = (props) => html(ui.TreeRow, { title: 'Respirazione', ...props });
  assert.match(row({ published: true }), /pb-tree-row__state pb-tree-row__state--on" aria-hidden="true"><\/span><span class="pb-tree-row__state-word--on">Pubblicato<\/span></);
  assert.match(row({ published: false, meta: '3 contenuti' }), /pb-tree-row__state" aria-hidden="true"><\/span>Non pubblicato · 3 contenuti</);
  assert.match(row({ published: true }), /pb-tree-row__spacer/);
  assert.doesNotMatch(row({ published: true }), /aria-expanded/);
  assert.match(row({ published: true, expanded: false }), /aria-expanded="false" aria-label="Apri «Respirazione»"/);
  assert.match(row({ published: true, expanded: true }), /aria-expanded="true" aria-label="Chiudi «Respirazione»"/);
  assert.match(row({ published: true, locked: true }), /<span class="pb-sr-only">, Riservato<\/span>/);
  assert.match(row({ published: true, level: 2 }), /^<div class="pb-tree-row pb-tree-row--level-2">/);
});

test('SortableList: one item per entry, keyed; handles named by the caller, and none while the order cannot change', () => {
  const list = (props) =>
    html(ui.SortableList, { items: ['a', 'b'], keyOf: (x) => x, onMove: () => {}, label: 'Moduli', children: (x, handle) => h('span', null, x, handle(`Sposta ${x}`)), ...props });
  assert.match(list(), /^<ul class="pb-sortable" aria-label="Moduli"><li data-key="a"><span>a<button type="button" class="pb-sortable__handle" aria-label="Sposta a">/);
  assert.equal((list().match(/pb-sortable__handle/g) ?? []).length, 2);
  assert.doesNotMatch(list({ disabled: true }), /pb-sortable__handle/);
  assert.match(list(), /<span class="pb-sr-only" aria-live="polite"><\/span>$/);
});

test('VideoCard: a watched video has a tick and says so; a locked one never does', () => {
  const seen = html(ui.VideoCard, { href: '/v/1', title: 'Mobilità', duration: '4:32', watched: true });
  assert.match(seen, /aria-label="Guarda: Mobilità, già guardato"/);
  assert.match(seen, /<span class="pb-video-card__watched" aria-hidden="true">/);
  assert.match(html(ui.VideoCard, { href: '/v/1', title: 'Mobilità', watched: true, watchedLabel: 'visto', labels: { watch: (t) => `Apri: ${t}` } }), /aria-label="Apri: Mobilità, visto"/);
  assert.doesNotMatch(html(ui.VideoCard, { href: '/v/1', title: 'Mobilità', watched: false }), /watched|guardato/);
  assert.doesNotMatch(html(ui.VideoCard, { href: '/v/1', title: 'Mobilità', watched: true, locked: true }), /watched|guardato/);
});

test('ModuleCard: how far it is watched is a line for the eye and words for everyone', () => {
  const out = html(ui.ModuleCard, { title: 'Respirazione', progress: { value: 3, max: 12, label: '3 di 12 guardati' } });
  assert.match(out, /<span class="pb-module-card__progress text-caption"><span class="pb-progress pb-progress--thin" style="--value:0.25" aria-hidden="true"><span><\/span><\/span>3 di 12 guardati<\/span>/);
  assert.match(html(ui.ModuleCard, { title: 'Vuoto', progress: { value: 0, max: 0, label: 'Niente da guardare' } }), /style="--value:0"/);
  assert.doesNotMatch(html(ui.ModuleCard, { title: 'Esercizi' }), /progress/);
});

test('Stack: divided puts a hairline between its children', () => {
  assert.equal(html(ui.Stack, { divided: true }, 'a'), '<div class="pb-stack pb-stack--divided">a</div>');
  assert.equal(html(ui.Stack, {}, 'a'), '<div class="pb-stack">a</div>');
});

test('ModuleCard: a link only when it goes somewhere, a plain ground without a picture, a lock said in words', () => {
  assert.match(html(ui.ModuleCard, { title: 'Esercizi', href: '/m/1' }), /^<a class="pb-module-card" href="\/m\/1">/);
  assert.match(html(ui.ModuleCard, { title: 'Esercizi' }), /^<div class="pb-module-card"><span class="pb-module-card__media"><svg class="pb-icon pb-icon--lg"/);
  assert.match(html(ui.ModuleCard, { title: 'Esercizi', image: h('img', { alt: '', src: 'x.jpg' }) }), /pb-module-card__media"><img alt="" src="x.jpg"\/>/);
  assert.match(html(ui.ModuleCard, { title: 'Esercizi', locked: true }), /<span class="pb-sr-only">Riservato<\/span>/);
  assert.doesNotMatch(html(ui.ModuleCard, { title: 'Esercizi' }), /subtitle|lock/);
});

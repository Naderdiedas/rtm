/**
 * RTM – Road to Maschine: Datenverbindung für die App.
 * Liest deine beiden Tabellen und hängt neue Zeilen an (Training, Gewicht, Vorlagen,
 * Rezepte, Ideen, Favoriten, Tagebuch).
 * Einrichtung: siehe ANLEITUNG.md
 */
const IDS = {
  export: '1_H6QmAx1MWFjhvbaSHliEIMtLPHeYfWkpLSB0UFwS7g', // Health Data Export (nur lesen)
  data:   '1Dn551CMWgMigWoQDTZuNVRjcgFKBdfpYzyHbonzRFNo'  // Fitness-Cockpit Daten (lesen + anhängen)
};
const WRITABLE_SHEETS = ['Training', 'Gewicht', 'Vorlagen', 'Rezepte', 'Ideen', 'Favoriten', 'Tagebuch'];
// Kopfzeilen für Blätter, die bei Bedarf automatisch angelegt werden
const HEADERS = {
  Rezepte:   ['ID', 'Stand', 'Daten', 'Status'],
  Ideen:     ['ID', 'Stand', 'Daten', 'Status'],
  Favoriten: ['ID', 'Stand', 'Daten', 'Status'],
  Tagebuch:  ['Datum', 'Mahlzeit', 'Name', 'Portionen', 'kcal', 'Protein', 'KH', 'Fett', 'Ballaststoffe', 'Quelle', 'Eintrag-ID', 'Status', 'Stand']
};

/** Einmal ausführen: erzeugt deinen Zugangsschlüssel und zeigt ihn im Protokoll. */
function setup() {
  const token = Utilities.getUuid().replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('RTM_TOKEN', token);
  Logger.log('Dein RTM-Zugangsschlüssel: ' + token);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function authorized_(token) {
  const t = PropertiesService.getScriptProperties().getProperty('RTM_TOKEN');
  return !!t && token === t;
}
function allowedId_(id) {
  return id === IDS.export || id === IDS.data;
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!authorized_(p.token)) return json_({ error: 'unauthorized' });
  let reqs;
  try { reqs = JSON.parse(p.q || '[]'); } catch (err) { return json_({ error: 'bad request' }); }
  const books = {};
  const results = reqs.map(function (r) {
    if (!allowedId_(r.id)) return { error: 'Tabelle nicht freigegeben' };
    try {
      const ss = books[r.id] || (books[r.id] = SpreadsheetApp.openById(r.id));
      const tz = ss.getSpreadsheetTimeZone();
      const values = ss.getRange(r.range).getValues().map(function (row) {
        return row.map(function (c) {
          return c instanceof Date ? Utilities.formatDate(c, tz, 'yyyy-MM-dd HH:mm:ss') : c;
        });
      });
      let n = values.length;
      while (n > 0 && values[n - 1].every(function (c) { return c === ''; })) n--;
      return { values: values.slice(0, n) };
    } catch (err) {
      return { error: String(err.message || err) };
    }
  });
  return json_({ results: results });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ error: 'bad request' }); }
  if (!authorized_(body.token)) return json_({ error: 'unauthorized' });
  if (body.id !== IDS.data) return json_({ error: 'In diese Tabelle wird nicht geschrieben' });
  const name = String(body.range || '').split('!')[0].replace(/^'|'$/g, '');
  if (WRITABLE_SHEETS.indexOf(name) < 0) return json_({ error: 'Blatt nicht freigegeben: ' + name });
  const rows = body.values || [];
  if (!rows.length) return json_({ ok: true, added: 0 });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.openById(IDS.data);
    let sh = ss.getSheetByName(name);
    if (!sh && HEADERS[name]) {
      sh = ss.insertSheet(name);
      sh.getRange(1, 1, 1, HEADERS[name].length).setValues([HEADERS[name]]);
      sh.setFrozenRows(1);
    }
    if (!sh) return json_({ error: 'Blatt fehlt: ' + name });
    const width = Math.max.apply(null, rows.map(function (r) { return r.length; }));
    const norm = rows.map(function (r) { const x = r.slice(); while (x.length < width) x.push(''); return x; });
    sh.getRange(sh.getLastRow() + 1, 1, norm.length, width).setValues(norm);
    return json_({ ok: true, added: norm.length });
  } finally {
    lock.releaseLock();
  }
}

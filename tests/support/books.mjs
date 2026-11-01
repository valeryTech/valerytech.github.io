import { crc32 } from 'node:zlib';

// Small e-books for the reader tests, built here so that no book file is checked in.

// A ZIP archive with uncompressed entries.
export function zip(files) {
  const entries = [];
  const directory = [];
  let offset = 0;
  for (const [name, text] of Object.entries(files)) {
    const filename = Buffer.from(name);
    const data = Buffer.from(text);
    const header = Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(20, 4);
    header.writeUInt32LE(crc32(data), 14);
    header.writeUInt32LE(data.length, 18);
    header.writeUInt32LE(data.length, 22);
    header.writeUInt16LE(filename.length, 26);
    const record = Buffer.alloc(46);
    record.writeUInt32LE(0x02014b50, 0);
    record.writeUInt16LE(20, 4);
    header.copy(record, 6, 4, 30);
    record.writeUInt32LE(offset, 42);
    entries.push(header, filename, data);
    directory.push(record, filename);
    offset += header.length + filename.length + data.length;
  }
  const records = Buffer.concat(directory);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 8);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(records.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...entries, records, end]);
}

const filler = (word) => Array.from({ length: 40 }, (_, index) => `<p>${word} paragraph ${index + 1} fills the page with ordinary words so that the chapter runs over several pages of the reader.</p>`).join('\n');

const chapter = (title, body, { root = '', head = '' } = {}) => `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml"${root}>
<head><title>${title}</title>${head}<link rel="stylesheet" href="book.css"/></head>
<body><h1>${title}</h1>
${body}
</body>
</html>`;

// Each attempt to run a script writes to the site's own page, where a test can see it.
const attack = (name) => `parent.document.documentElement.dataset.bookScript = '${name}'`;

export function epub() {
  return zip({
    'mimetype': 'application/epub+zip',
    'META-INF/container.xml': `<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
<rootfiles><rootfile full-path="OEBPS/book.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`,
    'OEBPS/book.opf': `<?xml version="1.0"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">test-book</dc:identifier>
<dc:title>Sample book</dc:title><dc:language>en</dc:language></metadata>
<manifest>
<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
<item id="css" href="book.css" media-type="text/css"/>
<item id="js" href="book.js" media-type="text/javascript"/>
<item id="one" href="one.xhtml" media-type="application/xhtml+xml"/>
<item id="two" href="two.xhtml" media-type="application/xhtml+xml"/>
<item id="art" href="art.svg" media-type="image/svg+xml"/>
</manifest>
<spine><itemref idref="one"/><itemref idref="two"/><itemref idref="art"/></spine></package>`,
    'OEBPS/nav.xhtml': `<?xml version="1.0"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Contents</title></head>
<body><nav epub:type="toc"><ol><li><a href="one.xhtml">Chapter one</a></li>
<li><a href="two.xhtml">Chapter two</a><ol><li><a href="two.xhtml#deep">Deep section</a></li></ol></li></ol></nav></body></html>`,
    'OEBPS/book.css': 'h1 { color: rgb(120, 20, 20); } .note { background-color: rgb(250, 240, 200); }',
    'OEBPS/book.js': attack('file'),
    'OEBPS/one.xhtml': chapter('Chapter one', `<p class="note" onclick="${attack('handler')}">The quick
brown <em>fox</em> jumps. <a href="two.xhtml#deep">See the deep section</a> or <a href="https://example.com/book">the publisher</a>.</p>
<img src="missing.png" alt="" onerror="${attack('image')}"/><iframe srcdoc="&lt;script&gt;parent.${attack('frame')}&lt;/script&gt;"></iframe>
<script>${attack('inline')}</script>${filler('First')}`, { root: ` onfocus="${attack('root')}" onclick="${attack('root')}"`, head: `<script src="book.js"></script>` }),
    'OEBPS/two.xhtml': chapter('Chapter two', `${filler('Second')}<h2 id="deep">Deep section</h2><p>A second quick brown fox lives here.</p>`),
    'OEBPS/art.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" onload="${attack('svg')}"><script>${attack('svg')}</script><text y="50">Drawing</text></svg>`,
  });
}

export function fb2() {
  return `<?xml version="1.0" encoding="utf-8"?>
<FictionBook xmlns="http://www.gribuser.ru/xml/fictionbook/2.0" xmlns:l="http://www.w3.org/1999/xlink">
<description><title-info><genre>prose</genre><author><first-name>Test</first-name><last-name>Author</last-name></author>
<book-title>Пример</book-title><lang>ru</lang></title-info></description>
<body><section><title><p>Глава первая</p></title><p>Съешь ещё этих мягких французских булок.<a l:href="#n1" type="note">1</a></p>
${filler('Первая')}</section><section><title><p>Глава вторая</p></title><p>Да выпей чаю.</p></section></body>
<body name="notes"><section id="n1"><title><p>1</p></title><p>Примечание.</p></section></body></FictionBook>`;
}

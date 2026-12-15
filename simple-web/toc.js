// Table of contents for project pages. Put <nav class="toc" aria-label="Contents"></nav> where the
// contents should go; it fills with a link to every <h2> inside .project-body, in order. Each heading
// gets an id from its text (unless you give it one) and a small ↑ link back to the top of the page.
(() => {
  const toc = document.querySelector('nav.toc');
  const headings = [...document.querySelectorAll('.project-body h2')];
  if (!toc || !headings.length) return;
  if (!toc.id) toc.id = 'contents';

  const slug = text => text.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
  const list = document.createElement('ol');
  for (const heading of headings) {
    const title = heading.textContent.trim();
    if (!heading.id) {
      let id = slug(title);
      for (let n = 2; document.getElementById(id); n++) id = `${slug(title)}-${n}`;
      heading.id = id;
    }
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#${heading.id}`;
    link.textContent = title;
    item.append(link);
    list.append(item);

    const up = document.createElement('a');
    up.href = '#top';                                // browsers scroll #top to the very top of the page
    up.className = 'to-contents';
    up.title = 'Back to top';
    up.setAttribute('aria-label', 'Back to top');
    up.textContent = '↑';
    heading.append(' ', up);
  }
  const title = document.createElement('p');
  title.className = 'toc-title';
  title.textContent = 'Contents';
  toc.replaceChildren(title, list);
})();

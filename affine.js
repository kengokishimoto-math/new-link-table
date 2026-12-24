'use strict';
// Both the record and the drawing viewer use this column order.
const TF01 = (() => {
  const schema = [
    ['AGL(3,2)', 'H32',   'H', '32', ''],
    ['AGL(3,2)', 'M32_2', 'M', '32', '(2)'],
    ['AGL(2,5)', 'T25',   'T', '25', ''],
    ['AGL(2,5)', 'F25',   'F', '25', ''],
    ['AGL(3,3)', 'S',     'S', '', '']
  ];
  function decode(row) {
    if (!Array.isArray(row) || row.length !== schema.length ||
        row.some(v => typeof v !== 'string' || !/^(0|[1-9][0-9]*)$/.test(v))) {
      throw Error('Invalid TF01 record.');
    }
    return Object.fromEntries(schema.map((s,i)=>[s[1],row[i]]));
  }
  function createTable(values) {
    const t=document.createElement('table');
    t.className='affine';
    t.setAttribute('aria-label','Whole-link affine invariants, TF01');
    const h=t.createTHead().insertRow();
    for(const label of ['Target','Invariant','Value']){
      const cell=document.createElement('th'); cell.scope='col'; cell.textContent=label; h.append(cell);
    }
    const body=t.createTBody();
    for(const [group,key,letter,digits,end] of schema){
      const row=body.insertRow(); row.dataset.field=key;
      row.insertCell().textContent=group;
      const notation=row.insertCell(), l=document.createElement('i');
      l.textContent=letter;notation.append(l);
      if(digits){const sub=document.createElement('sub');sub.textContent=digits;notation.append(sub)}
      notation.append(end);
      const value=row.insertCell();value.className='number';value.dataset.value=values[key];
      value.textContent=values[key].replace(/\B(?=(\d{3})+(?!\d))/g,',');
    }
    return t;
  }
  const tsv=(name,v)=>[['formal_name',...schema.map(s=>s[1])],[name,...schema.map(s=>v[s[1]])]].map(r=>r.join('\t')).join('\n');
  return {decode,createTable,tsv};
})();

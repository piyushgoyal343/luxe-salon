export async function loadSiteData() {
  const response = await fetch('/data/siteData.tsv');
  const text = await response.text();
  const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
  if (lines.length === 0) return {};
  
  const data = {};
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split('\t');
    if (cols.length < 3) continue;
    
    const section = cols[0].trim();
    const key = cols[1].trim();
    const value1 = cols[2] ? cols[2].trim() : '';
    const value2 = cols[3] ? cols[3].trim() : '';
    const value3 = cols[4] ? cols[4].trim() : '';
    const value4 = cols[5] ? cols[5].trim() : '';
    
    const listSections = [
      'about_feature',
      'service',
      'portfolio_item',
      'pricing_item',
      'testimonial',
      'blog_post'
    ];
    
    if (listSections.includes(section)) {
      if (!data[section]) data[section] = [];
      data[section].push({ id: key, val1: value1, val2: value2, val3: value3, val4: value4 });
    } else {
      if (!data[section]) data[section] = {};
      data[section][key] = { val1: value1, val2: value2, val3: value3, val4: value4 };
    }
  }
  return data;
}

// Where the admin page saves the family data. The public site reads
// data/family.json next to index.html; the admin commits that same file
// to GitHub, and the Pages workflow republishes the site.
export const GITHUB = {
  owner: 'tp4751243-ai',
  repo: 'family-tree',
  branch: 'main',
  path: 'data/family.json',
};

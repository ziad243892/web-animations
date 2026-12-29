import fs from 'node:fs';
import path from 'node:path';

function pascal(slug) {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

const dir = 'src/app/features';
const slugs = fs
  .readdirSync(dir)
  .filter((name) => fs.existsSync(path.join(dir, name, `${name}.ts`)))
  .sort();

const children = slugs
  .map(
    (slug) => `      {
        path: '${slug}',
        loadComponent: () => import('./features/${slug}/${slug}').then((m) => m.${pascal(slug)}),
      }`,
  )
  .join(',\n');

const source = `import { Routes } from '@angular/router';
import { Layout } from './layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'overview' },
${children},
      { path: '**', redirectTo: 'overview' },
    ],
  },
];
`;

fs.writeFileSync('src/app/app.routes.ts', source);
console.log(`Wrote ${slugs.length} feature routes`);

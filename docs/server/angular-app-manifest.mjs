
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/sara-king-portfolio-/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/sara-king-portfolio-"
  },
  {
    "renderMode": 2,
    "route": "/sara-king-portfolio-/about"
  },
  {
    "renderMode": 2,
    "route": "/sara-king-portfolio-/projects"
  },
  {
    "renderMode": 2,
    "route": "/sara-king-portfolio-/resume"
  },
  {
    "renderMode": 2,
    "redirectTo": "/sara-king-portfolio-",
    "route": "/sara-king-portfolio-/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 516, hash: 'b2302b9f39fa819b612dd16ffcdeac2c372a611bfd9eba3f5f5ff5b009528067', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1029, hash: 'e3750135b097e8eed2d84ed71f43b6491b32a61b5fd82dc9f7f9e0a26aae6eee', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'about/index.html': {size: 6000, hash: '497efa44fa0bb92adb1521555ffa777340f2072555a0858c30f865cfd073382b', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'projects/index.html': {size: 6629, hash: 'a6ea942a5a3b768674a9631d6b60a918609c7bcc7c68d9c6f62b66c1dbfcae4c', text: () => import('./assets-chunks/projects_index_html.mjs').then(m => m.default)},
    'resume/index.html': {size: 13497, hash: '25e66655537c4bbef9d87450ff223e1e4f215ce85eff66cf28f3a5feacb0d24a', text: () => import('./assets-chunks/resume_index_html.mjs').then(m => m.default)},
    'index.html': {size: 18487, hash: 'ffd18647a338ceb3d4490dcf75a328325bb280b353c626326279f1092e42a419', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};

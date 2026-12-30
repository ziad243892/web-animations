import { Routes } from '@angular/router';
import { Layout } from './layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'overview' },
      {
        path: 'alerts',
        loadComponent: () => import('./features/alerts/alerts').then((m) => m.Alerts),
      },
      {
        path: 'audio',
        loadComponent: () => import('./features/audio/audio').then((m) => m.Audio),
      },
      {
        path: 'autocomplete',
        loadComponent: () => import('./features/autocomplete/autocomplete').then((m) => m.Autocomplete),
      },
      {
        path: 'avatar',
        loadComponent: () => import('./features/avatar/avatar').then((m) => m.Avatar),
      },
      {
        path: 'badge',
        loadComponent: () => import('./features/badge/badge').then((m) => m.Badge),
      },
      {
        path: 'banner',
        loadComponent: () => import('./features/banner/banner').then((m) => m.Banner),
      },
      {
        path: 'bottom-nav',
        loadComponent: () => import('./features/bottom-nav/bottom-nav').then((m) => m.BottomNav),
      },
      {
        path: 'bottom-sheet',
        loadComponent: () => import('./features/bottom-sheet/bottom-sheet').then((m) => m.BottomSheet),
      },
      {
        path: 'breadcrumbs',
        loadComponent: () => import('./features/breadcrumbs/breadcrumbs').then((m) => m.Breadcrumbs),
      },
      {
        path: 'button-toggle',
        loadComponent: () => import('./features/button-toggle/button-toggle').then((m) => m.ButtonToggle),
      },
      {
        path: 'buttons',
        loadComponent: () => import('./features/buttons/buttons').then((m) => m.Buttons),
      },
      {
        path: 'canvas',
        loadComponent: () => import('./features/canvas/canvas').then((m) => m.Canvas),
      },
      {
        path: 'cards',
        loadComponent: () => import('./features/cards/cards').then((m) => m.Cards),
      },
      {
        path: 'carousel',
        loadComponent: () => import('./features/carousel/carousel').then((m) => m.Carousel),
      },
      {
        path: 'chat',
        loadComponent: () => import('./features/chat/chat').then((m) => m.Chat),
      },
      {
        path: 'chips',
        loadComponent: () => import('./features/chips/chips').then((m) => m.Chips),
      },
      {
        path: 'code',
        loadComponent: () => import('./features/code/code').then((m) => m.Code),
      },
      {
        path: 'color-picker',
        loadComponent: () => import('./features/color-picker/color-picker').then((m) => m.ColorPicker),
      },
      {
        path: 'command-palette',
        loadComponent: () => import('./features/command-palette/command-palette').then((m) => m.CommandPalette),
      },
      {
        path: 'comments',
        loadComponent: () => import('./features/comments/comments').then((m) => m.Comments),
      },
      {
        path: 'context-menu',
        loadComponent: () => import('./features/context-menu/context-menu').then((m) => m.ContextMenu),
      },
      {
        path: 'cookie-banner',
        loadComponent: () => import('./features/cookie-banner/cookie-banner').then((m) => m.CookieBanner),
      },
      {
        path: 'datepicker',
        loadComponent: () => import('./features/datepicker/datepicker').then((m) => m.Datepicker),
      },
      {
        path: 'details',
        loadComponent: () => import('./features/details/details').then((m) => m.Details),
      },
      {
        path: 'dialogs',
        loadComponent: () => import('./features/dialogs/dialogs').then((m) => m.Dialogs),
      },
      {
        path: 'divider',
        loadComponent: () => import('./features/divider/divider').then((m) => m.Divider),
      },
      {
        path: 'dropzone',
        loadComponent: () => import('./features/dropzone/dropzone').then((m) => m.Dropzone),
      },
      {
        path: 'empty-state',
        loadComponent: () => import('./features/empty-state/empty-state').then((m) => m.EmptyState),
      },
      {
        path: 'accordion',
        loadComponent: () => import('./features/accordion/accordion').then((m) => m.Accordion),
      },
      {
        path: 'expansion',
        redirectTo: 'accordion',
        pathMatch: 'full',
      },
      {
        path: 'figure',
        loadComponent: () => import('./features/figure/figure').then((m) => m.Figure),
      },
      {
        path: 'file-upload',
        loadComponent: () => import('./features/file-upload/file-upload').then((m) => m.FileUpload),
      },
      {
        path: 'footer',
        loadComponent: () => import('./features/footer/footer').then((m) => m.Footer),
      },
      {
        path: 'forms',
        loadComponent: () => import('./features/forms/forms').then((m) => m.Forms),
      },
      {
        path: 'grid-list',
        loadComponent: () => import('./features/grid-list/grid-list').then((m) => m.GridList),
      },
      {
        path: 'hero',
        loadComponent: () => import('./features/hero/hero').then((m) => m.Hero),
      },
      {
        path: 'iframe',
        loadComponent: () => import('./features/iframe/iframe').then((m) => m.Iframe),
      },
      {
        path: 'images',
        loadComponent: () => import('./features/images/images').then((m) => m.Images),
      },
      {
        path: 'inputs',
        loadComponent: () => import('./features/inputs/inputs').then((m) => m.Inputs),
      },
      {
        path: 'kanban',
        loadComponent: () => import('./features/kanban/kanban').then((m) => m.Kanban),
      },
      {
        path: 'keyboard',
        loadComponent: () => import('./features/keyboard/keyboard').then((m) => m.Keyboard),
      },
      {
        path: 'lightbox',
        loadComponent: () => import('./features/lightbox/lightbox').then((m) => m.Lightbox),
      },
      {
        path: 'links',
        loadComponent: () => import('./features/links/links').then((m) => m.Links),
      },
      {
        path: 'lists',
        loadComponent: () => import('./features/lists/lists').then((m) => m.Lists),
      },
      {
        path: 'masonry',
        loadComponent: () => import('./features/masonry/masonry').then((m) => m.Masonry),
      },
      {
        path: 'menu',
        loadComponent: () => import('./features/menu/menu').then((m) => m.Menu),
      },
      {
        path: 'meter',
        loadComponent: () => import('./features/meter/meter').then((m) => m.Meter),
      },
      {
        path: 'native-lists',
        loadComponent: () => import('./features/native-lists/native-lists').then((m) => m.NativeLists),
      },
      {
        path: 'otp',
        loadComponent: () => import('./features/otp/otp').then((m) => m.Otp),
      },
      {
        path: 'overview',
        loadComponent: () => import('./features/overview/overview').then((m) => m.Overview),
      },
      {
        path: 'coverage',
        loadComponent: () => import('./features/coverage/coverage').then((m) => m.Coverage),
      },
      {
        path: 'pagination',
        loadComponent: () => import('./features/pagination/pagination').then((m) => m.Pagination),
      },
      {
        path: 'popover',
        loadComponent: () => import('./features/popover/popover').then((m) => m.Popover),
      },
      {
        path: 'pricing',
        loadComponent: () => import('./features/pricing/pricing').then((m) => m.Pricing),
      },
      {
        path: 'progress',
        loadComponent: () => import('./features/progress/progress').then((m) => m.Progress),
      },
      {
        path: 'quotes',
        loadComponent: () => import('./features/quotes/quotes').then((m) => m.Quotes),
      },
      {
        path: 'rating',
        loadComponent: () => import('./features/rating/rating').then((m) => m.Rating),
      },
      {
        path: 'search',
        loadComponent: () => import('./features/search/search').then((m) => m.Search),
      },
      {
        path: 'select',
        loadComponent: () => import('./features/select/select').then((m) => m.Select),
      },
      {
        path: 'semantic',
        loadComponent: () => import('./features/semantic/semantic').then((m) => m.Semantic),
      },
      {
        path: 'skeleton',
        loadComponent: () => import('./features/skeleton/skeleton').then((m) => m.Skeleton),
      },
      {
        path: 'slider',
        loadComponent: () => import('./features/slider/slider').then((m) => m.Slider),
      },
      {
        path: 'snackbar',
        loadComponent: () => import('./features/snackbar/snackbar').then((m) => m.Snackbar),
      },
      {
        path: 'speed-dial',
        loadComponent: () => import('./features/speed-dial/speed-dial').then((m) => m.SpeedDial),
      },
      {
        path: 'split-pane',
        loadComponent: () => import('./features/split-pane/split-pane').then((m) => m.SplitPane),
      },
      {
        path: 'stats',
        loadComponent: () => import('./features/stats/stats').then((m) => m.Stats),
      },
      {
        path: 'stepper',
        loadComponent: () => import('./features/stepper/stepper').then((m) => m.Stepper),
      },
      {
        path: 'svg',
        loadComponent: () => import('./features/svg/svg').then((m) => m.Svg),
      },
      {
        path: 'tables',
        loadComponent: () => import('./features/tables/tables').then((m) => m.Tables),
      },
      {
        path: 'tabs',
        loadComponent: () => import('./features/tabs/tabs').then((m) => m.Tabs),
      },
      {
        path: 'testimonial',
        loadComponent: () => import('./features/testimonial/testimonial').then((m) => m.Testimonial),
      },
      {
        path: 'timeline',
        loadComponent: () => import('./features/timeline/timeline').then((m) => m.Timeline),
      },
      {
        path: 'timepicker',
        loadComponent: () => import('./features/timepicker/timepicker').then((m) => m.Timepicker),
      },
      {
        path: 'toggles',
        loadComponent: () => import('./features/toggles/toggles').then((m) => m.Toggles),
      },
      {
        path: 'tooltip',
        loadComponent: () => import('./features/tooltip/tooltip').then((m) => m.Tooltip),
      },
      {
        path: 'transfer-list',
        loadComponent: () => import('./features/transfer-list/transfer-list').then((m) => m.TransferList),
      },
      {
        path: 'tree',
        loadComponent: () => import('./features/tree/tree').then((m) => m.Tree),
      },
      {
        path: 'typography',
        loadComponent: () => import('./features/typography/typography').then((m) => m.Typography),
      },
      {
        path: 'video',
        loadComponent: () => import('./features/video/video').then((m) => m.Video),
      },
      { path: '**', redirectTo: 'overview' },
    ],
  },
];

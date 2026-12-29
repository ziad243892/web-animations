import { NavGroup, NavItem, NavKind } from '../interfaces/nav-item';

function item(
  path: string,
  label: string,
  icon: string,
  kicker: string,
  lede: string,
  kind: NavKind,
): NavItem {
  return { path, label, icon, kicker, lede, kind };
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Start',
    items: [
      item(
        '/overview',
        'Overview',
        'auto_awesome',
        'Motion lab',
        'A studio for interaction design — pick an element and explore how it can move.',
        'html',
      ),
      item(
        '/coverage',
        'Coverage',
        'speed',
        'Motion lab',
        'Live micro-interaction coverage against the 95% high-traffic target.',
        'html',
      ),
    ],
  },
  {
    label: 'Controls',
    items: [
      item('/buttons', 'Buttons', 'smart_button', 'Controls', 'Press, hover, and focus states that feel instant without looking nervous.', 'material'),
      item('/button-toggle', 'Button toggle', 'view_week', 'Controls', 'Segmented choices that stay in a shared track.', 'material'),
      item('/links', 'Links', 'link', 'Controls', 'Inline and standalone links with underlines, color, and direction cues.', 'html'),
      item('/toggles', 'Toggles', 'toggle_on', 'Controls', 'Switches, checkboxes, and radios that confirm a choice with a short beat.', 'material'),
      item('/rating', 'Rating', 'star', 'Controls', 'Star scores for preference without a full form.', 'html'),
      item('/speed-dial', 'Speed dial', 'add_circle', 'Controls', 'A FAB that fans into related actions.', 'html'),
    ],
  },
  {
    label: 'Inputs',
    items: [
      item('/forms', 'Forms', 'assignment', 'Inputs', 'Full compositions — labels, validation, and submit that stay in sync.', 'material'),
      item('/inputs', 'Inputs', 'edit', 'Inputs', 'Fields that focus, float, and error without jumping the layout.', 'material'),
      item('/select', 'Select', 'arrow_drop_down_circle', 'Inputs', 'Single-choice menus that collapse back to a field.', 'material'),
      item('/autocomplete', 'Autocomplete', 'youtube_searched_for', 'Inputs', 'Type-ahead lists that complete a value as you go.', 'material'),
      item('/datepicker', 'Datepicker', 'calendar_month', 'Inputs', 'Calendar overlay for picking a calendar day.', 'material'),
      item('/timepicker', 'Timepicker', 'schedule', 'Inputs', 'Clock-style or list time selection.', 'material'),
      item('/slider', 'Slider', 'tune', 'Inputs', 'Continuous values along a track, with optional ticks.', 'material'),
      item('/search', 'Search', 'search', 'Inputs', 'Find-in-page field with a clear affordance.', 'html'),
      item('/file-upload', 'File upload', 'upload_file', 'Inputs', 'Native file picker with a styled trigger.', 'html'),
      item('/dropzone', 'Dropzone', 'cloud_upload', 'Inputs', 'Drag-and-drop target for files.', 'html'),
      item('/color-picker', 'Color picker', 'palette', 'Inputs', 'Native color input with a live swatch.', 'html'),
      item('/otp', 'OTP', 'pin', 'Inputs', 'One-time codes split across tight boxes.', 'html'),
    ],
  },
  {
    label: 'Surfaces',
    items: [
      item('/cards', 'Cards', 'layers', 'Surfaces', 'Elevation, hover lift, and content reveal on compact surfaces.', 'material'),
      item('/lists', 'Lists', 'format_list_bulleted', 'Surfaces', 'Rows that select, expand, and reorder with a shared rhythm.', 'material'),
      item('/native-lists', 'Native lists', 'format_list_numbered', 'Surfaces', 'Ordered, unordered, and description lists from HTML.', 'html'),
      item('/tables', 'Tables', 'table_chart', 'Surfaces', 'Dense data that still feels alive — sort, hover, and row emphasis.', 'material'),
      item('/tree', 'Tree', 'account_tree', 'Surfaces', 'Nested nodes that expand without losing place.', 'material'),
      item('/expansion', 'Expansion', 'unfold_more', 'Surfaces', 'Material accordion panels for progressive disclosure.', 'material'),
      item('/details', 'Details', 'expand_circle_down', 'Surfaces', 'Native disclosure widgets with summary triggers.', 'html'),
      item('/tabs', 'Tabs', 'tab', 'Surfaces', 'Peer views that share a header strip.', 'material'),
      item('/stepper', 'Stepper', 'linear_scale', 'Surfaces', 'Guided sequences with a visible path.', 'material'),
      item('/grid-list', 'Grid list', 'grid_view', 'Surfaces', 'Tiled tiles with a fixed track.', 'material'),
      item('/divider', 'Divider', 'horizontal_rule', 'Surfaces', 'Quiet lines that split related groups.', 'material'),
      item('/chips', 'Chips', 'label', 'Surfaces', 'Compact tokens for filters, choices, and removable tags.', 'material'),
    ],
  },
  {
    label: 'Overlays',
    items: [
      item('/dialogs', 'Dialogs', 'web_asset', 'Overlays', 'Enter and exit choreography for overlays that take the stage.', 'material'),
      item('/menu', 'Menu', 'more_vert', 'Overlays', 'Anchored action lists that open on demand.', 'material'),
      item('/tooltip', 'Tooltip', 'info', 'Overlays', 'Short hints that appear on hover or focus.', 'material'),
      item('/snackbar', 'Snackbar', 'notifications', 'Overlays', 'Transient toasts that confirm a completed action.', 'material'),
      item('/bottom-sheet', 'Bottom sheet', 'vertical_align_bottom', 'Overlays', 'Sheets that rise from the bottom edge.', 'material'),
      item('/popover', 'Popover', 'chat_bubble', 'Overlays', 'Rich, persistent panels anchored to a control.', 'html'),
      item('/context-menu', 'Context menu', 'menu', 'Overlays', 'Actions bound to a secondary click.', 'html'),
      item('/lightbox', 'Lightbox', 'zoom_out_map', 'Overlays', 'Media that expands to own the viewport.', 'html'),
    ],
  },
  {
    label: 'Feedback',
    items: [
      item('/progress', 'Progress', 'donut_large', 'Feedback', 'Determinate and indeterminate motion that reports work in progress.', 'material'),
      item('/badge', 'Badge', 'mark_chat_unread', 'Feedback', 'Counts and dots that sit on another control.', 'material'),
      item('/alerts', 'Alerts', 'warning', 'Feedback', 'Inline status messages for success, warn, and error.', 'html'),
      item('/banner', 'Banner', 'campaign', 'Feedback', 'Page-level notices that stay until dismissed.', 'html'),
      item('/skeleton', 'Skeleton', 'texture', 'Feedback', 'Placeholder shapes while content is on its way.', 'html'),
      item('/empty-state', 'Empty state', 'inbox', 'Feedback', 'A calm zero-data screen with a next step.', 'html'),
      item('/meter', 'Meter', 'speed', 'Feedback', 'Native gauge for a value inside a known range.', 'html'),
    ],
  },
  {
    label: 'Navigation',
    items: [
      item('/breadcrumbs', 'Breadcrumbs', 'chevron_right', 'Navigation', 'A path back through the hierarchy.', 'html'),
      item('/pagination', 'Pagination', 'skip_next', 'Navigation', 'Page controls for long collections.', 'material'),
      item('/bottom-nav', 'Bottom nav', 'view_stream', 'Navigation', 'Primary destinations parked on the bottom edge.', 'html'),
    ],
  },
  {
    label: 'Content',
    items: [
      item('/typography', 'Typography', 'text_fields', 'Content', 'Headings, paragraphs, and inline emphasis.', 'html'),
      item('/quotes', 'Quotes', 'format_quote', 'Content', 'Block quotes and pull quotes with a cite.', 'html'),
      item('/code', 'Code', 'code', 'Content', 'Inline code, blocks, and sample output.', 'html'),
      item('/semantic', 'Semantic text', 'format_color_text', 'Content', 'Mark, abbr, time, del, ins, sub, and sup.', 'html'),
      item('/keyboard', 'Keyboard', 'keyboard', 'Content', 'Keycaps for shortcuts and docs.', 'html'),
    ],
  },
  {
    label: 'Media',
    items: [
      item('/images', 'Images', 'image', 'Media', 'Responsive pictures with alt text and frames.', 'html'),
      item('/figure', 'Figure', 'photo', 'Media', 'Media plus a caption as a single unit.', 'html'),
      item('/video', 'Video', 'movie', 'Media', 'Playback surface with native controls.', 'html'),
      item('/audio', 'Audio', 'headphones', 'Media', 'Sound with a compact control bar.', 'html'),
      item('/avatar', 'Avatar', 'account_circle', 'Media', 'Face stacks and initials for people.', 'html'),
      item('/svg', 'SVG', 'gesture', 'Media', 'Inline vector marks that follow the theme.', 'html'),
      item('/canvas', 'Canvas', 'brush', 'Media', 'A drawing surface driven by script.', 'html'),
      item('/iframe', 'Iframe', 'web', 'Media', 'A framed nested browsing context.', 'html'),
    ],
  },
  {
    label: 'Patterns',
    items: [
      item('/hero', 'Hero', 'landscape', 'Patterns', 'A landing band with a title and a primary action.', 'html'),
      item('/footer', 'Footer', 'horizontal_split', 'Patterns', 'Site closing with links and a quiet legal line.', 'html'),
      item('/stats', 'Stats', 'insights', 'Patterns', 'KPI tiles for a number, label, and delta.', 'html'),
      item('/pricing', 'Pricing', 'sell', 'Patterns', 'Plan cards that compare a small set of offers.', 'html'),
      item('/testimonial', 'Testimonial', 'record_voice_over', 'Patterns', 'A quote, name, and role in one block.', 'html'),
      item('/timeline', 'Timeline', 'timeline', 'Patterns', 'Events on a vertical spine.', 'html'),
      item('/carousel', 'Carousel', 'view_carousel', 'Patterns', 'A sliding strip of peer panels.', 'html'),
      item('/chat', 'Chat', 'forum', 'Patterns', 'Bubbles for a two-sided conversation.', 'html'),
      item('/comments', 'Comments', 'comment', 'Patterns', 'Threaded remarks under a piece of content.', 'html'),
      item('/cookie-banner', 'Cookie banner', 'privacy_tip', 'Patterns', 'Consent bar parked on the edge of the page.', 'html'),
      item('/command-palette', 'Command palette', 'terminal', 'Patterns', 'Keyboard-first search for actions.', 'html'),
      item('/split-pane', 'Split pane', 'vertical_split', 'Patterns', 'Two panes with a draggable gutter.', 'html'),
      item('/masonry', 'Masonry', 'dashboard_customize', 'Patterns', 'Staggered cards that pack a column grid.', 'html'),
      item('/kanban', 'Kanban', 'view_column', 'Patterns', 'Columns of cards for a simple board.', 'html'),
      item('/transfer-list', 'Transfer list', 'swap_horiz', 'Patterns', 'Move items between two collections.', 'html'),
    ],
  },
];

export const ALL_NAV_ITEMS: NavItem[] = NAV_GROUPS.flatMap((group) => group.items);

export function findNavItemByUrl(url: string): NavItem | undefined {
  const path = url.split(/[?#]/)[0];
  return ALL_NAV_ITEMS.find((item) => item.path === path);
}

export function toFeatureClassName(path: string): string {
  return path
    .replace(/^\//, '')
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

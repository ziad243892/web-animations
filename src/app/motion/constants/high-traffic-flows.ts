export interface HighTrafficFlow {
  path: string;
  label: string;
  reason: string;
}

export const HIGH_TRAFFIC_FLOWS: HighTrafficFlow[] = [
  { path: '/overview', label: 'Overview', reason: 'Primary entry and destination cards' },
  { path: '/buttons', label: 'Buttons', reason: 'Press, hover, and disabled actions' },
  { path: '/links', label: 'Links', reason: 'Inline and standalone navigation' },
  { path: '/forms', label: 'Forms', reason: 'Fields, validation, and submit' },
  { path: '/inputs', label: 'Inputs', reason: 'Focus and value entry' },
  { path: '/toggles', label: 'Toggles', reason: 'Binary and exclusive choices' },
  { path: '/search', label: 'Search', reason: 'Find-in-page field' },
  { path: '/file-upload', label: 'File upload', reason: 'Native picker and confirmation' },
  { path: '/dropzone', label: 'Dropzone', reason: 'Drag, drop, and file receipt' },
  { path: '/dialogs', label: 'Dialogs', reason: 'Overlay open and close' },
  { path: '/select', label: 'Select', reason: 'Single-choice menus' },
  { path: '/coverage', label: 'Coverage', reason: 'Live micro-interaction audit' },
];

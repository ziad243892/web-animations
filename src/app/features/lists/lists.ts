import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-lists',
  imports: [StudioPage, MatListModule, MatIconModule],
  templateUrl: './lists.html',
  styleUrl: './lists.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Lists {
  readonly rows = [
    { icon: 'bolt', title: 'Snap', copy: 'Short, decisive state change' },
    { icon: 'waves', title: 'Flow', copy: 'Shared-axis move between related views' },
    { icon: 'blur_on', title: 'Soft', copy: 'Fade used when hierarchy does not shift' },
  ];
}

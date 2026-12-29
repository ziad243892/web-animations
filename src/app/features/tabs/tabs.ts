import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-tabs',
  imports: [StudioPage, MatTabsModule],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tabs {}

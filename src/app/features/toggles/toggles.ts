import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-toggles',
  imports: [StudioPage, FormsModule, MatCheckboxModule, MatRadioModule, MatSlideToggleModule],
  templateUrl: './toggles.html',
  styleUrl: './toggles.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Toggles {
  readonly alerts = signal(true);
  readonly digest = signal(false);
  readonly density = signal('comfortable');
}

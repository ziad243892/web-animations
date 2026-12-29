import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-buttons',
  imports: [StudioPage, MatButtonModule, MatIconModule],
  templateUrl: './buttons.html',
  styleUrl: './buttons.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Buttons {}

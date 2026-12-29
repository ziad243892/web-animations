import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-transfer-list',
  imports: [StudioPage],
  templateUrl: './transfer-list.html',
  styleUrl: './transfer-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransferList {}

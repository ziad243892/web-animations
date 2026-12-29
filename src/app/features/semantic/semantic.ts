import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-semantic',
  imports: [StudioPage],
  templateUrl: './semantic.html',
  styleUrl: './semantic.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Semantic {}

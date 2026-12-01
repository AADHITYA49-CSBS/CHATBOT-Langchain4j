import { Component } from '@angular/core';
import { ChatComponent } from './chat.component';

@Component({
  selector: 'lc-root',
  standalone: true,
  imports: [ChatComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'langchain4j-frontend';
}
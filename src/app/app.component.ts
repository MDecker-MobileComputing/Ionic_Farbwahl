import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  protected readonly appPages = [
    { title: 'Home'               , url: '/home'  , icon: 'home'    },
    { title: 'Favoriten'          , url: '/seite2', icon: 'heart'   },
    { title: 'Double Range'       , url: '/seite3', icon: 'options' }
  ];
}

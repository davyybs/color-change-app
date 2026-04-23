import { Component } from '@angular/core';
import { IonCard, IonCardHeader, IonButton, IonCardSubtitle, IonTitle, IonContent } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, IonTitle, IonCard, IonCardHeader, IonButton, IonCardSubtitle, RouterLink],
})
export class HomePage {
  constructor() {}
}

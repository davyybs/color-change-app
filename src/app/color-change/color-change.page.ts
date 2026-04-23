import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonRange, IonCard, IonLabel, IonIcon } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-color-change',
  templateUrl: './color-change.page.html',
  styleUrls: ['./color-change.page.scss'],
  standalone: true,
  imports: [IonCard, IonRange, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, RouterLink, IonIcon]
})
export class ColorChangePage implements OnInit {

  constructor() {
    addIcons({
      arrowBackOutline
    });
  }

  btnColor: string = "#773DFF";
  background: string = "#11111A";

  changeButtonColor(r: any, g: any, b: any) {
    this.btnColor = `rgb(${r}, ${g}, ${b})`;
  }

  changeBackgroundColor(r: any, g: any, b: any) {
    this.background = `rgb(${r}, ${g}, ${b})`;
  }

  ngOnInit(): void {}
}

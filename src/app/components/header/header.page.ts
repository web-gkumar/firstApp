import { Component, OnInit } from '@angular/core';
import { IonTitle, IonToolbar, IonButton, IonButtons, IonIcon, IonMenuButton, IonHeader } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { personCircle, search, notificationsCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-header',
  templateUrl: './header.page.html',
  styleUrls: ['./header.page.scss'],
  imports: [IonTitle, IonToolbar, IonButton, IonIcon, IonButtons, IonMenuButton, IonHeader],
})
export class HeaderPage implements OnInit {
  constructor() {
    addIcons({ personCircle, search, notificationsCircleOutline });
  }

  ngOnInit() {}
}

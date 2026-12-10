import { Component, OnInit } from '@angular/core';
import { IonButton, IonButtons, IonIcon, IonLabel, IonToolbar, IonItem, IonItemDivider, IonItemGroup } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { people, powerOutline } from 'ionicons/icons';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.page.html',
  styleUrls: ['./sidenav.page.scss'],
  imports: [IonLabel, IonToolbar,IonButton,IonIcon, IonButtons, IonItem, IonItemDivider, IonItemGroup],
})
export class SidenavPage implements OnInit {
  constructor() {
    addIcons({ people, powerOutline });
  }

  ngOnInit() {}
}

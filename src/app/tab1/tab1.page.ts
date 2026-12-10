import { Component } from '@angular/core';
import { IonCol, IonContent, IonGrid, IonRow, IonIcon, IonLabel, IonTitle, IonMenu } from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { addIcons } from 'ionicons';
import { people, easelOutline, bagHandleOutline, boatOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [HeaderPage, SearchPage, SidenavPage, IonContent, IonCol, IonGrid, IonRow, IonIcon, IonLabel, IonTitle, IonMenu],
})
export class Tab1Page {
  constructor() {
    addIcons({ people, easelOutline, bagHandleOutline, boatOutline });
  }
}

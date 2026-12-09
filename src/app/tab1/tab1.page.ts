import { Component } from '@angular/core';
import { IonCol, IonContent, IonGrid, IonRow } from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [HeaderPage, SearchPage, IonContent, IonCol, IonGrid, IonRow],
})
export class Tab1Page {
  constructor() {}
}

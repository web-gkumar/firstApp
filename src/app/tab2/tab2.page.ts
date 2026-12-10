import { Component } from '@angular/core';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import {IonContent, IonMenu } from '@ionic/angular';



@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [HeaderPage, SearchPage, SidenavPage, IonContent, IonMenu],
})
export class Tab2Page {
  constructor() {}


}

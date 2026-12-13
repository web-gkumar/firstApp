import { Component } from '@angular/core';
import { IonContent, IonMenu} from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { HometotalcardPage } from '../components/hometotalcard/hometotalcard.page';
import { ProductlistPage } from '../components/productlist/productlist.page';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [HeaderPage, SearchPage, SidenavPage, HometotalcardPage, ProductlistPage, IonMenu, IonContent],
})
export class Tab1Page {
  cropTitle = 'Recently Available Crops';

  constructor() {
  }
}

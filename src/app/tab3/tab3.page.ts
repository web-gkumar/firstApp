import { Component } from '@angular/core';
import { IonContent, IonMenu} from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { ProductlistPage } from '../components/productlist/productlist.page';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [HeaderPage, SearchPage, SidenavPage, ProductlistPage, IonMenu, IonContent],
})
export class Tab3Page {
  title = 'Recently Seller List';
  constructor() {}
}

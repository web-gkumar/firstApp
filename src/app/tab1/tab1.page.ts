import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { IonContent, IonMenu } from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [HeaderPage, SearchPage, SidenavPage, IonMenu, IonContent],
})
export class Tab1Page {
  selectedCategory = '';
  cropTitle = 'All Recently Crops';
  crops = [
    { name: 'Tomato', image: 'assets/favicon.png'},
    { name: 'Potato', image: 'assets/favicon.png'},
    { name: 'Onion', image: 'assets/favicon.png'},
    { name: 'Cauliflower', image: 'assets/favicon.png'},
    { name: 'Brinjal', image: 'assets/favicon.png'},
    { name: 'Muli', image: 'assets/favicon.png'},
    { name: 'Cabbage', image: 'assets/favicon.png'},
    { name: 'Better guide', image: 'assets/favicon.png'},
    { name: 'Fruits', image: 'assets/favicon.png'},
  ];

  constructor() {}





}

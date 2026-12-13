import { Component, OnInit } from '@angular/core';
import { IonContent, IonMenu} from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { IonCol, IonGrid, IonRow, IonAvatar, IonLabel } from '@ionic/angular';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  imports: [HeaderPage, SearchPage, SidenavPage, IonMenu, IonContent, IonCol, IonGrid, IonRow, IonAvatar, IonLabel],
})
export class Tab4Page implements OnInit {

  catlist = [
    { name: 'Gobhi', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Tomato', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Wheat', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Potato', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Onion', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Carrot', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Cabbage', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Brinjal', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Capsicum', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Cauliflower', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Spinach', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Lettuce', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { name: 'Radish', image: 'https://ionicframework.com/docs/img/demos/avatar.svg' }

  ]
  constructor() {}

  ngOnInit() {}
}

import { Component, OnInit } from '@angular/core';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import {IonContent, IonMenu } from '@ionic/angular';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  imports: [HeaderPage, SearchPage, SidenavPage, IonContent, IonMenu],
})
export class Tab4Page implements OnInit {
  constructor() {}

  ngOnInit() {}
}

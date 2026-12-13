import { Component, OnInit } from '@angular/core';
import { HeaderPage } from '../components/header/header.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import {IonContent, IonMenu } from '@ionic/angular';

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
  imports: [HeaderPage, SidenavPage, IonContent, IonMenu],
})
export class Tab5Page implements OnInit {
  constructor() {}

  ngOnInit() {}
}

import { Component, OnInit } from '@angular/core';
import { HeaderPage } from '../components/header/header.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import {IonContent, IonMenu, IonIcon, IonButton } from '@ionic/angular';
import { SocialLogin } from '@capgo/capacitor-social-login';

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
  imports: [HeaderPage, SidenavPage, IonContent, IonMenu, IonIcon, IonButton],
})
export class Tab5Page implements OnInit {
  constructor() {}

  ngOnInit() {}

  async googleLogin() {
  try {
    const response = await SocialLogin.login({
      provider: 'google',
      options: {}
    });
    console.log('Google User:', response.result);
  } catch (error) {
    console.error('Google Login Error:', error);
  }
}

}

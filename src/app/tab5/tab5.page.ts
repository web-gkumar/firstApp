import { Component, OnInit, ViewChild } from '@angular/core';
import { OverlayEventDetail } from '@ionic/core';
import { HeaderPage } from '../components/header/header.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { IonItem, IonAvatar, IonContent, IonMenu, IonIcon, IonButton, IonInput, IonLabel, IonButtons, IonToolbar, IonHeader, IonModal} from '@ionic/angular';
import { SocialLogin } from '@capgo/capacitor-social-login';
import { FormsModule } from '@angular/forms';
import { cameraOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
  imports: [IonItem, IonButtons,IonToolbar, IonHeader, IonModal, IonAvatar, HeaderPage, SidenavPage, IonContent, IonMenu, IonIcon, IonButton, IonInput, IonLabel, FormsModule],
})
export class Tab5Page implements OnInit {

  @ViewChild(IonModal) modal!: IonModal;
  islogin = false;
  message = 'This modal example uses triggers to automatically open a modal when the button is clicked.';
  name:any = 'Gautam Kumar'
  role:any = 'Farmer'
  phone:any = '+91 9716606378'
  email:any = 'kgautam431@gmail.com'
  address:any = 'Bihar, India'

  
  constructor(){
    addIcons({
      cameraOutline
    });
  }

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

  cancel() {
    this.modal.dismiss(null, 'cancel');
  }

  confirm() {
    this.modal.dismiss({ name: this.name, email: this.email, phone: this.phone }, 'confirm');
  }

  onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
    if (event.detail.role === 'confirm') {
      this.message = `Hello, ${event.detail.data}!`;
    }
  }


}

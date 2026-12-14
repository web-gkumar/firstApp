import { Component, OnInit } from '@angular/core';
import { HeaderPage } from '../components/header/header.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { IonContent, IonMenu, IonIcon, IonButton, IonInput, IonLabel, ToastController } from '@ionic/angular';
import { SocialLogin } from '@capgo/capacitor-social-login';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { callOutline, cameraOutline, cardOutline, cartOutline, checkmarkOutline, chevronForwardOutline, clipboardOutline, closeOutline, createOutline, cubeOutline, gridOutline, headsetOutline, heartOutline, helpCircleOutline, homeOutline, leafOutline, locationOutline, logOutOutline, mailOutline, personOutline, settingsOutline, shieldCheckmarkOutline, star } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
  imports: [HeaderPage, SidenavPage, IonContent, IonMenu, IonIcon, IonButton, IonInput, IonLabel, FormsModule],
})
export class Tab5Page implements OnInit {

  islogin = false;

  isEditing = false;

  profile:any = {
    name: 'Gautam Kumar',
    role: 'Farmer',
    phone: '+91 9716606378',
    email: 'kgautam431@gmail.com',
    address: 'Bihar, India',
    avatar: 'assets/images/farmer-avatar.png'
  };

  editProfile:any = { ...this.profile };

  stats = [
    {
      icon: 'cube-outline',
      value: 12,
      label: 'Products'
    },
    {
      icon: 'cart-outline',
      value: 48,
      label: 'Orders'
    },
    {
      icon: 'star',
      value: 4.8,
      label: 'Rating'
    }
  ];

  marketplaceItems = [
    {
      icon: 'leaf-outline',
      label: 'My Products',
      route: '/my-products'
    },
    {
      icon: 'cart-outline',
      label: 'My Orders',
      route: '/my-orders'
    },
    {
      icon: 'heart-outline',
      label: 'Wishlist',
      route: '/wishlist'
    },
    {
      icon: 'card-outline',
      label: 'Payments',
      route: '/payments'
    }
  ];

  accountItems = [
    {
      icon: 'settings-outline',
      label: 'Settings',
      route: '/settings'
    },
    {
      icon: 'help-circle-outline',
      label: 'Help & Support',
      route: '/support'
    },
    {
      icon: 'shield-checkmark-outline',
      label: 'Privacy Policy',
      route: '/privacy-policy'
    }
  ];

  constructor(
    private router: Router,
    private toastController: ToastController
  ) {
    addIcons({
      settingsOutline,
      personOutline,
      callOutline,
      mailOutline,
      locationOutline,
      leafOutline,
      cartOutline,
      heartOutline,
      cardOutline,
      headsetOutline,
      helpCircleOutline,
      shieldCheckmarkOutline,
      logOutOutline,
      homeOutline,
      gridOutline,
      clipboardOutline,
      chevronForwardOutline,
      cameraOutline,
      createOutline,
      cubeOutline,
      star,
      closeOutline,
      checkmarkOutline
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



openEditProfile() {
    this.editProfile = { ...this.profile };
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
  }

  async saveProfile() {

    if (
      !this.editProfile.name.trim() ||
      !this.editProfile.phone.trim() ||
      !this.editProfile.email.trim()
    ) {
      const toast = await this.toastController.create({
        message: 'Please fill all required fields',
        duration: 2000,
        color: 'warning',
        position: 'bottom'
      });

      await toast.present();
      return;
    }

    this.profile = { ...this.editProfile };
    this.isEditing = false;

    // TODO: Save profile using your backend API.

    const toast = await this.toastController.create({
      message: 'Profile updated successfully!',
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });

    await toast.present();
  }

  openPage(route: string) {
    this.router.navigateByUrl(route);
  }

  openSettings() {
    this.openPage('/settings');
  }

  async logout() {

    const toast = await this.toastController.create({
      message: 'Please connect your authentication logout service.',
      duration: 2500,
      color: 'warning',
      position: 'bottom'
    });

    await toast.present();

    // TODO: Call your authentication service here.
    // After successful logout:
    // this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  goHome() {
    this.openPage('/home');
  }

  goCategories() {
    this.openPage('/categories');
  }

  goOrders() {
    this.openPage('/my-orders');
  }


}

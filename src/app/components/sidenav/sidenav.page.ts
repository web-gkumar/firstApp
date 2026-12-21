import { Component, OnInit } from '@angular/core';
import { Auth } from '../../shared/services/auth'
import { IonHeader, IonButton, IonButtons, IonIcon, IonLabel, IonToolbar, IonItem, IonItemDivider, IonItemGroup } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { people, powerOutline } from 'ionicons/icons';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.page.html',
  styleUrls: ['./sidenav.page.scss'],
  imports: [IonHeader, IonLabel, IonToolbar,IonButton,IonIcon, IonButtons, IonItem, IonItemDivider, IonItemGroup],
})
export class SidenavPage implements OnInit {
  constructor( private authService: Auth) {
    addIcons({ people, powerOutline });
  }

  ngOnInit() {}

  logout(){
    this.authService.logout();
  }
}

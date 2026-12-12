import { Component } from '@angular/core';
import { IonCol, IonContent, IonGrid, IonRow, IonIcon, IonLabel, IonTitle, IonMenu, IonItem, IonList, IonAvatar, IonItemOption, IonItemOptions, IonItemSliding} from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { addIcons } from 'ionicons';
import { people, easelOutline, bagHandleOutline, boatOutline,  chevronForward, listCircle, callOutline, shareSocialOutline, informationCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [HeaderPage, SearchPage, SidenavPage, IonContent, IonCol, IonGrid, IonRow, IonIcon, IonLabel, IonTitle, IonMenu, IonItem, IonList, IonAvatar, IonItemOption, IonItemOptions, IonItemSliding],
})
export class Tab1Page {

  totalsize:any [] = [
    { 'bgColor': 'primary', 'icon': 'people', 'title': 'total users', 'value': 1000 },
    { 'bgColor': 'secondary', 'icon': 'easelOutline', 'title': 'total projects', 'value': 1000 },
    { 'bgColor': 'tertiary', 'icon': 'bagHandleOutline', 'title': 'total orders', 'value': 1000 },
    { 'bgColor': 'success', 'icon': 'boatOutline', 'title': 'total revenue', 'value': 1000 }
  ]

  userlist:any [] = [
    { 'name': 'John Doe', 'phone': '123-456-7890', 'stock': 'Available', 'crop': 'Wheat (Gehu)', 'username': 'johndoe', 'status' :'buyer', 'location': 'Samastipur, Bihar 848101', 'quantity': '500 Quintal', 'price': '₹5000/Quintal' },
    { 'name': 'Jane Smith', 'phone': '987-654-3210', 'stock': 'Out of Stock', 'crop': 'Rice (Chawal)', 'username': 'janesmith', 'status' :'seller', 'location': 'Patna, Bihar 800001', 'quantity': '200 Quintal', 'price': '₹4000/Quintal' },
    { 'name': 'Michael Johnson', 'phone': '555-123-4567', 'stock': 'Available', 'crop': 'Maize (Makka)', 'username': 'michaeljohnson', 'status' :'buyer', 'location': 'Gaya, Bihar 823001', 'quantity': '300 Quintal', 'price': '₹3500/Quintal' },
    { 'name': 'Emily Davis', 'phone': '111-222-3333', 'stock': 'Out of Stock', 'crop': 'Barley (Jau)', 'username': 'emilydavis', 'status' :'seller', 'location': 'Bhagalpur, Bihar 812001', 'quantity': '150 Quintal', 'price': '₹5500/Quintal' },
    { 'name': 'David Wilson', 'phone': '444-555-6666', 'stock': 'Available', 'crop': 'Sorghum (Jowar)', 'username': 'davidwilson', 'status' :'buyer', 'location': 'Muzaffarpur, Bihar 842001', 'quantity': '400 Quintal', 'price': '₹3000/Quintal' },
    { 'name': 'Sophia Brown', 'phone': '777-888-9999', 'stock': 'Out of Stock', 'crop': 'Millet (Bajra)', 'username': 'sophiabrown', 'status' :'seller', 'location': 'Darbhanga, Bihar 846001', 'quantity': '250 Quintal', 'price': '₹4500/Quintal' }

  ]


  constructor() {
    addIcons({ people, easelOutline, bagHandleOutline, boatOutline, chevronForward, listCircle, callOutline, shareSocialOutline, informationCircleOutline });
  }
}

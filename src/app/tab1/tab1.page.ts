import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AlertController, IonContent, IonMenu, IonCol, IonGrid, IonRow, IonModal } from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { addIcons } from 'ionicons';
import { home, leaf, people, gridOutline, settingsOutline, personOutline, searchOutline, notificationsOutline, personCircleOutline, locationOutline, leafOutline, nutritionOutline, flowerOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [HeaderPage, SearchPage, SidenavPage, IonMenu, IonContent, IonCol, IonGrid, IonRow, IonModal],
})
export class Tab1Page {
  searchText = '';
  selectedCategory:any = 'All';
  cropTitle = 'All Recently Crops';

  
  categories = [
    { name: 'All', icon: 'grid-outline' },
    { name: 'Vegetables', icon: 'leaf-outline' },
    { name: 'Fruits', icon: 'nutrition-outline' },
    { name: 'Grains', icon: 'flower-outline' },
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

  products:any = [
    {
      id: 1,
      name: 'Tomatoes',
      hindiName: 'टमाटर',
      price: 28,
      unit: 'kg',
      location: 'Nashik, Maharashtra',
      stock: 500,
      image: '/assets/img/tomato.jpg',
      category: 'Vegetables'
    },
    {
      id: 2,
      name: 'Potatoes',
      hindiName: 'आलू',
      price: 22,
      unit: 'kg',
      location: 'Agra, UP',
      stock: 1200,
      image: '/assets/img/potato.jpg',
      category: 'Vegetables'
    },
    {
      id: 3,
      name: 'Onions',
      hindiName: 'प्याज',
      price: 35,
      unit: 'kg',
      location: 'Pune, MH',
      stock: 800,
      image: '/assets/img/onion.jpg',
      category: 'Vegetables'
    },
    {
      id: 4,
      name: 'Green Chillies',
      hindiName: 'हरी मिर्च',
      price: 55,
      unit: 'kg',
      location: 'Jaipur, RJ',
      stock: 250,
      image: '/assets/img/chili.jpg',
      category: 'Vegetables'
    },
    {
      id: 5,
      name: 'Cauliflower',
      hindiName: 'फूलगोभी',
      price: 42,
      unit: 'kg',
      location: 'Sonipat, HR',
      stock: 400,
      image: 'assets/img/califlower.jpg',
      category: 'Vegetables'
    }
  ];

  constructor(private alertController: AlertController) {
    addIcons({ searchOutline, notificationsOutline, personCircleOutline, locationOutline, leafOutline, nutritionOutline, flowerOutline });
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }


selectedProduct: any = null;

isProductModalOpen = false;

openProductModal(product: any) {
  this.selectedProduct = product;
  this.isProductModalOpen = true;
}

closeProductModal() {
  this.isProductModalOpen = false;
  this.selectedProduct = null;
}


}

import { Component, OnInit } from '@angular/core';
import { HeaderPage } from '../components/header/header.page';
import { SearchPage } from '../components/search/search.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { IonContent, IonMenu, IonCol, IonGrid, IonRow, IonAvatar, IonCard, IonCardTitle } from '@ionic/angular';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  imports: [HeaderPage, SearchPage, SidenavPage, IonMenu, IonContent, IonCol, IonGrid, IonRow, IonAvatar, IonCard, IonCardTitle],
})
export class Tab4Page implements OnInit {

  categories = [
  {
    _id: '1',
    name: 'All',
    image: '/assets/category/all.jpg'
  },
  {
    _id: '2',
    name: 'Fruits',
    image: '/assets/category/fruits.jpg'
  },
  {
    _id: '3',
    name: 'Vegetables',
    image: '/assets/category/vegetables.jpg'
  },
  {
    _id: '4',
    name: 'Grains',
    image: '/assets/category/grains.jpg'
  },
  {
    _id: '5',
    name: 'Masala',
    image: '/assets/category/masala.jpg'
  },
  {
    _id: '6',
    name: 'Pulses',
    image: '/assets/category/pulses.jpg'
  },
  {
    _id: '7',
    name: 'Oil',
    image: '/assets/category/oil.jpg'
  }
];

products = [

  // Fruits
  {
    _id: '101',
    name: 'Apple',
    categoryId: '2',
    image: '/assets/products/apple.jpg'
  },
  {
    _id: '102',
    name: 'Mango',
    categoryId: '2',
    image: '/assets/products/mango.jpg'
  },
  {
    _id: '103',
    name: 'Banana',
    categoryId: '2',
    image: '/assets/products/banana.jpg'
  },

  // Vegetables
  {
    _id: '104',
    name: 'Gobhi',
    categoryId: '3',
    image: '/assets/products/califlower.jpg'
  },
  {
    _id: '105',
    name: 'Tomato',
    categoryId: '3',
    image: '/assets/products/tomato.jpg'
  },
  {
    _id: '106',
    name: 'Potato',
    categoryId: '3',
    image: '/assets/products/potato.jpg'
  },
  {
    _id: '107',
    name: 'Onion',
    categoryId: '3',
    image: '/assets/products/onion.jpg'
  },

  // Grains
  {
    _id: '108',
    name: 'Wheat',
    categoryId: '4',
    image: '/assets/products/wheat.jpg'
  },
  {
    _id: '109',
    name: 'Rice',
    categoryId: '4',
    image: '/assets/products/rice.jpg'
  },

  // Masala
  {
    _id: '110',
    name: 'Turmeric',
    categoryId: '5',
    image: '/assets/products/turmeric.jpg'
  },
  {
    _id: '111',
    name: 'Chilli Powder',
    categoryId: '5',
    image: '/assets/products/chilli.jpg'
  }
];

selectedCategory = '1';
filteredProducts: any[] = [];


  constructor() {}

  ngOnInit() {
    this.filteredProducts = this.products;
  }


selectCategory(categoryId: string) {
  this.selectedCategory = categoryId;
  if (categoryId === '1') {
    this.filteredProducts = this.products;
  } else {
    this.filteredProducts = this.products.filter(
      product => product.categoryId === categoryId
    );
  }

}


}

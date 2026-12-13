import { Component, OnInit } from '@angular/core';
import { IonCol, IonGrid, IonRow, IonIcon, IonLabel, IonTitle} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { people, easelOutline, bagHandleOutline, boatOutline,  chevronForward, listCircle, callOutline, shareSocialOutline, informationCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-hometotalcard',
  templateUrl: './hometotalcard.page.html',
  styleUrls: ['./hometotalcard.page.scss'],
  imports: [IonCol, IonGrid, IonRow, IonIcon, IonLabel, IonTitle],
})
export class HometotalcardPage implements OnInit {

  totalsize:any [] = [
    { 'bgColor': 'primary', 'icon': 'people', 'title': 'total users', 'value': 1000 },
    { 'bgColor': 'secondary', 'icon': 'easelOutline', 'title': 'total projects', 'value': 1000 },
    { 'bgColor': 'tertiary', 'icon': 'bagHandleOutline', 'title': 'total orders', 'value': 1000 },
    { 'bgColor': 'success', 'icon': 'boatOutline', 'title': 'total revenue', 'value': 1000 }
  ]
  constructor() {
      addIcons({ people, easelOutline, bagHandleOutline, boatOutline, chevronForward, listCircle, callOutline, shareSocialOutline, informationCircleOutline });
    }

  ngOnInit() {}
}

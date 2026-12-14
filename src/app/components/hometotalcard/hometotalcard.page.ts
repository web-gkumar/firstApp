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
    { 'bgColor': 'primary', 'icon': 'people', 'title': 'Total Farmers', 'value': 1000 },
    { 'bgColor': 'secondary', 'icon': 'easelOutline', 'title': 'Total Buyers', 'value': 1000 },
    { 'bgColor': 'tertiary', 'icon': 'bagHandleOutline', 'title': 'Available Crops', 'value': 1000 },
    { 'bgColor': 'success', 'icon': 'boatOutline', 'title': 'Active Requirements', 'value': 1000 }
  ]
  constructor() {
      addIcons({ people, easelOutline, bagHandleOutline, boatOutline, chevronForward, listCircle, callOutline, shareSocialOutline, informationCircleOutline });
    }

  ngOnInit() {}
}

import { Component, OnInit, OnDestroy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IonContent, IonMenu, IonHeader, IonToolbar, IonTitle, IonFooter, IonItem, IonInput, IonButton, IonIcon, IonList, IonLabel, IonButtons, IonAvatar } from '@ionic/angular';
import { HeaderPage } from '../components/header/header.page';
import { SidenavPage } from '../components/sidenav/sidenav.page';
import { Crud } from '../shared/services/crud';
import { addIcons } from 'ionicons';
import { sendOutline, arrowBackOutline, chatbubblesOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [CommonModule, FormsModule, HeaderPage, SidenavPage, IonMenu, IonContent, IonHeader, IonToolbar, IonTitle, IonFooter, IonItem, IonInput, IonButton, IonIcon, IonList, IonLabel, IonButtons, IonAvatar],
})
export class Tab3Page implements OnInit, OnDestroy {
  @ViewChild(IonContent) content!: IonContent;

  currentUser: any = null;
  chatList: any[] = []; // सभी लोगों की लिस्ट (Inbox)

  // एक्टिव चैट बॉक्स के लिए
  receiverId: string = '';
  receiverName: string = '';
  productName: string = '';
  newMessage: string = '';
  messages: any[] = [];
  pollingInterval: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private crud: Crud,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ sendOutline, arrowBackOutline, chatbubblesOutline });
  }

  ngOnInit() {
    this.currentUser = JSON.parse(localStorage.getItem('user') || '{}');

    this.route.queryParams.subscribe((params) => {
      if (params['receiverId']) {
        this.openChat(params['receiverId'], params['receiverName'], params['productName']);
      } else {
        this.loadChatList();
      }
    });
  }

  ionViewWillEnter() {
    this.currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (!this.receiverId) {
      this.loadChatList();
    }
  }

  ngOnDestroy() {
    this.stopPolling();
  }

  // 1. Inbox लिस्ट लाना
  loadChatList() {
    this.stopPolling();
    this.crud.getChatList().subscribe({
      next: (res: any) => {
        if (res.success) {
          this.chatList = res.data || [];
          this.cdr.detectChanges();
        }
      },
      error: (err) => console.error('Chat list error:', err)
    });
  }

  // 2. किसी यूज़र के साथ चैट खोलना
  openChat(partnerId: string, partnerName: string, productName: string = '') {
    this.receiverId = partnerId;
    this.receiverName = partnerName || 'User';
    this.productName = productName || '';
    this.fetchMessages(true);

    // हर 4 सेकंड में नए मैसेज चेक करें
    this.stopPolling();
    this.pollingInterval = setInterval(() => {
      this.fetchMessages(false);
    }, 4000);
  }

  fetchMessages(scrollToBottom: boolean) {
    if (!this.receiverId) return;
    this.crud.getConversation(this.receiverId).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.messages = res.data || [];
          this.cdr.detectChanges();
          if (scrollToBottom) {
            setTimeout(() => this.content?.scrollToBottom(200), 100);
          }
        }
      }
    });
  }

  // 3. नया मैसेज MongoDB में भेजना
  sendMessage() {
    if (!this.newMessage.trim() || !this.receiverId) return;

    const payload = {
      receiverId: this.receiverId,
      receiverName: this.receiverName,
      senderName: this.currentUser?.name || 'AgroMart User',
      productName: this.productName,
      text: this.newMessage.trim()
    };

    const tempText = this.newMessage;
    this.newMessage = '';

    this.crud.sendMessage(payload).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.messages.push(res.data);
          this.cdr.detectChanges();
          setTimeout(() => this.content?.scrollToBottom(200), 100);
        }
      },
      error: () => {
        this.newMessage = tempText; // एरर आने पर टेक्स्ट वापस रख दें
      }
    });
  }

  // चैट से वापस Inbox में जाना
  backToInbox() {
    this.stopPolling();
    this.receiverId = '';
    this.receiverName = '';
    this.messages = [];
    this.router.navigate([], { queryParams: {} });
    this.loadChatList();
  }

  stopPolling() {
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
      this.pollingInterval = null;
    }
  }
}

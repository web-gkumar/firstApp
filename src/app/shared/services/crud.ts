import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Crud {
  private apiUrl = environment.baseUrl;
  private cachedCatalog: any = null;
  public searchQuery$ = new BehaviorSubject<string>('');

  constructor(private http: HttpClient, private router: Router) {}

  setSearchQuery(query: string) {
    this.searchQuery$.next(query.trim().toLowerCase());
  }

  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({Authorization: `Bearer ${token}`,}),
    };
  }

  getCatalog() {
    if (this.cachedCatalog) {return of(this.cachedCatalog);}
    return this.http.get(`${this.apiUrl}/catalog`).pipe(
      tap((res: any) => {
        if (res && res.success) {this.cachedCatalog = res;}
      })
    );
  }

  getOrders(params?: { prodId?: number; catId?: number; location?: string }) {
    return this.http.get(`${this.apiUrl}/orders`, { params: params as any });
  }
  getMyOrders() {
    return this.http.get(`${this.apiUrl}/my-orders`, this.getAuthHeaders());
  }
  addOrder(formData: FormData) {
    return this.http.post(`${this.apiUrl}/orders`, formData, this.getAuthHeaders());
  }
  updateOrder(id: any, formData: FormData) {
    return this.http.put(`${this.apiUrl}/orders/${id}`, formData, this.getAuthHeaders());
  }
  deleteItem(id: any) {
    return this.http.delete(`${this.apiUrl}/orders/${id}`, this.getAuthHeaders());
  }



  // ---------------- CHAT METHODS ----------------
  sendMessage(data: { receiverId: string; receiverName: string; senderName: string; productName?: string; text: string }) {
    return this.http.post(`${this.apiUrl}/chat/send`, data, this.getAuthHeaders());
  }
  getChatList() {
    return this.http.get(`${this.apiUrl}/chat/list`, this.getAuthHeaders());
  }
  getConversation(otherUserId: string) {
    return this.http.get(`${this.apiUrl}/chat/${otherUserId}`, this.getAuthHeaders());
  }
}

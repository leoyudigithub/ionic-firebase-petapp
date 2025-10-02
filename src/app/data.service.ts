import { Injectable } from '@angular/core';

// Importações do SDK Modular do Firestore
import {
  Firestore, // O serviço principal do Firestore
  collection, // Para obter uma referência a uma coleção
  doc, // Para obter uma referência a um documento
  collectionData, // Para obter dados de uma coleção como Observable
  docData, // Para obter dados de um documento como Observable
  addDoc, // Para adicionar um novo documento
  updateDoc, // Para atualizar um documento
  deleteDoc, // Para deletar um documento
  query, // Para construir consultas (ex: ordenar)
  orderBy // Para ordenar resultados
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

// Interface para o nosso item
export interface Item {
  id?: string;
  name: string;
  description: string;
  createdAt?: number;
}

@Injectable({
  providedIn: 'root'
})

export class DataService {
  constructor(private firestore: Firestore){ }

  getItems(): Observable<Item[]> {
    const itemsCollectionRef = collection(this.firestore, 'items');
    const q = query(itemsCollectionRef, orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Item[]>;
  }

  getItem(id: string): Observable<Item | undefined> {
    const itemDocRef = doc(this.firestore, `items/${id}`);
    return docData(itemDocRef, { idField: 'id' }) as Observable<Item | undefined>;
  }

  addItem(item: Item) {
    const itemsCollectionRef = collection(this.firestore, 'items');
    return addDoc(itemsCollectionRef, { ...item, createdAt: Date.now() });
  }

  updateItem(item: Item) {
    const itemDocRef = doc(this.firestore, `items/${item.id}`);
    return updateDoc(itemDocRef, { name: item.name, description: item.description });
  }

  deleteItem(id: string) {
    const itemDocRef = doc(this.firestore, `items/${id}`);
    return deleteDoc(itemDocRef);
  }
}

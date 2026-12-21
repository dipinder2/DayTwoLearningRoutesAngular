import { Injectable, Service, signal } from '@angular/core';

@Service()
export class User {
    username = signal('Naruto Uzumaki');
}

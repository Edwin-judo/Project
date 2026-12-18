import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Accordion } from './accordion/accordion';
import { Carousel } from './carousel/carousel';
import { Home } from './home/home';
import { Contactus } from './contactus/contactus';
import { Service } from './service/service';
import { About } from './about/about';

@Component({
  imports: [Navbar, Accordion, Carousel, Home, Contactus, Service, About, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angularproject');
}

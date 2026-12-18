import { Component } from '@angular/core';
import { Accordion } from '../accordion/accordion';
import { Carousel } from '../carousel/carousel';
import { Service } from '../service/service';
import { Contactus } from '../contactus/contactus';

@Component({
  imports: [Accordion, Carousel, Service,  Contactus],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}

import { Component, computed, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {MatSidenavModule} from '@angular/material/sidenav';
import { Header } from "../header/header";
import { CustomSidenav } from '../custom-sidenav/custom-sidenav';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [MatSidenavModule, MatIconModule, MatButtonModule, Header,CustomSidenav,RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  collapsed = signal(false);

  width = computed(() => (this.collapsed() ? 64 : 250));
}

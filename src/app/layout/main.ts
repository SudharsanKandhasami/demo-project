import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './main.html',
  styleUrls: ['./main.scss']
})

export class MainComponent {
  angularTopics = [
    
  ];

  // angularTopics = [
  //   { Name: 'Binding', Path: '/app/topics/binding', Content: '<i class="fas fa-book"></i>' },
  //   { Name: 'Forms', Path: '/app/topics/reactive-forms', Content: '<i class="fas fa-book"></i>' },
  //   { Name: 'Forms', Path: '/app/topics/wo-reactive-forms', Content: '<i class="fas fa-book"></i>' },
  //   { Name: 'Signals', Path: '/app/topics/signal', Content: '<i class="fas fa-book"></i>' }
  // ];

  showIndex: number;
  userName: string;
  isMobileView = false;

  constructor(private router: Router,
    private titleSvc: Title) {
    this.angularTopics.sort((a, b) => {
      return a.Name > b.Name ? 1 : b.Name > a.Name ? -1 : 0;
    });
  }

  ngOnInit(): void {
    this.userName = sessionStorage.getItem('UserName') as any;
    this.showIndex = this.angularTopics.findIndex(res => res.Path.includes(window.location.pathname))
  }

  navigate(routerPath: string, i: number, name: string) {
    this.showIndex = i;
    this.router.navigate([routerPath]);
    this.titleSvc.setTitle(name);
  }

  logout() {
    this.router.navigate(['']);
    sessionStorage.clear();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isMobileView = event.target.innerWidth <= 768;
  }
}

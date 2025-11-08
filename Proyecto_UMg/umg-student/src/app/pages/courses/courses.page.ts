import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Router } from '@angular/router';
import { ApiService, Course } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterModule, DatePipe],
  templateUrl: './courses.page.html',
  styleUrls: ['./courses.page.scss'],
})
export class CoursesPage implements OnInit {
  courses: Course[] = [];
  loading = false;

  constructor(private api: ApiService, public auth: AuthService, private router: Router) {}

  ngOnInit() { this.load(); }
  ionViewDidEnter() { this.load(); }

  load() {
    this.loading = true;
    this.api.getMyCourses().subscribe({
      next: data => { this.courses = data; this.loading = false; },
      error: err => { console.error(err); this.loading = false; }
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}

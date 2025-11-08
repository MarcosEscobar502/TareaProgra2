import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ApiService, GradeEntry } from '../../core/services/api.service';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterModule, DatePipe],
  templateUrl: './course-detail.page.html',
  styleUrls: ['./course-detail.page.scss'],
})
export class CourseDetailPage implements OnInit {
  id!: number;
  grades: GradeEntry[] = [];
  average = 0;

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.load();
  }

  load() {
    this.api.getCourseGrades(this.id).subscribe({
      next: data => {
        this.grades = data;
        if (this.grades.length) {
          const total = this.grades.reduce((acc, g) => acc + (g.score * (g.weight/100)), 0);
          this.average = Math.round(total * 100) / 100;
        } else {
          this.average = 0;
        }
      },
      error: err => console.error(err)
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookSummary } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { BookService } from '../../core/services/book.service';
import { PermissionService } from '../../core/services/permission.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss']
})
export class DashboardPage implements OnInit {
  summaries: BookSummary[] = [];
  totalIn = 0;
  totalOut = 0;
  netBalance = 0;

  constructor(
    public auth: AuthService,
    public permissions: PermissionService,
    private bookService: BookService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  ionViewWillEnter(): void {
    this.loadData();
  }

  loadData(): void {
    const books = this.bookService.getBooksForCurrentUser();
    this.summaries = books
      .map(b => this.bookService.getBookSummary(b.id)!)
      .filter(Boolean);
    this.totalIn = this.summaries.reduce((s, x) => s + x.totalIn, 0);
    this.totalOut = this.summaries.reduce((s, x) => s + x.totalOut, 0);
    this.netBalance = this.totalIn - this.totalOut;
  }

  openBook(bookId: string): void {
    this.router.navigate(['/book', bookId]);
  }

  goToBooks(): void {
    this.router.navigate(['/tabs/books']);
  }

  goToAdmin(): void {
    this.router.navigate(['/tabs/admin']);
  }
}

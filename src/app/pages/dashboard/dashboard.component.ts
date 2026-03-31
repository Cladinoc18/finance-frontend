import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountService } from '../../services/account.service';
import { CategoryService } from '../../services/category.service';
import { TransactionService } from '../../services/transaction.service';
import { Account, Category, Transaction } from '../../models/interfaces';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  accounts: Account[] = [];
  categories: Category[] = [];
  transactions: Transaction[] = [];

  constructor(
    private accountService: AccountService,
    private categoryService: CategoryService,
    private transactionService: TransactionService
  ) {}

  ngOnInit(): void {
    this.accountService.getAll().subscribe({ next: (d) => (this.accounts = d), error: () => {} });
    this.categoryService.getAll().subscribe({ next: (d) => (this.categories = d), error: () => {} });
    this.transactionService.getAll().subscribe({ next: (d) => (this.transactions = d), error: () => {} });
  }
}

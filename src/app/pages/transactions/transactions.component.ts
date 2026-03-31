import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TransactionService } from '../../services/transaction.service';
import { CategoryService } from '../../services/category.service';
import { AccountService } from '../../services/account.service';
import { Transaction, Category, Account } from '../../models/interfaces';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './transactions.component.html',
})
export class TransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  categories: Category[] = [];
  accounts: Account[] = [];
  form: FormGroup;
  showForm = false;
  editingId: string | null = null;

  constructor(
    private transactionService: TransactionService,
    private categoryService: CategoryService,
    private accountService: AccountService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      description: ['', Validators.required],
      amount: [null, [Validators.required, Validators.min(0.01)]],
      type: ['EXPENSE', Validators.required],
      date: ['', Validators.required],
      categoryId: [''],
      accountId: [''],
    });
  }

  ngOnInit(): void {
    this.load();
    this.categoryService.getAll().subscribe({ next: (d) => (this.categories = d), error: () => {} });
    this.accountService.getAll().subscribe({ next: (d) => (this.accounts = d), error: () => {} });
  }

  load(): void {
    this.transactionService.getAll().subscribe({ next: (d) => (this.transactions = d), error: () => {} });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const val = { ...this.form.value };
    if (!val.categoryId) delete val.categoryId;
    if (!val.accountId) delete val.accountId;

    const obs = this.editingId
      ? this.transactionService.update(this.editingId, val)
      : this.transactionService.create(val);

    obs.subscribe({ next: () => { this.load(); this.resetForm(); } });
  }

  onEdit(t: Transaction): void {
    this.editingId = t.id;
    this.showForm = true;
    this.form.patchValue({
      description: t.description,
      amount: t.amount,
      type: t.type,
      date: t.date?.split('T')[0] || t.date,
      categoryId: t.category?.id || '',
      accountId: t.account?.id || '',
    });
  }

  onDelete(id: string): void {
    if (!confirm('¿Eliminar esta transacción?')) return;
    this.transactionService.delete(id).subscribe({ next: () => this.load() });
  }

  resetForm(): void {
    this.showForm = false;
    this.editingId = null;
    this.form.reset({ type: 'EXPENSE' });
  }
}

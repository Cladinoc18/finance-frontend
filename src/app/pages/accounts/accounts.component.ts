import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AccountService } from '../../services/account.service';
import { Account } from '../../models/interfaces';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './accounts.component.html',
})
export class AccountsComponent implements OnInit {
  accounts: Account[] = [];
  form: FormGroup;
  showForm = false;
  editingId: string | null = null;

  constructor(private accountService: AccountService, private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      type: ['BANK', Validators.required],
      balance: [0],
    });
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.accountService.getAll().subscribe({ next: (d) => (this.accounts = d), error: () => {} });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const obs = this.editingId
      ? this.accountService.update(this.editingId, this.form.value)
      : this.accountService.create(this.form.value);

    obs.subscribe({
      next: () => {
        this.load();
        this.resetForm();
      },
    });
  }

  onEdit(acc: Account): void {
    this.editingId = acc.id;
    this.showForm = true;
    this.form.patchValue({ name: acc.name, type: acc.type, balance: acc.balance });
  }

  onDelete(id: string): void {
    if (!confirm('¿Eliminar esta cuenta?')) return;
    this.accountService.delete(id).subscribe({ next: () => this.load() });
  }

  resetForm(): void {
    this.showForm = false;
    this.editingId = null;
    this.form.reset({ type: 'BANK', balance: 0 });
  }
}

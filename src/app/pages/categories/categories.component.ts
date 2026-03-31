import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/interfaces';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categories.component.html',
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  form: FormGroup;
  showForm = false;
  editingId: string | null = null;

  constructor(private categoryService: CategoryService, private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      type: ['EXPENSE', Validators.required],
    });
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.categoryService.getAll().subscribe({ next: (d) => (this.categories = d), error: () => {} });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const obs = this.editingId
      ? this.categoryService.update(this.editingId, this.form.value)
      : this.categoryService.create(this.form.value);

    obs.subscribe({ next: () => { this.load(); this.resetForm(); } });
  }

  onEdit(cat: Category): void {
    this.editingId = cat.id;
    this.showForm = true;
    this.form.patchValue({ name: cat.name, type: cat.type });
  }

  onDelete(id: string): void {
    if (!confirm('¿Eliminar esta categoría?')) return;
    this.categoryService.delete(id).subscribe({ next: () => this.load() });
  }

  resetForm(): void {
    this.showForm = false;
    this.editingId = null;
    this.form.reset({ type: 'EXPENSE' });
  }
}

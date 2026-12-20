import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FavouriteBook } from './favourite-book';

describe('FavouriteBook', () => {
  let component: FavouriteBook;
  let fixture: ComponentFixture<FavouriteBook>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavouriteBook],
    }).compileComponents();

    fixture = TestBed.createComponent(FavouriteBook);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

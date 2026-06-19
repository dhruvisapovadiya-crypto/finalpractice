import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Parenttochild } from './parenttochild';

describe('Parenttochild', () => {
  let component: Parenttochild;
  let fixture: ComponentFixture<Parenttochild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Parenttochild],
    }).compileComponents();

    fixture = TestBed.createComponent(Parenttochild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

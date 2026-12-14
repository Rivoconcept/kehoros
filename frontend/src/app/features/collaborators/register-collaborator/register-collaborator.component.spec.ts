import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { of, throwError } from 'rxjs';
import { Collaborator } from '../models/collaborator.model';
import { CollaboratorsService } from '../services/collaborators.service';
import { RegisterCollaboratorComponent } from './register-collaborator.component';

describe('RegisterCollaboratorComponent', () => {
  let component: RegisterCollaboratorComponent;
  let fixture: ComponentFixture<RegisterCollaboratorComponent>;
  let createSpy: jasmine.Spy;
  let updateSpy: jasmine.Spy;
  let closeSpy: jasmine.Spy;
  let dialogConfig: { data?: { collaborator?: Collaborator } };

  const createdCollaborator: Collaborator = {
    id: 'id-1',
    matricule: 'E001',
    nom: 'Doe',
    prenoms: 'Jane',
    email: 'jane.doe@example.com',
    fonction: null,
    niveau: null,
    pole: null,
    departement: null,
    manager: null,
    supervisor: null,
    pays: null,
    equipeFr: null,
    verticale: null,
    accesDrive: false,
    abilityDelegation: false,
    delegatedMail: null,
    noticed: null,
    createdAt: '',
    updatedAt: '',
  };

  beforeEach(async () => {
    createSpy = jasmine.createSpy('create').and.returnValue(of(createdCollaborator));
    updateSpy = jasmine.createSpy('update').and.returnValue(of(createdCollaborator));
    closeSpy = jasmine.createSpy('close');
    dialogConfig = {};

    await TestBed.configureTestingModule({
      imports: [RegisterCollaboratorComponent],
      providers: [
        { provide: CollaboratorsService, useValue: { create: createSpy, update: updateSpy } },
        { provide: DynamicDialogConfig, useValue: dialogConfig },
        { provide: DynamicDialogRef, useValue: { close: closeSpy } }
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(RegisterCollaboratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not submit when required fields are missing', () => {
    component.submit();

    expect(component.form.controls.matricule.touched).toBeTrue();
    expect(createSpy).not.toHaveBeenCalled();
  });

  it('creates a collaborator and closes the dialog with the created record', () => {
    component.form.patchValue({
      matricule: ' E001 ',
      nom: 'Doe',
      email: 'jane.doe@example.com',
    });

    component.submit();

    expect(createSpy).toHaveBeenCalledWith(jasmine.objectContaining({
      matricule: 'E001',
      nom: 'Doe',
      email: 'jane.doe@example.com',
    }));
    expect(closeSpy).toHaveBeenCalledWith(createdCollaborator);
  });

  it('updates the selected collaborator and closes with the updated record', () => {
    fixture.destroy();
    dialogConfig.data = { collaborator: createdCollaborator };
    fixture = TestBed.createComponent(RegisterCollaboratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    component.form.patchValue({ nom: 'Doe Updated' });

    component.submit();

    expect(updateSpy).toHaveBeenCalledWith(
      'E001',
      jasmine.objectContaining({ nom: 'Doe Updated' }),
    );
    expect(closeSpy).toHaveBeenCalledWith(createdCollaborator);
  });

  it('explains duplicate matricule or email conflicts', () => {
    createSpy.and.returnValue(throwError(() => new HttpErrorResponse({ status: 409 })));
    component.form.patchValue({
      matricule: 'E001',
      nom: 'Doe',
      email: 'jane.doe@example.com',
    });

    component.submit();

    expect(component.errorMessage).toContain('existe déjà');
    expect(component.saving).toBeFalse();
  });
});

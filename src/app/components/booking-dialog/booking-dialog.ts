import { Component, EventEmitter, inject, Input, Output} from '@angular/core';
import { Appointment, Doctor } from '../../models/doctor.model';
import { AppointmentsService } from '../../services/appointments';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-booking-dialog',
  styleUrl: './booking-dialog.css',
  templateUrl: './booking-dialog.html',
})
export class BookingDialog {

  @Input({ required: true }) doctor!:Doctor;
  @Output() closed = new EventEmitter<void>();
  @Output() booked = new EventEmitter<Appointment>();

  service=inject(AppointmentsService);

  patientName: string = '';
  date: string = '';
  time: string = '';
  error: string | null = null;
  today = new Date().toISOString().split('T')[0]; 
  
  isTaken(slot: string): boolean {
    return this.service.isTaken(this.doctor.id, this.date, slot);
  }

  confirm() {
    if (!this.patientName.trim() || !this.date || !this.time) {
      this.error = 'יש למלא שם, תאריך ושעה';
      return;
    }
    const appointment: Appointment = {
      doctorId: this.doctor.id,
      patientName: this.patientName.trim(),
      date: this.date,
      time: this.time,
    };
    this.service.addAppointment(appointment);
    this.booked.emit(appointment);
  }
}

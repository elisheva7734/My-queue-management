import { Service, signal } from '@angular/core';
import { Injectable } from '@angular/core';
import { Appointment } from '../models/doctor.model';

@Injectable({providedIn: 'root'})
export class AppointmentsService {

    readonly slots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'] ;

    private _appointments= signal<Appointment[]>([]);
    readonly appointments = this._appointments.asReadonly();

    isTaken(doctorId: number, date: string, time: string): boolean {
        return this._appointments().some(a => a.doctorId === doctorId && a.date === date && a.time === time);
    }

    addAppointment(appointment: Appointment){
        this._appointments.update(list => [...list, appointment]);
    }
}

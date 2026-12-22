import { Component, signal , computed } from '@angular/core';
import { Doctor, DoctorTag , Appointment } from '../../models/doctor.model';
import { BookingDialog } from '../booking-dialog/booking-dialog';

@Component({
  imports: [BookingDialog],
  selector: 'app-doctors-and-therapists',
  styleUrl: './doctors-and-therapists.css',
  templateUrl: './doctors-and-therapists.html',
})
export class DoctorsAndTherapists {

  readonly filteredTags: ('הכל' | DoctorTag)[] = ['הכל', 'ילדים', 'מבוגרים', 'שיננית'];

  doctors: Doctor[] = [
    { id: 1, name: ' ד"ר מיכל אברמוב', tag: 'שיננית', description: 'ניקוי אבנית וטיפולי מניעה' },
    { id: 2, name: 'ד"ר משה אזולאי', tag: 'מבוגרים', description: 'כירורגיה של הפה והלסת' },
    { id: 3, name: 'ד"ר לאה בן דוד', tag: 'ילדים', description: 'יישור שיניים והתאמת גשרים לילדים' },
    { id: 4, name: 'ד"ר חנה גולדשטיין', tag: 'שיננית', description: 'הלבנה וטיפולי חניכיים' },
    { id: 5, name: 'ד"ר דניאל כהן', tag: 'מבוגרים', description: 'מומחה בשתלים ושחזורי שיניים' },
    { id: 6, name: 'ד"ר מרים כהנא', tag: 'ילדים', description: 'טיפולי חירום ושיקום שיניים לילדים' },
    { id: 7, name: 'ד"ר אורי לוי', tag: 'מבוגרים', description: 'טיפולי שורש ושחזורי שיניים מורכבים' },
    { id: 8, name: 'ד"ר שרה לוי', tag: 'ילדים', description: 'התמחות בטיפול עדין בפעוטות וילדים' },
    { id: 9, name: 'ד"ר יוסף מזרחי', tag: 'מבוגרים', description: 'טיפולי שורש והצלת שיניים' },
    { id: 10, name: 'ד"ר רחל פרידמן', tag: 'ילדים', description: 'מניעה, סתימות והדרכת היגיינה לילדים' },
    { id: 11, name: 'ד"ר אברהם שפירא', tag: 'מבוגרים', description: 'יישור שיניים וינשורים' },
    { id: 12, name: 'ד"ר תמר שקד', tag: 'ילדים', description: 'טיפולי חירום ושיקום שיניים לילדים' },
  ];

  selectedFilter=signal<'הכל' | DoctorTag>('הכל');
  selectedDoctor=signal<Doctor | null>(null);
  confirmation=signal('');

  filteredDoctors=computed(()=>{
    const filter = this.selectedFilter();
    return filter === 'הכל' ? this.doctors : this.doctors.filter(d => d.tag === filter);
  });

  openBooking(doctor: Doctor) {
    this.confirmation.set('');
    this.selectedDoctor.set(doctor);
  }

  onBooked(appointment: Appointment) {
  const doctor = this.selectedDoctor();
  this.confirmation.set(`התור נקבע אצל ${doctor?.name} ב-${appointment.date} בשעה ${appointment.time}`);
  this.selectedDoctor.set(null);
}

  getTagClass(tag: DoctorTag): string {
    switch (tag) {
      case 'ילדים': return 'tag-kids';
      case 'מבוגרים': return 'tag-adults';
      case 'שיננית': return 'tag-hygienist';
      default:
        return '';
    }
  }


}

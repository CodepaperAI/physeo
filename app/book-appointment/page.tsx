import type { Metadata } from "next";
import BookAppointmentContent from "./book-appointment-content";

export const metadata: Metadata = {
  title: "Book Appointment | Apex Rehab – Physiotherapy Clinic Mississauga",
  description:
    "Schedule your physiotherapy, chiropractic, or rehabilitation appointment at Apex Rehab in Mississauga. Start your journey to recovery today.",
  alternates: { canonical: "/book-appointment" },
};

export default function BookAppointmentPage() {
  return <BookAppointmentContent />;
}

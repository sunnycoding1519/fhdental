
import { Link } from "react-router-dom";
import "./Doctor.css";

import heroImage from "../../assets/images/gallery/fh-reception-branding.webp";
import doctor1 from "../../assets/images/doctor1.webp";
import doctor2 from "../../assets/images/doctor2.webp";
import drVasan from "../../assets/images/Dr. Vasan Orthodontist.webp";
import drDutta from "../../assets/images/dr_dutta_.webp";

import {
  FaAward,
  FaUserMd,
  FaTooth,
  FaGraduationCap,
} from "react-icons/fa";

const doctors = [
  {
  name: "Dr. Fida",
image: doctor2,
imageClass: "doctor-fida-photo",
alt: "Dr. Fida, Invisalign Provider and Cosmetic Dentistry",
    tag: "Invisalign Provider",
    specialty: "Invisalign Provider & Cosmetic Dentistry",
    description: [
      "Dr. Fida focuses on Invisalign treatment and cosmetic dentistry, helping patients explore suitable options to improve dental alignment and smile aesthetics.",
      "Her approach centres on understanding each patient's smile goals, discussing appropriate treatment options and planning care with attention to dental health and aesthetics.",
    ],
    treatments: [
      "Invisalign Treatment",
      "Cosmetic Dentistry",
      "Smile Aesthetics",
      "Dental Alignment",
    ],
    features: [
      "Invisalign Treatment",
      "Cosmetic Dentistry",
      "Smile Aesthetics",
    ],
    reverse: true,
  },{
  name: "Dr. Hazra",
  image: doctor1,
  imageClass: "doctor-hazra-photo",
  alt: "Dr. Hazra, Implantologist",
  tag: "Implantologist",
  specialty: "Implant Dentistry",
  description: [
    <>
      Dr. Hazra focuses on dental implant treatment and tooth replacement,
      with over <strong>10 years of experience</strong> in dental implant
      surgical placement and restoration. He helps patients understand
      implant-based options for addressing missing teeth and restoring
      everyday oral function.
    </>,
    "Treatment recommendations are based on an individual dental assessment, oral health needs and the options appropriate to each patient's situation.",
  ],
  treatments: [
    "Dental Implant Placement",
    "Tooth Replacement",
    "Implant Restoration",
    "Implant Consultation",
  ],
  features: [
    "Implant Specialist",
    "Dental Implants",
  ],
  experience: "10+ Years Experience",
  reverse: false,
},
  {
    name: "Dr. Vasan",
    image: drVasan,
    alt: "Dr. Vasan, Orthodontist at F&H Dental Clinic",
    imageClass: "doctor-vasan-photo",
    tag: "Orthodontist",
    specialty: "Orthodontics",
    description: [
      "Dr. Vasan focuses on orthodontics, including the diagnosis and correction of misaligned teeth and bite irregularities. Orthodontic care helps improve dental alignment, bite function and the overall appearance of a patient's smile.",
      "Treatment planning considers each patient's dental condition and alignment needs, with suitable orthodontic options discussed to support healthier, well-aligned smiles.",
    ],
    treatments: [
      "Teeth Alignment",
      "Bite Correction",
      "Orthodontic Treatment",
      "Malocclusion Assessment",
    ],
    features: [
      "Teeth Alignment",
      "Bite Correction",
      "Orthodontic Care",
    ],
    reverse: true,
  },
  {
    name: "Dr. Dutta",
    image: drDutta,
    alt: "Dr. Dutta, Oral and Maxillofacial Surgeon at F&H Dental Clinic",
    imageClass: "doctor-dutta-photo",
    tag: "Oral & Maxillofacial Surgeon",
    specialty: "Oral & Maxillofacial Surgery",
    description: [
      "Dr. Dutta focuses on Oral and Maxillofacial Surgery, a field concerned with the diagnosis and surgical management of conditions affecting the mouth, jaws, face and related structures.",
      "This specialty includes procedures such as impacted tooth removal, complex dental extractions and the surgical management of selected oral and jaw-related conditions. Treatment is planned according to each patient's clinical needs.",
    ],
    treatments: [
      "Oral Surgery",
      "Impacted Tooth Removal",
      "Complex Dental Extractions",
      "Jaw-related Procedures",
    ],
    features: [
      "Oral Surgery",
      "Jaw-related Procedures",
      "Surgical Consultation",
    ],
    reverse: false,
  },
];

function DoctorCard({ doctor }) {
  return (
    <div className={`doctor-card ${doctor.reverse ? "reverse" : ""}`}>
      {/* DOCTOR IMAGE */}
      <div className="doctor-image">
        <img
          src={doctor.image}
          alt={doctor.alt}
          className={doctor.imageClass || ""}
          loading="lazy"
        />
        <div className="image-border-deco"></div>
      </div>

      {/* DOCTOR DETAILS */}
      <div className="doctor-content">

        <span className="doctor-tag">
          {doctor.tag}
        </span>

        <h2>{doctor.name}</h2>

        <h4>{doctor.specialty}</h4>

        {/* EDUCATIONAL QUALIFICATION */}
        <div className="doctor-credentials">
          <span>
            <FaGraduationCap />
            Qualification: MDS
          </span>

          <p>Master of Dental Surgery</p>
        </div>

        {/* DOCTOR EXPERIENCE */}
        {doctor.experience && (
          <div className="doctor-experience">
            <FaUserMd />
            <h3>{doctor.experience}</h3>
          </div>
        )}

        {/* DOCTOR DESCRIPTION */}
        {doctor.description.map((paragraph, index) => (
          <p key={index}>
            {paragraph}
          </p>
        ))}

        {/* SPECIALIST TREATMENT MAPPING */}
        <div className="doctor-treatment-mapping">
          <h3>Specialist Treatment Areas</h3>

          <ul>
            {doctor.treatments.map((treatment, index) => (
              <li key={index}>
                {treatment}
              </li>
            ))}
          </ul>
        </div>

        {/* SPECIALTY HIGHLIGHTS */}
        <div className="doctor-features">
          {doctor.features.map((feature, index) => (
            <div key={index}>
              {index === 0 ? (
                <FaUserMd />
              ) : index === 1 ? (
                <FaTooth />
              ) : (
                <FaAward />
              )}

              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* CONSULTATION BUTTON */}
        <Link to="/contact" className="consult-btn">
          Book Consultation
        </Link>

      </div>
    </div>
  );
}

function Doctor() {
  return (
    <>
      {/* HERO SECTION */}
      <section
        className="doctor-hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-fade-bottom"></div>

        <div className="hero-content">
          <h1>Our Specialists</h1>
          <p>Home &gt; Our Doctors</p>
        </div>
      </section>

      {/* MAIN DOCTOR SECTION */}
      <section className="doctor-section" id="doctor">
        <div className="container">

          {/* SECTION HEADING */}
          <div className="section-title">
            <span>OUR SPECIALISTS</span>

            <h2>Meet Our Dental Specialists</h2>

            <p>
              Our team brings together different areas of dental
              expertise to provide comprehensive care, personalised
              treatment planning and solutions for individual
              oral health needs.
            </p>
          </div>

          {/* ALL DOCTOR PROFILES */}
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.name}
              doctor={doctor}
            />
          ))}

        </div>
      </section>
    </>
  );
}

export default Doctor;

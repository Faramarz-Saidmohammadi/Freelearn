import logo from "./logo.svg";
import logo_dark from "./logo_dark.svg";
import search_icon from "./search_icon.svg";
import cross_icon from "./cross_icon.svg";
import upload_area from "./upload_area.svg";
import sketch from "./sketch.svg";
import star from "./rating_star.svg";
import star_blank from "./star_dull_icon.svg";
import profile_img_1 from "./profile_img_1.jpg";
import profile_img_2 from "./profile_img_2.jpg";
import profile_img_3 from "./profile_img_3.jpg";
import arrow_icon from "./arrow_icon.svg";
import down_arrow_icon from "./down_arrow_icon.svg";
import time_left_clock_icon from "./time_left_clock_icon.svg";
import time_clock_icon from "./time_clock_icon.svg";
import user_icon from "./user_icon.svg";
import home_icon from "./home_icon.svg";
import add_icon from "./add_icon.svg";
import my_course_icon from "./my_course_icon.svg";
import person_tick_icon from "./person_tick_icon.svg";
import facebook_icon from "./facebook_icon.svg";
import instagram_icon from "./instagram_icon.svg";
import twitter_icon from "./twitter_icon.svg";
import file_upload_icon from "./file_upload_icon.svg";
import appointments_icon from "./appointments_icon.svg";
import earning_icon from "./earning_icon.svg";
import dropdown_icon from "./dropdown_icon.svg";
import patients_icon from "./patients_icon.svg";
import play_icon from "./play_icon.svg";
import green_check from "./green_check.svg";
import lesson_icon from "./lesson_icon.svg";

import cat from "./cat.svg";
import cat_pana from "./cat_pana.svg";
import playfull_cat_vase from "./playfull_cat_vase.svg";
import student from "./student.svg";

export const assets = {
  // Logos
  logo,
  logo_dark,

  // Illustration assets
  cat,
  student,
  cat_pana,
  playfull_cat_vase,

  // Icons
  search_icon,
  cross_icon,
  upload_area,
  sketch,
  star,
  star_blank,
  arrow_icon,
  down_arrow_icon,
  time_left_clock_icon,
  time_clock_icon,
  user_icon,
  home_icon,
  add_icon,
  my_course_icon,
  person_tick_icon,
  facebook_icon,
  instagram_icon,
  twitter_icon,
  file_upload_icon,
  appointments_icon,
  earning_icon,
  dropdown_icon,
  patients_icon,
  play_icon,
  green_check,
  lesson_icon,

  // Profile images (used in testimonials)
  profile_img_1,
  profile_img_2,
  profile_img_3,
};

// ✅ Testimonials only (Safe & Useful)
export const dummyTestimonial = [
  {
    name: "Sarah Thompson",
    role: "Frontend Developer",
    image: assets.profile_img_1,
    rating: 5,
    feedback:
      "FREELEARN makes learning super easy and practical. I love the simple design and clean course system.",
  },
  {
    name: "Daniel Reyes",
    role: "Data Analyst",
    image: assets.profile_img_2,
    rating: 4,
    feedback:
      "I recommend FREELEARN to anyone who wants to learn skills fast and apply them in real projects.",
  },
  {
    name: "Amina El Fassi",
    role: "Educator",
    image: assets.profile_img_3,
    rating: 5,
    feedback:
      "As an instructor, FREELEARN helps me publish courses easily and teach students professionally.",
  },
];

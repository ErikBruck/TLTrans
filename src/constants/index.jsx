import eestilipp from "../assets/profile-pictures/eestilipp.png"

export const navItems = [
  { label: "Teenused", href: "/teenused" },
  { label: "Hinnapäring", href: "/hinnaparing" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Meist", href: "/meist" },
  { label: "Galerii", href: "/galerii" },
  { label: (
    <img src={eestilipp}
    alt="Eesti lipp"
    className="w-7 h-5"
    />
  )},
];

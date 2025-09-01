import eestilipp from "../assets/profile-pictures/eestilipp.png"

export const navItems = [
  { label: "Firmast", href: "/firmast" },
  { label: "Teenused", href: "/teenused" },
  { label: "Hinnapäring", href: "/hinnapäring" },
  { label: "Galerii", href: "/galerii" },
  { label: "Kontakt", href: "/kontakt" },
  { label: (
    <img src={eestilipp}
    alt="Eesti lipp"
    className="w-7 h-5"
    />
  )},
];

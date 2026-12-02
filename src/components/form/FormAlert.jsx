// Opća poruka o pogrešci iznad obrasca (npr. "Pogrešna e-adresa ili lozinka.").
// role="alert": čitač zaslona je pročita čim se pojavi, bez pomicanja fokusa.
import Icon from "../Icon.jsx";

export default function FormAlert({ children }) {
  if (!children) return null;
  return (
    <div className="form-alert" role="alert">
      <Icon name="alert" size={18} />
      <span>{children}</span>
    </div>
  );
}

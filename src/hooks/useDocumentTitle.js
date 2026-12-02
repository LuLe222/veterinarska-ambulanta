// Postavlja naslov kartice preglednika za trenutni zaslon.
// Kod jednostranične aplikacije preglednik ne učitava novu stranicu pri promjeni rute,
// pa se naslov mora mijenjati iz koda; čitač zaslona ga najavljuje i on se vidi u povijesti.
import { useEffect } from "react";

const APP_NAME = "Veterinarska ambulanta";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
  }, [title]);
}

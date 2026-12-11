import { useEffect, useState } from "react";
import { estUrgente, messageEcheance } from "../utils/dates";

export default function Alertes({ taches }) {
  const [permission, setPermission] = useState(window.Notification?.permission);
  const urgentes = taches.filter(estUrgente);

  // Notification du système : une seule fois par jour et par tâche
  useEffect(() => {
    if (permission !== "granted") return;
    urgentes.forEach((t) => {
      const cle = `notif-${t.id}-${t.date_fin}-${new Date().toDateString()}`;
      if (localStorage.getItem(cle)) return;
      new Notification(t.titre, { body: messageEcheance(t.date_fin) });
      localStorage.setItem(cle, "1");
    });
  }, [permission, urgentes]);

  if (!urgentes.length) return null;

  return (
    <details className="alertes">
      <summary>🔔 {urgentes.length} tâche(s) à surveiller</summary>
      <div>
        {urgentes.map((t) => (
          <p key={t.id}><b>{t.titre}</b> : {messageEcheance(t.date_fin)}</p>
        ))}
        {permission === "default" && (
          <button onClick={async () => setPermission(await Notification.requestPermission())}>
            Activer les notifications
          </button>
        )}
      </div>
    </details>
  );
}
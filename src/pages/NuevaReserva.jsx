import { useForm } from "react-hook-form";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { COURTS } from "../data/courts";
import { useReservas } from "../hooks/useReservas";
import { getMinBookingDate, getMaxBookingDate, formatDate } from "../utils/formatters";

export default function NuevaReserva() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addReserva, hasReserva } = useReservas();
  const [confirmada, setConfirmada] = useState(null);

  const preCourtId = searchParams.get("courtId");
  const preHora = searchParams.get("hora");

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      courtId: preCourtId || "",
      fecha: getMinBookingDate(),
      hora: preHora || "",
      nombre: "",
      apellidos: "",
      email: "",
      telefono: "",
      jugadores: "4",
      nivel: "intermedio",
      comentarios: "",
      aceptaTerminos: false,
    },
  });

  const watchCourtId = watch("courtId");
  const watchFecha = watch("fecha");
  const selectedCourt = COURTS.find((c) => c.id === Number(watchCourtId));

  const onSubmit = (data) => {
    if (hasReserva(Number(data.courtId), data.fecha, data.hora)) {
      setError("hora", { message: "Ya tienes una reserva en esa pista a esa hora ese día" });
      return;
    }
    const court = COURTS.find((c) => c.id === Number(data.courtId));
    const nueva = addReserva({
      courtId: Number(data.courtId),
      courtName: court?.name || "",
      clubName: court?.club || "",
      price: court?.price || 0,
      fecha: data.fecha,
      hora: data.hora,
      nombre: `${data.nombre} ${data.apellidos}`,
      email: data.email,
      telefono: data.telefono,
      jugadores: data.jugadores,
      nivel: data.nivel,
      comentarios: data.comentarios,
    });
    setConfirmada(nueva);
  };

  if (confirmada) {
    return (
      <div className="page">
        <div className="confirmacion">
          <div className="confirmacion__icon">🏓</div>
          <h1 className="confirmacion__title">¡Reserva confirmada!</h1>
          <p className="confirmacion__sub">Tu pista está lista. Te esperamos en la cancha.</p>
          <div className="confirmacion__details">
            <div className="conf-row"><span>Pista</span><strong>{confirmada.courtName}</strong></div>
            <div className="conf-row"><span>Club</span><strong>{confirmada.clubName}</strong></div>
            <div className="conf-row"><span>Fecha</span><strong>{formatDate(confirmada.fecha)}</strong></div>
            <div className="conf-row"><span>Hora</span><strong>{confirmada.hora}</strong></div>
            <div className="conf-row"><span>Jugadores</span><strong>{confirmada.jugadores}</strong></div>
            <div className="conf-row"><span>Total</span><strong className="conf-price">{confirmada.price}€</strong></div>
          </div>
          <div className="confirmacion__actions">
            <button className="btn-primary" onClick={() => navigate("/mis-reservas")}>Ver mis reservas</button>
            <button className="btn-secondary" onClick={() => setConfirmada(null)}>Nueva reserva</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Nueva Reserva</h1>
        <p className="page-subtitle">Completa los datos para reservar tu pista</p>
      </div>

      <div className="reserva-layout">
        <form className="reserva-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Selección de pista */}
          <fieldset className="form-section">
            <legend className="form-section__legend">1. Selecciona la pista</legend>
            <div className="form-group">
              <label className="form-label">Pista *</label>
              <select
                className={`form-select${errors.courtId ? " form-input--error" : ""}`}
                {...register("courtId", { required: "Selecciona una pista" })}
              >
                <option value="">— Elige una pista —</option>
                {COURTS.map((c) => (
                  <option key={c.id} value={c.id}>{c.name} — {c.club} ({c.price}€/h)</option>
                ))}
              </select>
              {errors.courtId && <span className="form-error">{errors.courtId.message}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Fecha *</label>
                <input
                  type="date"
                  className={`form-input${errors.fecha ? " form-input--error" : ""}`}
                  min={getMinBookingDate()}
                  max={getMaxBookingDate()}
                  {...register("fecha", { required: "Selecciona una fecha" })}
                />
                {errors.fecha && <span className="form-error">{errors.fecha.message}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Hora *</label>
                <select
                  className={`form-select${errors.hora ? " form-input--error" : ""}`}
                  {...register("hora", { required: "Selecciona una hora" })}
                >
                  <option value="">— Hora —</option>
                  {(selectedCourt?.availableSlots || []).map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
                {errors.hora && <span className="form-error">{errors.hora.message}</span>}
              </div>
            </div>
          </fieldset>

          {/* Datos personales */}
          <fieldset className="form-section">
            <legend className="form-section__legend">2. Tus datos</legend>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nombre *</label>
                <input
                  type="text"
                  className={`form-input${errors.nombre ? " form-input--error" : ""}`}
                  placeholder="Tu nombre"
                  {...register("nombre", {
                    required: "El nombre es obligatorio",
                    minLength: { value: 2, message: "Mínimo 2 caracteres" },
                  })}
                />
                {errors.nombre && <span className="form-error">{errors.nombre.message}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Apellidos *</label>
                <input
                  type="text"
                  className={`form-input${errors.apellidos ? " form-input--error" : ""}`}
                  placeholder="Tus apellidos"
                  {...register("apellidos", {
                    required: "Los apellidos son obligatorios",
                    minLength: { value: 2, message: "Mínimo 2 caracteres" },
                  })}
                />
                {errors.apellidos && <span className="form-error">{errors.apellidos.message}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                type="email"
                className={`form-input${errors.email ? " form-input--error" : ""}`}
                placeholder="tu@email.com"
                {...register("email", {
                  required: "El email es obligatorio",
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email no válido" },
                })}
              />
              {errors.email && <span className="form-error">{errors.email.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Teléfono *</label>
              <input
                type="tel"
                className={`form-input${errors.telefono ? " form-input--error" : ""}`}
                placeholder="6XX XXX XXX"
                {...register("telefono", {
                  required: "El teléfono es obligatorio",
                  pattern: { value: /^[6-9]\d{8}$/, message: "Teléfono español no válido (9 dígitos, empieza por 6-9)" },
                })}
              />
              {errors.telefono && <span className="form-error">{errors.telefono.message}</span>}
            </div>
          </fieldset>

          {/* Detalles del partido */}
          <fieldset className="form-section">
            <legend className="form-section__legend">3. Detalles del partido</legend>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Número de jugadores *</label>
                <select
                  className="form-select"
                  {...register("jugadores", { required: true })}
                >
                  <option value="2">2 jugadores</option>
                  <option value="4">4 jugadores</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Nivel de juego</label>
                <select className="form-select" {...register("nivel")}>
                  <option value="iniciacion">Iniciación</option>
                  <option value="intermedio">Intermedio</option>
                  <option value="avanzado">Avanzado</option>
                  <option value="competicion">Competición</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Comentarios (opcional)</label>
              <textarea
                className="form-textarea"
                rows={3}
                placeholder="¿Necesitas material, tienes alguna petición especial...?"
                {...register("comentarios", { maxLength: { value: 300, message: "Máximo 300 caracteres" } })}
              />
              {errors.comentarios && <span className="form-error">{errors.comentarios.message}</span>}
            </div>

            <div className="form-group form-group--checkbox">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  className="checkbox-input"
                  {...register("aceptaTerminos", { required: "Debes aceptar los términos" })}
                />
                <span>Acepto los <a href="#" className="link">términos y condiciones</a> de reserva</span>
              </label>
              {errors.aceptaTerminos && <span className="form-error">{errors.aceptaTerminos.message}</span>}
            </div>
          </fieldset>

          <button type="submit" className="btn-primary btn-submit" disabled={isSubmitting}>
            {isSubmitting ? "Procesando..." : "Confirmar reserva"}
          </button>
        </form>

        {/* Resumen lateral */}
        <div className="reserva-summary">
          <h3 className="summary-title">Resumen</h3>
          {selectedCourt ? (
            <>
              <img src={selectedCourt.image} alt={selectedCourt.name} className="summary-img" />
              <h4 className="summary-court">{selectedCourt.name}</h4>
              <p className="summary-club">{selectedCourt.club}</p>
              <div className="summary-details">
                <div className="summary-row"><span>Zona</span><strong>{selectedCourt.zone}</strong></div>
                <div className="summary-row"><span>Tipo</span><strong>{selectedCourt.type === "indoor" ? "Cubierta" : "Exterior"}</strong></div>
                <div className="summary-row"><span>Superficie</span><strong>{selectedCourt.surface}</strong></div>
                {watchFecha && <div className="summary-row"><span>Fecha</span><strong>{watchFecha}</strong></div>}
                <div className="summary-row summary-row--total"><span>Total (1h)</span><strong className="summary-price">{selectedCourt.price}€</strong></div>
              </div>
            </>
          ) : (
            <div className="summary-placeholder">
              <span>🎾</span>
              <p>Selecciona una pista para ver el resumen</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

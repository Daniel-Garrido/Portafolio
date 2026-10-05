<script setup>
import { ref } from 'vue'
import emailjs from '@emailjs/browser'
import redesSociales from '../data/redesSocialesData.js'

// Los nombres de los campos deben coincidir con las variables de la plantilla de EmailJS
const formVacio = () => ({
  emailjs_name: '',
  emailjs_email: '',
  emailjs_message: '',
  project_type: '',
})

const form = ref(formVacio())
const loading = ref(false)

// estado del envío: null | 'exito' | 'error'
const estado = ref(null)

const servicios = [
  { valor: 'web', nombre: 'Páginas web' },
  { valor: 'movil', nombre: 'Diseño' },
  { valor: 'software', nombre: 'Programación' },
]

// datos de la columna informativa
const datos = [
  { icono: 'fa-solid fa-location-dot', titulo: 'Ubicación', valor: 'Mérida, Yucatán, México' },
  { icono: 'fa-solid fa-laptop-code', titulo: 'Modalidad', valor: 'Disponible para trabajo remoto' },
]

// redes que se muestran en la tarjeta (sin el enlace al propio portafolio)
const redes = redesSociales.filter((red) => red.id !== 'portafolio')

const sendEmail = async () => {
  loading.value = true
  estado.value = null

  try {
    const serviceID = 'default_service'
    const templateID = 'template_vy85fmg'
    const publicKey = 'Ic_0byHMDqakp2g3h'

    await emailjs.send(serviceID, templateID, form.value, publicKey)
    estado.value = 'exito'
    form.value = formVacio()
  } catch (error) {
    console.error('Error al enviar el correo:', error)
    estado.value = 'error'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <!-- seccion de contacto -->
  <section id="contacto" class="seccion-contacto py-5">
    <div class="container">

      <!-- encabezado de la seccion -->
      <header class="text-center mb-5">
        <h2 data-aos="fade-down" class="seccion-titulos p-2">Contacto</h2>
        <p data-aos="fade-up" class="text seccion-subtitulo mx-auto mb-0">
          ¿Quieres impulsar tu presencia en línea o empezar un nuevo proyecto? Escríbeme y juntos haremos realidad
          tus ideas.
        </p>
      </header>

      <div class="contacto-layout">

        <!-- columna informativa -->
        <aside class="contacto-intro" data-aos="fade-up">
          <span class="contacto-etiqueta">
            <span class="punto-activo" aria-hidden="true"></span>
            Disponible para nuevos proyectos
          </span>

          <h3 class="contacto-intro__titulo">Hablemos de tu proyecto</h3>
          <p class="contacto-intro__texto">
            Cuéntame qué necesitas: una página web, un diseño o una solución a la medida. Estoy aquí para ayudarte a
            llevar tu proyecto al siguiente nivel.
          </p>

          <ul class="contacto-datos">
            <li v-for="dato in datos" :key="dato.titulo" class="contacto-dato">
              <span class="contacto-dato__icono"><i :class="dato.icono" aria-hidden="true"></i></span>
              <span>
                <span class="contacto-dato__titulo">{{ dato.titulo }}</span>
                <span class="contacto-dato__valor">{{ dato.valor }}</span>
              </span>
            </li>
          </ul>

          <p class="contacto-redes__titulo">Encuéntrame en</p>
          <ul class="contacto-redes">
            <li v-for="red in redes" :key="red.id">
              <a :href="red.url" target="_blank" rel="noopener" class="contacto-red"
                :aria-label="red.nombre" :title="red.nombre">
                <i :class="red.icono" aria-hidden="true"></i>
              </a>
            </li>
          </ul>
        </aside>

        <!-- formulario -->
        <form class="contacto-form" data-aos="fade-up" data-aos-delay="100" @submit.prevent="sendEmail">

          <div class="campo">
            <label for="emailjs_name" class="campo__label">Nombre <span aria-hidden="true">*</span></label>
            <div class="campo__control">
              <i class="fa-regular fa-user" aria-hidden="true"></i>
              <input id="emailjs_name" name="emailjs_name" type="text" placeholder="Tu nombre"
                v-model="form.emailjs_name" required autocomplete="name" />
            </div>
          </div>

          <div class="campo">
            <label for="emailjs_email" class="campo__label">Correo electrónico <span aria-hidden="true">*</span></label>
            <div class="campo__control">
              <i class="fa-regular fa-envelope" aria-hidden="true"></i>
              <input id="emailjs_email" name="emailjs_email" type="email" placeholder="tucorreo@ejemplo.com"
                v-model="form.emailjs_email" required autocomplete="email" />
            </div>
          </div>

          <!-- servicio -->
          <div class="campo">
            <label for="project_type" class="campo__label">¿Qué servicio te interesa? <span aria-hidden="true">*</span></label>
            <div class="campo__control campo__control--select">
              <i class="fa-regular fa-folder-open" aria-hidden="true"></i>
              <select id="project_type" name="project_type" v-model="form.project_type" required>
                <option disabled value="">Selecciona un servicio</option>
                <option v-for="servicio in servicios" :key="servicio.valor" :value="servicio.valor">
                  {{ servicio.nombre }}
                </option>
              </select>
              <i class="fa-solid fa-chevron-down campo__flecha" aria-hidden="true"></i>
            </div>
          </div>

          <div class="campo">
            <label for="emailjs_message" class="campo__label">Cuéntame sobre tu proyecto <span aria-hidden="true">*</span></label>
            <div class="campo__control campo__control--textarea">
              <textarea id="emailjs_message" name="emailjs_message" rows="5"
                placeholder="¿Qué te gustaría construir? Comparte objetivos, plazos o ideas." v-model="form.emailjs_message"
                required></textarea>
            </div>
          </div>

          <button type="submit" class="btn btn-primary contacto-btn" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
            <i v-else class="fa-regular fa-paper-plane" aria-hidden="true"></i>
            {{ loading ? 'Enviando...' : 'Enviar mensaje' }}
          </button>

          <!-- mensaje de resultado -->
          <p v-if="estado" class="contacto-estado" :class="`contacto-estado--${estado}`" role="status">
            <i :class="estado === 'exito' ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-exclamation'"
              aria-hidden="true"></i>
            {{ estado === 'exito'
              ? '¡Mensaje enviado con éxito! Te responderé lo antes posible.'
              : 'No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.' }}
          </p>
        </form>

      </div>
    </div>
  </section>
</template>

<style scoped>
.seccion-contacto {
  width: 100%;
  overflow-x: clip;
}

.seccion-titulos {
  font-size: 2.5rem !important;
  font-weight: 800 !important;
  font-family: var(--font-heading) !important;
}

.seccion-subtitulo {
  max-width: 70%;
}

/* =========== Layout ================= */
.contacto-layout {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  align-items: start;
  gap: 4rem;
  width: 100%;
}

/* =========== Columna informativa (sin fondo) ================= */
.contacto-intro {
  display: flex;
  flex-direction: column;
  padding-top: 2%;
}

.contacto-etiqueta {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 8px;
  margin-bottom: 1.25rem;
  padding: 4px 12px;
  border: 1px solid var(--color-borde);
  border-radius: 999px;
  color: var(--color-texto-secundario);
  font-size: 0.8rem;
  font-weight: 600;
}

/* punto verde con pulso (igual que en experiencia) */
.punto-activo {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #198754;
}

[data-bs-theme="dark"] .punto-activo {
  background-color: #4ade80;
}

.punto-activo::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-color: inherit;
  animation: pulso 1.8s ease-out infinite;
}

@keyframes pulso {
  from {
    transform: scale(1);
    opacity: 0.6;
  }

  to {
    transform: scale(2.6);
    opacity: 0;
  }
}

.contacto-intro__titulo {
  margin-bottom: 0.75rem;
  font-family: var(--font-heading);
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--bs-emphasis-color);
}

.contacto-intro__texto {
  margin-bottom: 1.5rem;
  color: var(--color-texto-secundario);
  font-size: 1rem;
  line-height: 1.75;
}

/* datos separados por líneas finas */
.contacto-datos {
  margin: 0 0 1.5rem;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--color-borde);
}

.contacto-dato {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 1rem 0;
  border-bottom: 1px solid var(--color-borde);
}

.contacto-dato__icono {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 40px;
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  background-color: rgba(15, 151, 247, 0.08);
  color: var(--color-secundario);
}

.contacto-dato__titulo,
.contacto-dato__valor {
  display: block;
}

.contacto-dato__titulo {
  color: var(--color-texto-secundario);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.contacto-dato__valor {
  color: var(--bs-emphasis-color);
  font-weight: 600;
}

/* redes sociales */
.contacto-redes__titulo {
  margin-bottom: 0.75rem;
  color: var(--color-texto-secundario);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.contacto-redes {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.contacto-red {
  display: grid;
  place-items: center;
  width: 40px;
  aspect-ratio: 1 / 1;
  border: 1px solid var(--color-borde);
  border-radius: 50%;
  color: var(--bs-emphasis-color);
  font-size: 1.05rem;
  text-decoration: none;
  transition: border-color 0.3s ease, color 0.3s ease;
}

.contacto-red:hover,
.contacto-red:focus-visible {
  border-color: var(--color-secundario);
  color: var(--color-secundario);
}

/* los iconos heredan el color del enlace (style.css les da color/degradado global) */
.contacto-red .fa-instagram {
  background: none;
  -webkit-text-fill-color: currentColor;
}

.contacto-red i {
  color: inherit !important;
}

/* =========== Formulario ================= */
.contacto-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 6%;
  border: 1px solid var(--color-borde);
  border-radius: 16px;
  background-color: var(--color-superficie);
}

.campo {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.campo__label {
  display: block;
  margin-bottom: 0.5rem;
  padding: 0;
  color: var(--bs-emphasis-color);
  font-size: 0.875rem;
  font-weight: 600;
}

.campo__label span {
  color: var(--color-secundario);
}

/* contenedor del input con icono a la izquierda */
.campo__control {
  position: relative;
}

.campo__control > i {
  position: absolute;
  top: 50%;
  left: 5%;
  transform: translateY(-50%);
  color: var(--color-texto-secundario);
  font-size: 0.9rem;
  pointer-events: none;
  transition: color 0.3s ease;
}

.campo__control input,
.campo__control select,
.campo__control textarea {
  display: block;
  width: 100%;
  padding: 11px 14px;
  border: 1px solid var(--color-borde);
  border-radius: 10px;
  background-color: transparent;
  color: var(--bs-body-color);
  font-size: 1rem;
  line-height: 1.5;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.campo__control input,
.campo__control select {
  padding-left: 9%;
}

/* select sin la flecha nativa; se usa un icono propio a la derecha */
.campo__control select {
  padding-right: 9%;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
}

/* la opción "Selecciona un servicio" se ve gris, como un placeholder */
.campo__control select:invalid {
  color: var(--color-texto-secundario);
}

.campo__control select option {
  background-color: var(--bs-body-bg);
  color: var(--bs-body-color);
}

.campo__control > .campo__flecha {
  left: auto;
  right: 4%;
  font-size: 0.75rem;
}

.campo__control textarea {
  min-height: 140px;
  resize: vertical;
}

.campo__control input::placeholder,
.campo__control textarea::placeholder {
  color: var(--color-texto-secundario);
  opacity: 0.6;
}

.campo__control input:focus,
.campo__control select:focus,
.campo__control textarea:focus {
  outline: none;
  border-color: var(--color-secundario);
  box-shadow: 0 0 0 3px rgba(15, 151, 247, 0.12);
}

.campo__control:focus-within > i {
  color: var(--color-secundario);
}

/* =========== Botón y estado ================= */
.contacto-btn {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 10px 26px !important;
  font-size: 0.95rem !important;
  font-weight: 600;
}

.contacto-estado {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 0.9rem;
  font-weight: 500;
}

.contacto-estado--exito {
  color: #198754;
}

.contacto-estado--error {
  color: #dc3545;
}

[data-bs-theme="dark"] .contacto-estado--exito {
  color: #4ade80;
}

[data-bs-theme="dark"] .contacto-estado--error {
  color: #f87171;
}

@media (prefers-reduced-motion: reduce) {
  .punto-activo::after {
    animation: none;
  }
}

/* =========== Responsive ================= */
@media (max-width: 991.98px) {
  .contacto-layout {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .contacto-intro {
    padding-top: 0;
  }

  /* el formulario ocupa todo el ancho, el icono necesita menos espacio relativo */
  .campo__control input,
  .campo__control select {
    padding-left: 6%;
  }

  .campo__control select {
    padding-right: 6%;
  }
}

@media (max-width: 768px) {
  .seccion-titulos {
    font-size: 2rem !important;
  }

  .seccion-subtitulo {
    max-width: 90%;
  }
}

@media (max-width: 576px) {
  .seccion-titulos {
    font-size: 1.75rem !important;
  }

  .seccion-subtitulo {
    max-width: 100%;
  }

  .contacto-intro__titulo {
    font-size: 1.4rem;
  }

  .contacto-intro__texto {
    font-size: 15px;
  }

  .contacto-form {
    padding: 7% 6%;
    border-radius: 12px;
  }

  .campo__control input,
  .campo__control select {
    padding-left: 12%;
  }

  .campo__control select {
    padding-right: 12%;
  }

  /* 16px evita el zoom automático de iOS al enfocar */
  .campo__control input,
  .campo__control select,
  .campo__control textarea {
    font-size: 16px;
  }

  /* botón a ancho completo para que sea fácil de tocar */
  .contacto-btn {
    align-self: stretch;
  }
}
</style>

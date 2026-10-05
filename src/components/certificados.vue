<script setup>
import certificados from '../data/certificadosData.js'
</script>

<template>
  <!-- seccion de certificados -->
  <section id="certificados" class="seccion-certificados py-5">
    <div class="container">

      <!-- encabezado de la seccion -->
      <header class="text-center mb-5">
        <h2 data-aos="fade-down" class="seccion-titulos p-2">Certificados</h2>
        <p data-aos="fade-up" class="text seccion-subtitulo mx-auto mb-0">
          Cursos y certificaciones que respaldan mi formación continua.
        </p>
      </header>

      <!-- grid de certificados -->
      <ul v-if="certificados.length" class="certificados-grid">
        <li v-for="(cert, i) in certificados" :key="i" data-aos="fade-up" :data-aos-delay="(i % 3) * 100">
          <article class="certificado-card">

            <!-- vista previa (solo visual; el certificado se abre desde "Ver credencial") -->
            <div class="certificado-card__preview">
              <img v-if="cert.imagen" :src="cert.imagen" :alt="cert.titulo" loading="lazy" />
              <i v-else :class="cert.icono || 'fa-solid fa-award'" aria-hidden="true"></i>
            </div>

            <div class="certificado-card__body">
              <p class="certificado-card__emisor">{{ cert.emisor }}</p>
              <h3 class="certificado-card__titulo">{{ cert.titulo }}</h3>
              <p v-if="cert.detalle" class="certificado-card__detalle">{{ cert.detalle }}</p>

              <ul class="certificado-card__meta">
                <li>
                  <i class="fa-regular fa-calendar" aria-hidden="true"></i>
                  {{ cert.fecha }}
                </li>
                <li v-if="cert.duracion">
                  <i class="fa-regular fa-clock" aria-hidden="true"></i>
                  {{ cert.duracion }}
                </li>
              </ul>

              <ul v-if="cert.habilidades?.length" class="certificado-card__skills" aria-label="Habilidades">
                <li v-for="skill in cert.habilidades" :key="skill" class="skill-tag">{{ skill }}</li>
              </ul>

              <a v-if="cert.url" :href="cert.url" target="_blank" rel="noopener" class="certificado-card__link">
                Ver credencial
                <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              </a>
            </div>

          </article>
        </li>
      </ul>

      <!-- estado vacío -->
      <p v-else class="certificados-vacio">
        <i class="fa-solid fa-award" aria-hidden="true"></i>
        Próximamente agregaré mis certificados.
      </p>

    </div>
  </section>
</template>

<style scoped>
.seccion-certificados {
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

/* =========== Grid ================= */
/* flex centrado: si hay menos de 3 certificados no queda un hueco a la derecha */
.certificados-grid {
  --gap: 1.5rem;

  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--gap);
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.certificados-grid > li {
  flex: 0 1 calc((100% - 2 * var(--gap)) / 3);
  min-width: 0;
}

/* =========== Tarjeta ================= */
.certificado-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--color-borde);
  border-radius: 16px;
  background-color: var(--color-superficie);
  transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
}

.certificado-card:hover {
  border-color: var(--color-secundario);
  box-shadow: var(--sombra-card);
  transform: translateY(-3px);
}

/* vista previa plana; sin imagen muestra solo un icono */
.certificado-card__preview {
  display: grid;
  place-items: center;
  width: 100%;
  /* 4:3 coincide con la proporción de los certificados de Udemy */
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-bottom: 1px solid var(--color-borde);
  background-color: var(--color-superficie-alt);
  color: var(--color-texto-secundario);
  font-size: 2.5rem;
}

.certificado-card__preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.certificado-card:hover .certificado-card__preview img {
  transform: scale(1.04);
}

.certificado-card__body {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.75rem;
  padding: 7%;
}

.certificado-card__emisor {
  margin: 0;
  color: var(--color-secundario);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.certificado-card__titulo {
  margin: 0;
  font-family: var(--font-heading);
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--bs-emphasis-color);
}

.certificado-card__detalle {
  margin: 0;
  color: var(--color-texto-secundario);
  font-size: 0.875rem;
}

.certificado-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--color-texto-secundario);
  font-size: 0.875rem;
}

.certificado-card__meta li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* etiquetas con el mismo estilo que en experiencia */
.certificado-card__skills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.skill-tag {
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid rgba(15, 151, 247, 0.35);
  background-color: rgba(15, 151, 247, 0.08);
  color: var(--color-secundario);
  font-size: 0.75rem;
  font-weight: 600;
}

/* enlace al final de la tarjeta */
.certificado-card__link {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 0.5rem;
  color: var(--color-secundario);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
}

.certificado-card__link i {
  font-size: 0.75rem;
  transition: transform 0.3s ease;
}

.certificado-card__link:hover i {
  transform: translate(2px, -2px);
}

/* =========== Estado vacío ================= */
.certificados-vacio {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 0;
  padding: 5%;
  border: 1px dashed var(--color-borde);
  border-radius: 16px;
  color: var(--color-texto-secundario);
}

@media (prefers-reduced-motion: reduce) {

  .certificado-card:hover,
  .certificado-card:hover .certificado-card__preview img,
  .certificado-card__link:hover i {
    transform: none;
  }
}

/* =========== Responsive ================= */
@media (max-width: 991.98px) {
  .certificados-grid > li {
    flex-basis: calc((100% - var(--gap)) / 2);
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

  .certificados-grid {
    --gap: 1.25rem;
  }

  .certificados-grid > li {
    flex-basis: 100%;
  }

  .certificado-card {
    border-radius: 12px;
  }

  .certificado-card__body {
    padding: 6%;
  }

  .certificado-card__titulo {
    font-size: 1.1rem;
  }
}
</style>

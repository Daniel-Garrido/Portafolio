<script>
import SobreMi from '../components/sobre-mi.vue'
import Habilidades from '../components/habilidades.vue'
import Formulario from '../components/formulario.vue'
import Proyectos from '../components/proyectos.vue'
import FooterComp from '../components/footer.vue'
import Inicio from '../components/inicio.vue'
import Experiencia from '../components/experiencia.vue'
import Certificados from '../components/certificados.vue'

export default {
  components: {
    Inicio,
    SobreMi,
    Habilidades,
    Formulario,
    Proyectos,
    FooterComp,
    Experiencia,
    Certificados
  }
}
</script>

<template>
  <div>
    <inicio />
    <experiencia />
    <sobre-mi />
    <proyectos />
    <habilidades />
    <certificados />
    <formulario />
    <footer-comp />
  </div>
</template>


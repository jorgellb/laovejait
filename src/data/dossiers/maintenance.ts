import type { MaintenanceBlock } from "./types.ts";

export const maintenanceBySlug: Record<string, MaintenanceBlock> = {
  vera: {
    eyebrow: "CUOTA Y REVISIÓN",
    title: "Mantenimiento informático para empresas en Vera",
    lead: "En Vera el trabajo se corta igual si el PC del mostrador se queda sin disco que si la impresora del muelle deja de verse desde administración. Un contrato de mantenimiento pone fecha a esas revisiones y deja la asistencia en un canal conocido, con la cuota y las intervenciones escritas antes de empezar.",
    development:
      "El alcance cubre oficina y almacén: sobremesa, portátiles, actualizaciones, estado de la protección, copias, conectividad e impresoras compartidas. Si el puesto lo necesita y el contrato lo nombra, entra la limpieza física. Una pieza que no esté en ese texto sale en un presupuesto distinto.",
    cta: "Para dejar por escrito las revisiones de un comercio o un almacén de Vera, el presupuesto parte del recuento de equipos.",
  },
  mojacar: {
    eyebrow: "RECEPCIÓN Y DESPACHO",
    title: "Soporte y mantenimiento de equipos para negocios de Mojácar",
    lead: "En muchos negocios de Mojácar el día pasa por recepción, por un portátil de dirección y por la impresora de reservas. Cuando esos puestos van lentos o se quedan sin actualizar, el mostrador espera. El contrato revisa esos equipos con la periodicidad que se firme.",
    development:
      "El servicio sigue siendo el de oficina: ordenadores, programas, actualizaciones, copias, red del despacho e impresoras. No se convierte en un paquete de habitaciones ni en la red de quien se aloja. La visita, cuando hace falta, se acuerda en el mismo documento que el resto de la asistencia.",
    cta: "Un comercio, un despacho o una recepción pequeña en Mojácar puede pedir el presupuesto indicando cuántos equipos entran.",
  },
  garrucha: {
    eyebrow: "OFICINA DE PASEO",
    title: "Contrato de mantenimiento para comercios y oficinas de Garrucha",
    lead: "En el puerto y en el paseo de Garrucha, un comercio o un despacho corto vive de un par de ordenadores, el correo y la impresora. El mantenimiento contratado mira esos puestos con calendario, para adelantarse al fallo que aparece en mitad del servicio.",
    development:
      "Se revisan rendimiento, espacio, programas instalados, parches y el estado de la protección. La red y las impresoras entran si el contrato las nombra. Las copias se comprueban como tarea ejecutada; abrir un archivo recuperado es otra prueba, y solo si se ha contratado.",
    cta: "El presupuesto de un local de Garrucha se cierra con el inventario real. La factura de la cuota incluye IVA y lo que quede fuera se cita aparte.",
  },
  "huercal-overa": {
    eyebrow: "PARQUE DE EMPRESA",
    title: "Revisiones periódicas de equipos en empresas de Huércal-Overa",
    lead: "Huércal-Overa junta administración de avenida, nave y empresas de servicios. Lo habitual son varios puestos sobre el mismo programa de gestión. El contrato pone fecha a la revisión de ese parque y abre un canal de soporte; la cuota se acuerda después de ver los equipos.",
    development:
      "Entra lo firmado: ordenadores, actualizaciones, comprobación de copias, conectividad, recursos compartidos e impresoras de red. Un servidor se revisa cuando forma parte del alcance. De esa revisión salen recomendaciones, no un plazo de vigilancia que la página no documenta.",
    cta: "Consultar el contrato para una empresa de Huércal-Overa empieza por decir cuántos equipos hay y si existe servidor o solo puestos.",
  },
  "cuevas-del-almanzora": {
    eyebrow: "NÚCLEO Y ALMACÉN",
    title: "Mantenimiento de puestos y copias en Cuevas del Almanzora",
    lead: "Cuando la administración y el almacén en Cuevas del Almanzora no comparten edificio, conviene la misma periodicidad en los ordenadores de los dos sitios. El contrato fija ese calendario y el canal de asistencia, con el alcance escrito equipo por equipo.",
    development:
      "El trabajo es rendimiento, discos, programas, parches, protección, copias y la red que une despacho e impresoras. Permisos y carpetas compartidas se miran si el contrato los incluye. Una pieza nueva se valora en un presupuesto propio, separado de la cuota.",
    cta: "Si la empresa quiere fijar revisiones y soporte en Cuevas del Almanzora, el documento detalla intervenciones, canales y exclusiones.",
  },
  pulpi: {
    eyebrow: "NAVE Y DESPACHO",
    title: "Equipos de oficina bajo contrato en naves y comercios de Pulpí",
    lead: "En Pulpí el puesto de administración convive con el de almacén y, a menudo, con un programa que no puede quedarse colgado a media jornada. El contrato programa la revisión de esos ordenadores y deja escrito cuántas intervenciones cubre.",
    development:
      "La nave usa el mismo servicio que el despacho: equipos, actualizaciones, comprobación de copias y la red o las impresoras si están nombradas. Una copia que termina sin error no demuestra que el albarán se pueda abrir de nuevo. Esa comprobación de recuperación se contrata de forma explícita.",
    cta: "La cuota mensual o anual de un negocio de Pulpí se calcula por el número de dispositivos y no figura publicada en esta ficha.",
  },
  carboneras: {
    eyebrow: "LOCAL Y MOSTRADOR",
    title: "Mantenimiento informático de mostrador y oficina en Carboneras",
    lead: "Carboneras mezcla comercio de temporada y despachos pequeños. El ordenador de mostrador, el portátil de gestiones y la impresora del local son el objeto de este contrato, con la misma lista de trabajos que en el resto de la comarca.",
    development:
      "Los equipos incluidos se revisan con la periodicidad firmada. Las actualizaciones se aplican procurando no cortar el trabajo, y se anota el estado de la protección. El soporte es remoto o presencial según el texto del contrato. Las copias se comprueban como tareas ejecutadas, no como archivo ya recuperado.",
    cta: "Pedir el contrato en Carboneras requiere el recuento de equipos y la lista de lo que se quiere cubrir, sea el local amplio o un despacho de una persona.",
  },
  antas: {
    eyebrow: "COMERCIO Y ALMACÉN",
    title: "Contrato de mantenimiento para almacenes y comercios de Antas",
    lead: "En Antas es frecuente que un solo ordenador sostenga el correo, las facturas y la impresora del almacén. El mantenimiento contratado revisa ese parque con calendario, antes de que el disco avise el día de más carga.",
    development:
      "La revisión mira rendimiento, almacenamiento, archivos temporales y programas que ya no se usan, y señala el equipo que pide reparación o ampliación. La limpieza física entra cuando el puesto lo requiere y el contrato la contempla. Ampliar memoria o cambiar el disco se propone antes de hablar de un equipo nuevo.",
    cta: "En un comercio o un almacén de Antas, consultar el contrato aclara qué intervenciones van dentro y cuáles se cotizan como trabajo suelto.",
  },
  turre: {
    eyebrow: "OFICIO Y GESTIÓN",
    title: "Mantenimiento de ordenadores para negocios de Turre",
    lead: "Turre junta oficios, gestión de alquiler y despachos de pocos puestos. Un fallo en ese ordenador deja a la persona sin herramienta. El contrato agrupa la revisión de esos PCs y el canal de soporte, con las condiciones firmadas de antemano.",
    development:
      "Taller y oficina comparten el mismo alcance: ordenadores, actualizaciones, copias, impresoras y la conexión de la red local. De la revisión salen recomendaciones de memoria o de disco, para sustituir solo el equipo que ya no da más de sí.",
    cta: "El presupuesto en Turre parte de ese recuento corto. La factura de la cuota lleva IVA y los trabajos extra se presentan en un presupuesto separado.",
  },
  bedar: {
    eyebrow: "POCOS PUESTOS",
    title: "Soporte contratado de equipos para negocios de Bédar",
    lead: "Los negocios de Bédar caben en pocos puestos: el ordenador de un alojamiento, el de un autónomo o el de un comercio pequeño. El mantenimiento les da una revisión periódica y un canal de asistencia, dimensionado a ese tamaño.",
    development:
      "Se mira lentitud, espacio en disco, programas instalados y si el sistema pide parches. Las copias se revisan en tres cosas concretas: si la tarea se ejecutó, si dejó error y si queda sitio libre. Probar que un documento vuelve forma parte del trabajo solo cuando esa prueba está escrita en el contrato.",
    cta: "Quien lleve un negocio en Bédar puede pedir presupuesto indicando cuántos equipos entran y si la impresora queda cubierta o solo los PCs.",
  },
  lubrin: {
    eyebrow: "INTERIOR Y PUESTO",
    title: "Revisión y soporte de ordenadores para negocios de Lubrín",
    lead: "En Lubrín un comercio, una almazara pequeña o un autónomo dependen de que el ordenador arranque cuando abre el negocio. El contrato coloca esas revisiones en el calendario y define la asistencia, remota o con visita, según lo firmado.",
    development:
      "Los controles son los de una oficina de la comarca: rendimiento, actualizaciones, protección, copias y red del local. Si el equipo se queda corto, la recomendación habitual es ampliar memoria o cambiar el almacenamiento, y dejar la compra completa para cuando el puesto ya no se puede sostener.",
    cta: "Consultar el contrato en Lubrín sirve para dejar por escrito la periodicidad, los canales de contacto y las actuaciones que quedan fuera de la cuota.",
  },
  "los-gallardos": {
    eyebrow: "TALLER Y MESA",
    title: "Mantenimiento informático para taller y oficina en Los Gallardos",
    lead: "Los Gallardos combina taller, logística ligera y comercio de paso. La oficina de esos negocios es un puñado de ordenadores, una impresora y carpetas compartidas. El mantenimiento contratado revisa ese conjunto para que la llamada no llegue siempre con la avería ya hecha.",
    development:
      "Dentro del contrato entran los puestos, las actualizaciones, la comprobación de copias y la conectividad de la oficina. El recambio y la reparación se tratan como trabajos con presupuesto propio. Un tiempo de respuesta, si se quiere, tiene que figurar en el documento que se firma.",
    cta: "El presupuesto de un negocio de Los Gallardos se cierra con el número de dispositivos y con la lista de lo que la cuota no absorbe.",
  },
};

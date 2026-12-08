import type { OfficeDesk } from "./types.ts";

export const officeBySlug: Record<string, OfficeDesk> = {
  vera: {
    eyebrow: "PUESTO DE MOSTRADOR",
    title: "También se formatea, se imprime y se aligera el PC del comercio",
    lead: "En Vera el trabajo de oficina ocurre en el mismo local que cobra: reinstalar el sistema, dejar la impresora en su sitio, quitar lentitud y que el correo de la gestoría salga.",
    tasks: [
      {
        label: "Reinstalar el sistema del mostrador",
        detail:
          "Si el Windows del comercio acumula pruebas y barras de herramientas, se hace una instalación limpia y solo vuelven los programas que facturan.",
      },
      {
        label: "Impresora de tickets y multifunción",
        detail:
          "Se instalan controladores, se comparte la multifunción de oficina y la de tickets queda en otro nombre para que nadie imprima la cuenta en el albarán.",
      },
      {
        label: "Protección que no frene la caja",
        detail:
          "Se mira qué antivirus hay, se retira el que solo abre ventanas y se deja una protección que no pare el cobro.",
      },
      {
        label: "Aligerar el puesto que va lento",
        detail:
          "Arranque eterno, disco justo y programas que se abren solos. Se recorta eso para que el mostrador no espere al equipo.",
      },
      {
        label: "Buzones del comercio en el puesto",
        detail:
          "Se configura el correo en el PC, se revisan claves repetidas y se comprueba que los PDF llegan a quien lleva la gestoría.",
      },
      {
        label: "Facturación, Office y lo que imprime",
        detail:
          "La licencia de ofimática y el programa de facturación se instalan con la cuenta del negocio, no con un acceso prestado.",
      },
      {
        label: "Mudar el escritorio a un PC nuevo",
        detail:
          "Al cambiar el equipo se pasan certificados, favoritos y la carpeta de trabajo, y se prueba que la impresora sigue saliendo.",
      },
      {
        label: "Parches fuera de la hora de caja",
        detail:
          "Windows se actualiza cuando el mostrador está cerrado, para que un reinicio no corte un cobro.",
      },
      {
        label: "Permisos entre mostrador y muelle",
        detail:
          "Quien cobra ve sus carpetas. Quien está en el muelle no recorre la contabilidad entera.",
      },
      {
        label: "Copia del escritorio y factura borrada",
        detail:
          "Los documentos del puesto se copian fuera del PC y, si desaparece una factura, se intenta rescatar antes de rehacerla.",
      },
      {
        label: "Usuario por persona y baja del que se fue",
        detail:
          "Cada quien del comercio entra con su usuario. La cuenta de quien ya no está se cierra y el correo lleva un segundo factor.",
      },
      {
        label: "Doble pantalla, escáner y sesión remota",
        detail:
          "Se dejan dos monitores si el puesto lo pide, el escáner de albaranes y una entrada remota para no venir por un controlador.",
      },
    ],
  },
  mojacar: {
    eyebrow: "RECEPCIÓN",
    title: "El PC de recepción también se limpia, se protege y se pone al día",
    lead: "En Mojácar el informático de oficina es el que deja recepción operativa: sistema rehecho, impresora de reservas, malware fuera y un equipo que no se arrastra en el check-in.",
    tasks: [
      {
        label: "Windows de recepción que ya no arranca limpio",
        detail:
          "Cuando el equipo de mostrador tarda o se cuelga al abrir el programa de reservas, se reinstala y se devuelve solo lo que recepción usa.",
      },
      {
        label: "Cola de impresión de reservas y facturas",
        detail:
          "Se deja una impresora para el parte del día y otra, si existe, para facturas, con el controlador correcto y sin cola atascada.",
      },
      {
        label: "Limpiar malware en el PC de recepción",
        detail:
          "Un anuncio o un adjunto raro se trata en ese equipo. Se quita la infección y se revisa que la protección quede activa.",
      },
      {
        label: "Devolver velocidad al equipo de mostrador",
        detail:
          "Se aligera el arranque y se cierra lo que recepción no necesita abierto, para que el check-in no espere al disco.",
      },
      {
        label: "Correo de reservas en recepción",
        detail:
          "El buzón de reservas se configura en el puesto, con firma y con una clave que no es la del Wi-Fi de huéspedes.",
      },
      {
        label: "PMS, Office y el programa de caja",
        detail:
          "Se instalan con la licencia del establecimiento y se comprueba que imprimen y exportan, no solo que se abren.",
      },
      {
        label: "Cambiar el equipo de recepción sin perder reservas",
        detail:
          "El puesto nuevo hereda accesos, impresora y la carpeta de partes. Lo demás no se arrastra por inercia.",
      },
      {
        label: "Actualizaciones cuando no hay check-in",
        detail:
          "Los parches se aplican en el hueco del día, no cuando hay cola en el mostrador.",
      },
      {
        label: "Carpetas de recepción que el personal de piso no recorre",
        detail:
          "Reservas y facturas viven en un sitio con permisos. El resto del personal no entra ahí por costumbre.",
      },
      {
        label: "Recuperar un documento de recepción",
        detail:
          "Si se borra un parte o un PDF de grupo, se busca en la copia del puesto antes de pedirlo otra vez al cliente.",
      },
      {
        label: "Claves de recepción que no son la de todo el hotel",
        detail:
          "Cada turno puede tener su usuario. La contraseña pegada en el monitor se retira y el correo queda con verificación.",
      },
      {
        label: "Webcam de recepción y ayuda a distancia",
        detail:
          "Cámara para una llamada con central, segunda pantalla si hace falta, y una sesión remota para un fallo de programa.",
      },
    ],
  },
  garrucha: {
    eyebrow: "PC DE CAJA",
    title:
      "En la sala el ordenador se formatea, imprime y se protege entre servicios",
    lead: "En Garrucha el puesto de oficina es el de caja y el de gerencia: dejar el sistema a cero, que la impresora de cuenta responda y que un virus no abra ventanas a mediodía.",
    tasks: [
      {
        label: "Dejar el PC de caja a cero",
        detail:
          "Si el equipo de cobro va heredando programas de años, se reinstala entre servicios y se prueba un ticket antes de abrir la sala.",
      },
      {
        label: "Impresora de comandas y de cuenta",
        detail:
          "Se separan colas: la de cocina o barra y la de la cuenta del cliente, con papel y controlador que el personal reconoce.",
      },
      {
        label: "Antivirus del terminal de cobro",
        detail:
          "Se limpia lo que se haya colado por un correo y se deja una protección que no bloquee el TPV en hora punta.",
      },
      {
        label: "Recortar lo que arranca solo en hora de servicio",
        detail:
          "El PC de caja no necesita diez programas al encender. Se deja el arranque corto para que el cobro esté listo.",
      },
      {
        label: "Cuentas de correo de sala y gerencia",
        detail:
          "Reservas y proveedores no comparten el mismo buzón del PC de barra. Cada cuenta se configura donde se lee.",
      },
      {
        label: "TPV, carta y ofimática de gerencia",
        detail:
          "El programa de cobro se reinstala en su puesto. Office, si gerencia lo usa, va en otro equipo o con otra sesión.",
      },
      {
        label: "Sustituir el PC de caja y que el cobro siga",
        detail:
          "El equipo nuevo se prueba con un cobro de ensayo, la impresora y el cajón antes de la primera mesa.",
      },
      {
        label: "Reinicios entre servicio y servicio",
        detail:
          "Las actualizaciones de Windows se meten en el hueco de la tarde, no con el comedor lleno.",
      },
      {
        label: "Archivos de gerencia fuera de la red de sala",
        detail:
          "Facturas y nóminas no quedan en el escritorio del PC que ve el camarero. Se mueven a una carpeta con acceso corto.",
      },
      {
        label: "Copia de los PDF de caja",
        detail:
          "Los cierres y las facturas del terminal se copian fuera de ese PC, y un archivo borrado se busca ahí primero.",
      },
      {
        label: "Accesos de sala y de gerencia, distintos",
        detail:
          "Quien cierra caja no entra en la cuenta del gerente. Las claves compartidas en un grupo de mensajes se cambian.",
      },
      {
        label: "Lector, cajón y conexión remota del PC de caja",
        detail:
          "Se revisan lector de tarjetas, cajón y, si el fallo es de programa, se entra en remoto sin esperar a la noche.",
      },
    ],
  },
  "huercal-overa": {
    eyebrow: "ADMINISTRACIÓN",
    title: "El puesto de facturación se reinstala, se protege y se deja ágil",
    lead: "En Huércal-Overa el informático de oficina trabaja el PC donde vive el ERP: instalación limpia, multifunción, endpoint y un arranque que no se come la mañana.",
    tasks: [
      {
        label: "Instalación limpia del puesto de administración",
        detail:
          "El PC que abre el ERP se reinstala cuando ya no es fiable, y se comprueba el acceso al programa antes de devolverlo.",
      },
      {
        label: "Multifunción de albaranes y de avenida",
        detail:
          "Se deja la impresora de red con bandejas claras y el escáner guardando PDF en la carpeta que administración ya usa.",
      },
      {
        label: "Endpoint en los puestos de la empresa",
        detail:
          "Cada PC de oficina lleva protección gestionada, no un antivirus distinto descargado por cada persona.",
      },
      {
        label: "Quitar la lentitud del PC de facturación",
        detail:
          "Se revisan disco, memoria y lo que arranca con Windows hasta que el ERP deja de tardar minutos en abrir.",
      },
      {
        label: "Outlook y buzones de la empresa",
        detail:
          "Las cuentas se configuran en el perfil de cada quien, con archivo local controlado y sin reenvíos olvidados.",
      },
      {
        label: "ERP, Office y licencias con nombre",
        detail:
          "Ofimática y el cliente del programa de gestión se instalan con la licencia asignada, y se anota en qué puesto está.",
      },
      {
        label: "Migrar el puesto sin romper el acceso al ERP",
        detail:
          "El equipo nuevo recibe perfil, impresora y el acceso al programa. No se copia el disco entero por si acaso.",
      },
      {
        label: "Ventana de parches en administración",
        detail:
          "Las actualizaciones se agrupan un día fijo, fuera del cierre de mes, y se comprueba que el puesto vuelve a entrar.",
      },
      {
        label: "Recursos compartidos de avenida y de nave",
        detail:
          "La carpeta de facturas y la de almacén no son el mismo recurso abierto. Cada grupo ve lo suyo.",
      },
      {
        label: "Recuperación de un Excel de facturación",
        detail:
          "Hay copia del puesto. Si alguien pisa una hoja, se restaura esa versión en lugar de rehacer el mes.",
      },
      {
        label: "Cuentas nominales y segundo factor en el correo",
        detail:
          "Nadie trabaja con el usuario del administrador. El buzón de la empresa exige un segundo paso.",
      },
      {
        label: "Monitores, auriculares y soporte remoto del puesto",
        detail:
          "Se ajustan pantallas para quien concilia facturas y se deja acceso remoto para un fallo que no pide visita.",
      },
    ],
  },
  "cuevas-del-almanzora": {
    eyebrow: "DESPACHO DE SEDE",
    title:
      "En la sede el ordenador se vuelve a montar, imprime y se puede abrir desde el campo",
    lead: "En Cuevas del Almanzora el puesto de oficina está en el núcleo y a veces lo consulta quien está fuera: sistema rehecho, escáner, malware y carpetas que llegan al centro de trabajo.",
    tasks: [
      {
        label: "Volver a montar el sistema del despacho",
        detail:
          "El PC de sede se reinstala cuando ya no es de fiar y se prueban el programa de gestión y la impresora el mismo día.",
      },
      {
        label: "Impresora del despacho y escáner de campo",
        detail:
          "La multifunción de sede queda en red. El escáner deja el PDF en una carpeta, no en un escritorio que nadie más ve.",
      },
      {
        label: "Quitar infecciones del portátil de sede",
        detail:
          "Si un adjunto de un proveedor ha dejado el equipo raro, se limpia y se revisa qué cuentas quedaron abiertas.",
      },
      {
        label: "Agilizar el equipo que abre el programa de gestión",
        detail:
          "Se quita lo que arranca de más y se revisa el disco para que el programa no tarde más que el propio trabajo.",
      },
      {
        label: "Correo de sede que también abre el campo",
        detail:
          "El buzón se configura en el despacho y, si hace falta, en un portátil con la misma cuenta y sin copiar la contraseña en un papel.",
      },
      {
        label: "Programa de gestión y visores de PDF",
        detail:
          "Se instala lo necesario para albaranes y certificados, con la licencia del negocio y un acceso de prueba.",
      },
      {
        label: "Trasladar certificados y carpetas a otro portátil",
        detail:
          "Al cambiar de equipo se mueven certificados digitales, firmas y la carpeta de trabajo, y se comprueba el certificado con una prueba.",
      },
      {
        label: "Actualizar en sede, no a mitad de un albarán",
        detail:
          "Los parches se aplican al cerrar el despacho. Al día siguiente se verifica que el programa sigue entrando.",
      },
      {
        label: "Carpeta de sede visible desde el centro de trabajo",
        detail:
          "Quien está en finca ve la carpeta que le toca, no el disco entero de administración.",
      },
      {
        label: "Traer de vuelta un PDF borrado en sede",
        detail:
          "La copia del puesto permite rescatar un certificado o un albarán borrado sin rehacer el escaneo.",
      },
      {
        label: "Contraseña de sede que no viaja en un papel",
        detail:
          "Las claves del despacho se cambian si han circulado y cada persona entra con su usuario.",
      },
      {
        label: "Escáner de certificados y entrada remota al despacho",
        detail:
          "Se deja el escáner guardando donde toca y una sesión remota para cuando el fallo no justifica el desplazamiento.",
      },
    ],
  },
  pulpi: {
    eyebrow: "OFICINA DE NAVE",
    title:
      "El PC de administración de la nave se rehace, se etiqueta y se aligera",
    lead: "En Pulpí el informático de oficina está al lado de la línea: reinstalar el puesto, dejar la etiquetadora, quitar malware y que el arranque no se coma el turno.",
    tasks: [
      {
        label: "Rehacer el disco del PC de oficina",
        detail:
          "Cuando el equipo de administración ya no es estable, se reinstala el sistema y se devuelve el acceso a albaranes y correo.",
      },
      {
        label: "Etiquetadora y impresora de oficina",
        detail:
          "La de etiquetas y la de documentos no comparten una cola confusa. Cada una tiene su controlador y su prueba de impresión.",
      },
      {
        label: "Motor antimalware en administración",
        detail:
          "El puesto que abre correo de proveedores lleva protección al día y se limpia si ya hay algo residente.",
      },
      {
        label: "Limpieza de arranque en el puesto de oficina",
        detail:
          "Se quitan programas que arrancan solos para que, al empezar el turno, el PC ya esté en el programa y no en un aviso.",
      },
      {
        label: "Buzón de administración y de calidad",
        detail:
          "Si son dos cuentas, se configuran en perfiles distintos para que un parte de calidad no se mezcle con una factura.",
      },
      {
        label: "Ofimática y el programa que lee básculas",
        detail:
          "Se instala lo que la oficina usa de verdad y se anota la licencia. Lo que nadie abre desde hace un año no vuelve.",
      },
      {
        label: "Pasar el puesto de oficina a un equipo nuevo",
        detail:
          "El PC nuevo recibe impresoras, correo y la carpeta de albaranes. Se hace un cierre de prueba antes de retirar el viejo.",
      },
      {
        label: "Parches al acabar el turno de oficina",
        detail:
          "Windows se actualiza cuando administración ha cerrado, no mientras se están sacando albaranes.",
      },
      {
        label: "Unidades de oficina y de calidad, no un disco suelto",
        detail:
          "Cada grupo tiene su carpeta. Un USB que viaja por la nave deja de ser el archivo oficial.",
      },
      {
        label: "Copia del puesto y recuperación de un albarán local",
        detail:
          "Además de la copia de la nave, el PC de oficina tiene la suya. Un archivo borrado en local se busca ahí.",
      },
      {
        label: "Usuarios de campaña que se dan de baja",
        detail:
          "Quien entra en temporada tiene usuario con fecha de fin. No se deja la clave del administrador en un pósit.",
      },
      {
        label: "Segunda pantalla y diagnóstico remoto del PC de oficina",
        detail:
          "Quien concilia albaranes puede trabajar a dos pantallas, y un fallo de programa se mira en remoto.",
      },
    ],
  },
  carboneras: {
    eyebrow: "LOCAL Y OFICINA",
    title:
      "El ordenador de terraza y el de la oficina técnica no se tratan igual",
    lead: "En Carboneras hay dos puestos: el del local de costa y el de quien lleva proyectos. Los dos se reinstalan, imprimen, se protegen y se aligeran, con otra prioridad.",
    tasks: [
      {
        label: "Instalación desde cero en el local",
        detail:
          "El PC de caja o de reservas se deja a cero fuera de temporada y se comprueba ticket e impresora antes de abrir.",
      },
      {
        label: "Fotocopiadora en red y tickets de terraza",
        detail:
          "La multifunción de oficina y la impresora de tickets no salen por el mismo nombre. Cada cola se prueba con una hoja.",
      },
      {
        label: "Suite de seguridad distinta en costa y oficina",
        detail:
          "El puesto de terraza y el de proyectos llevan protección, pero no se mezcla el criterio de uno con el del otro.",
      },
      {
        label: "Disco lleno y programas que se abren solos",
        detail:
          "Se libera espacio y se recorta el arranque para que el equipo del local responda al abrir.",
      },
      {
        label: "Cuentas de correo del hotel y de la oficina técnica",
        detail:
          "Reservas y correo de obra o de proyecto se configuran en puestos distintos, con claves que no se comparten.",
      },
      {
        label: "Programas de obra y de reservas, por separado",
        detail:
          "El software de reservas no se instala en el PC de planos, ni el de mediciones en el de caja, salvo que sea el mismo negocio y el mismo puesto.",
      },
      {
        label: "Cambio de PC en temporada sin apagar el local",
        detail:
          "Si hay que sustituir un equipo en julio, se prepara al lado, se pasan impresora y accesos, y se cambia en el hueco.",
      },
      {
        label: "Actualizar el puesto de invierno, no el de agosto",
        detail:
          "Los parches grandes se hacen cuando el local está bajo. En pico solo se toca lo que ya está fallando.",
      },
      {
        label: "Carpetas de proyecto separadas de las de caja",
        detail:
          "Planos y facturas de terraza no viven en el mismo escritorio compartido. Cada uno tiene su sitio y su permiso.",
      },
      {
        label: "Copia de los archivos del PC, aparte del NAS",
        detail:
          "Aunque haya copia de empresa, el puesto tiene la suya de los documentos que solo están en ese disco.",
      },
      {
        label: "Claves de terraza y de oficina técnica, separadas",
        detail:
          "El personal de sala no entra en el usuario de quien lleva proyectos. Cada baja se cierra.",
      },
      {
        label: "Periféricos de terraza y acceso remoto de invierno",
        detail:
          "Lector, impresora y pantalla se dejan probados. En invierno, lo que sea de programa se cierra en remoto.",
      },
    ],
  },
  antas: {
    eyebrow: "EL PC DE LA MESA",
    title:
      "En Antas casi todo pasa por un ordenador: se formatea, se imprime y se le quita el lastre",
    lead: "El informático de oficina en Antas empieza por ese puesto único: formateo cuando toca, impresora compartida, virus fuera y un arranque que no se coma la mañana de almacén.",
    tasks: [
      {
        label: "Formatear el único PC que lo aguanta todo",
        detail:
          "Si ese Windows es correo, facturas e impresora a la vez, se reinstala con calma y se devuelve solo lo que la empresa abre cada día.",
      },
      {
        label: "Impresora compartida entre almacén y mesa",
        detail:
          "Se deja un nombre claro en la red para que desde el almacén y desde la mesa salga el mismo documento sin pelearse por el controlador.",
      },
      {
        label: "Quitar el virus y el antivirus que solo molesta",
        detail:
          "Se limpia la infección y se sustituye el programa de seguridad que abre publicidad por uno que se actualiza y se calla.",
      },
      {
        label: "El PC tarda una vida en abrir el correo",
        detail:
          "Se revisan disco, arranque y programas residentes hasta que el buzón y la hoja de campaña abren en un tiempo normal.",
      },
      {
        label: "El correo que hoy es la bandeja de facturas",
        detail:
          "Se configura bien la cuenta y, de paso, se saca lo importante a una carpeta. El buzón deja de ser el único cajón.",
      },
      {
        label: "El programa del gestor y la hoja de campaña",
        detail:
          "Se instalan con la licencia que ya pagáis y se comprueba que exportan e imprimen, no solo que el icono aparece.",
      },
      {
        label: "Sustituir el PC único y no dejar la campaña a medias",
        detail:
          "El equipo nuevo se prepara con correo, impresora y documentos antes de apagar el viejo.",
      },
      {
        label: "Dejar Windows al día sin sorpresa un lunes",
        detail:
          "Las actualizaciones se hacen en un rato acordado, se reinicia y se comprueba que al día siguiente el puesto entra.",
      },
      {
        label: "Una carpeta común y permisos con nombre",
        detail:
          "Almacén y oficina ven la carpeta que les toca. Se acaba el disco compartido con permiso para todo el mundo.",
      },
      {
        label: "Si se borra la hoja, poder volver atrás",
        detail:
          "Hay una copia del puesto. Un Excel pisado se restaura de esa copia, no de la memoria de quien lo hizo.",
      },
      {
        label: "Dejar de compartir la contraseña del dueño",
        detail:
          "Quien trabaja a diario tiene su usuario. La clave del administrador no está en un papel bajo el teclado.",
      },
      {
        label: "Ratón, pantalla y una sesión remota cuando no hace falta venir",
        detail:
          "Se revisan pantalla y periféricos básicos, y se deja remoto para un fallo de programa que no pide desplazamiento.",
      },
    ],
  },
  turre: {
    eyebrow: "PORTÁTIL DE GESTIÓN",
    title:
      "Apartamento, taller o despacho: el ordenador de cada uno se trata aparte",
    lead: "En Turre el puesto de oficina cambia con el oficio. Se reconstruye el sistema, se deja la impresora que toca, se quita el malware y se aligera el portátil que acumula temporadas.",
    tasks: [
      {
        label: "Reconstruir el portátil de gestión",
        detail:
          "El equipo donde están reservas o facturas se reinstala cuando ya va justo, y se devuelven solo las cuentas y los programas de ese oficio.",
      },
      {
        label: "Impresora del alquiler y del taller",
        detail:
          "No es la misma cola. El parte del apartamento y la factura del oficio salen por la impresora que cada uno reconoce.",
      },
      {
        label: "Escudo del equipo de reservas",
        detail:
          "Se limpia lo que haya entrado por un enlace y se deja protección en el portátil donde se cobra el alquiler.",
      },
      {
        label: "Aligerar un portátil que acumula temporadas",
        detail:
          "Fotos, instaladores y arranques de más se quitan para que el equipo abra el correo sin el ventilador al máximo.",
      },
      {
        label: "Buzones de reservas y del oficio",
        detail:
          "Si conviven en la misma persona, se configuran como cuentas separadas para no mezclar un huésped con un proveedor.",
      },
      {
        label: "Channel, facturas del taller y Office",
        detail:
          "Se instala lo que ese perfil usa. Un taller no hereda el programa de un hotel, ni al revés.",
      },
      {
        label: "Mudanza de datos entre el portátil viejo y el nuevo",
        detail:
          "Se pasan documentos, correo e impresora. Las cuentas de redes sociales y lo que no es del negocio se quedan fuera.",
      },
      {
        label: "Parches entre temporada y temporada",
        detail:
          "El grueso de actualizaciones se hace cuando no hay llegadas. En agosto solo se toca una incidencia concreta.",
      },
      {
        label: "Reservas, facturas del oficio y fotos, en sitios distintos",
        detail:
          "Cada cosa tiene carpeta. El escritorio deja de ser el archivo del año.",
      },
      {
        label: "Copia del portátil de gestión",
        detail:
          "Reservas y facturas del oficio se copian fuera de ese disco. Un archivo borrado se busca en esa copia.",
      },
      {
        label: "Acceso del gestor de apartamentos y del oficio",
        detail:
          "Si no es la misma persona, no es el mismo usuario. La clave no se manda por un mensaje al grupo familiar.",
      },
      {
        label: "Escáner de DNI del alquiler y ayuda remota",
        detail:
          "Se deja el escáner guardando en su carpeta y una vía remota para un fallo que no exige subir al pueblo.",
      },
    ],
  },
  bedar: {
    eyebrow: "EQUIPO DE LA CASA",
    title:
      "En sierra el ordenador se deja usable: sistema, impresora, virus y poco más",
    lead: "En Bédar el informático de oficina trabaja a escala de un alojamiento o un autónomo: empezar de cero si hace falta, una impresora pequeña, quitar una infección y que el remoto baste.",
    tasks: [
      {
        label: "Empezar de cero el equipo de la casa rural",
        detail:
          "Si el portátil ya no es fiable, se reinstala y se devuelven el correo y la carpeta de reservas, no todo el historial de pruebas.",
      },
      {
        label: "Impresora pequeña y escáner ocasional",
        detail:
          "Se deja imprimiendo el parte o la factura y, si hay escáner, guardando el PDF en un sitio fijo.",
      },
      {
        label: "Limpiar una infección sin formatear a ciegas",
        detail:
          "Primero se ve si basta quitar el malware. Solo se reinstala el sistema si el equipo ya no se sostiene.",
      },
      {
        label: "Quitar peso al equipo pequeño",
        detail:
          "Se aligera el arranque y se borra lo que ocupa disco para que un portátil modesto abra el correo.",
      },
      {
        label: "Correo del alojamiento en el portátil",
        detail:
          "La cuenta se configura ahí, con una clave distinta de la del Wi-Fi de huéspedes.",
      },
      {
        label: "Ofimática justa para el anfitrión",
        detail:
          "Se instala el programa que de verdad se usa para facturas o partes, con licencia, y nada de suites que nadie abre.",
      },
      {
        label: "Cambiar el portátil y llevarse solo lo necesario",
        detail:
          "Al equipo nuevo pasan reservas, correo e impresora. El resto se queda si no es del negocio.",
      },
      {
        label:
          "Actualizaciones en remoto, con cita si el equipo se queda colgado",
        detail:
          "Los parches se intentan a distancia. Si el equipo no vuelve, se programa la visita.",
      },
      {
        label: "Carpeta de reservas que no está solo en el escritorio",
        detail:
          "Los partes viven en una carpeta con copia, no sueltos entre descargas y fotos.",
      },
      {
        label: "Copia sencilla del equipo y rescate de un archivo",
        detail:
          "Una copia fuera del portátil basta para recuperar un PDF borrado. No hace falta un armario de servidores.",
      },
      {
        label: "Una clave del huésped y otra del anfitrión, también en el PC",
        detail:
          "El usuario del equipo de gestión no es la contraseña que se deja en la casa. Son dos cosas distintas.",
      },
      {
        label: "Periféricos justos y remoto antes de subir a sierra",
        detail:
          "Impresora y, si hace falta, una webcam. Lo que sea de programa se mira primero en remoto.",
      },
    ],
  },
  lubrin: {
    eyebrow: "ESCALA DEL PUESTO",
    title:
      "Se reinstala, se imprime y se protege lo que cabe en un negocio pequeño",
    lead: "En Lubrín el informático de oficina no trae un catálogo de hotel. Trae el puesto: sistema limpio, impresora de sobremesa, protección que se actualiza y un PC que vuelve a ir.",
    tasks: [
      {
        label: "Reinstalar sin conservar el desorden",
        detail:
          "Se formatea cuando el equipo ya no merece la pena parchearlo, y se instalan otra vez solo el correo y el programa de cada día.",
      },
      {
        label: "Impresora de sobremesa que vuelve a salir",
        detail:
          "Se quita el controlador roto, se pone el que corresponde y se imprime una página de prueba con quien la usa.",
      },
      {
        label: "Protección básica que sí se actualiza",
        detail:
          "Se deja un antivirus al día y se retira el que caducó o el que solo muestra ofertas.",
      },
      {
        label: "Devolver agilidad sin cambiar de ordenador",
        detail:
          "Antes de proponer un PC nuevo se limpia arranque y disco. Muchas veces con eso el puesto vuelve a servir.",
      },
      {
        label: "Dejar el buzón fuera de ser el único archivo",
        detail:
          "El correo se configura bien y los PDF importantes se guardan en una carpeta, no solo en enviados.",
      },
      {
        label: "Instalar solo el programa que se usa",
        detail:
          "Ofimática o el programa del gestor, con su licencia. No se rellena el escritorio de pruebas.",
      },
      {
        label: "Equipo nuevo con los cuatro archivos que importan",
        detail:
          "Se pasan esos documentos, el correo y la impresora. El resto se pregunta antes de copiarlo.",
      },
      {
        label: "Poner al día el sistema en una visita corta",
        detail:
          "Actualizaciones, reinicio y comprobación de que el programa abre. Si no cabe en la visita, se acaba en remoto.",
      },
      {
        label: "Compartir una carpeta sin abrir todo el disco",
        detail:
          "Si sois dos, hay una carpeta común. El resto del disco no queda compartido con cualquiera de la red.",
      },
      {
        label: "Recuperar un documento sin prometer milagros",
        detail:
          "Si hay copia, se restaura. Si nunca se copió y el disco ha fallado, se dice con claridad.",
      },
      {
        label: "Cuentas con nombre aunque seáis dos",
        detail:
          "Cada persona entra con su usuario. Así se sabe quién borró un archivo y se puede cerrar un acceso.",
      },
      {
        label: "Dejar la webcam y la impresora, y cerrar el resto en remoto",
        detail:
          "Periféricos que fallen se ven en el sitio. Un programa que no abre se intenta primero a distancia.",
      },
    ],
  },
  "los-gallardos": {
    eyebrow: "PUESTO DE NAVE",
    title:
      "En el corredor el PC de oficina se clona, imprime albaranes y no se mezcla con el taller",
    lead: "En Los Gallardos el informático de oficina separa el puesto de administración del de la máquina: reinstalar, impresora de albarán, amenazas fuera y un arranque que no pare el parte.",
    tasks: [
      {
        label: "Clonar o reinstalar el puesto de nave",
        detail:
          "Si el PC de oficina es inestable, se reinstala o se parte de una imagen limpia y se reconectan correo e impresora.",
      },
      {
        label: "Impresora de taller y de albarán",
        detail:
          "La de la oficina y la que pueda haber en el taller tienen colas distintas. Nadie lanza un albarán a la impresora equivocada.",
      },
      {
        label: "Control de amenazas en el PC de oficina",
        detail:
          "Ese puesto abre correo de proveedores. Lleva protección al día y se limpia si ya hay algo que no debería estar.",
      },
      {
        label: "Arranque y disco del puesto de nave",
        detail:
          "Se recorta lo que arranca con Windows y se revisa el espacio para que el parte no espere al disco.",
      },
      {
        label: "Correo de oficina separado del de proveedores",
        detail:
          "La cuenta de administración y la que habla con proveedores se configuran sin mezclar firmas ni reenvíos.",
      },
      {
        label: "Software de taller y hoja de albaranes",
        detail:
          "El programa de la máquina no se instala en el PC de facturas salvo que sea imprescindible, y entonces con su propio usuario.",
      },
      {
        label: "Sustituir el PC de nave y reconectar la impresora",
        detail:
          "El equipo nuevo se prueba con un albarán impreso y el correo abierto antes de retirar el anterior.",
      },
      {
        label: "Parches cuando el taller no depende de ese PC",
        detail:
          "Si la máquina no cuelga de ese Windows, se actualiza al cerrar oficina. Si cuelga, se acuerda el hueco.",
      },
      {
        label: "Carpeta de administración que el proveedor no ve",
        detail:
          "Facturas y nóminas no están en el recurso donde entra quien mantiene una máquina.",
      },
      {
        label: "Copia del PC de oficina y papelera de un albarán",
        detail:
          "El puesto tiene copia propia. Un albarán borrado en local se restaura de ahí si la copia llega a tiempo.",
      },
      {
        label: "Usuario de oficina y usuario del técnico de la máquina",
        detail:
          "Son cuentas distintas. El técnico no hereda el escritorio de quien factura.",
      },
      {
        label: "Pantalla de oficina, lector de taller y sesión remota",
        detail:
          "Se ajustan pantalla y, si existe, el lector. Un fallo de programa del puesto se mira en remoto.",
      },
    ],
  },
};

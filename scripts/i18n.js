/*
 * EduTicTac — sistema d'internacionalització lleuger (català / valencià / castellà).
 * El valencià (va) és una capa sobre el català: només es defineix on difereix.
 *
 * El text per defecte viu a l'HTML en català (funciona sense JavaScript).
 * Aquest fitxer tradueix els elements marcats amb:
 *   - data-i18n            -> textContent
 *   - data-i18n-html       -> innerHTML (per a textos amb enllaços o <strong>)
 *   - data-i18n-aria-label -> atribut aria-label
 *   - data-i18n-placeholder-> atribut placeholder
 *   - data-i18n-title      -> atribut title
 *   - data-i18n-content    -> atribut content (meta description)
 * i els botons de canvi d'idioma amb data-lang.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'edutictac-lang';
  var COOKIE = 'edutictac_language';
  var DEFAULT_LANG = 'ca';
  var SUPPORTED = ['ca', 'va', 'es'];
  var HTML_LANG = { ca: 'ca', va: 'ca-ES-valencia', es: 'es' };

  var TRANSLATIONS = {
    /* ---------- Compartit ---------- */
    'fallback.home': { ca: 'Inici d’EduTicTac', va: 'Inici d’EduTicTac', es: 'Inicio de EduTicTac' },
    'fallback.theme': { ca: 'Tema: automàtic, clar o fosc', va: 'Tema: automàtic, clar o fosc', es: 'Tema: automático, claro u oscuro' },
    'lang.group': { ca: `Idioma`, es: `Idioma` },
    'lang.option.ca': { ca: `Català`, es: `Catalán` },
    'lang.option.va': {
      ca: `Valencià`,
      es: `Valenciano`
    },
    'lang.option.es': { ca: `Castellà`, es: `Castellano` },
    'theme.label.dark': { ca: `Mode fosc`, es: `Modo oscuro` },
    'theme.label.light': { ca: `Mode clar`, es: `Modo claro` },
    'theme.aria.dark': { ca: `Activa el mode fosc`, es: `Activa el modo oscuro` },
    'theme.aria.light': { ca: `Activa el mode clar`, es: `Activa el modo claro` },
    'common.copy': { ca: `Copia`, es: `Copia` },
    'common.copied': { ca: `Copiat`, es: `Copiado` },
    'common.copyError': { ca: `No s'ha pogut copiar`, es: `No se ha podido copiar` },
    'footer.home': { ca: `Inici`, es: `Inicio` },
    'footer.help': { ca: `Ajuda`, es: `Ayuda` },
    'footer.privacy': { ca: `Privacitat`, es: `Privacidad` },
    'footer.cookies': { ca: `Galetes`, va: `Galetes`, es: `Cookies` },
    'footer.terms': { ca: `Termes`, va: `Termes`, es: `Términos` },
    'footer.source': { ca: `Codi font`, es: `Código fuente` },

    /* ---------- Manual bàsic de Commons ---------- */
    "install.manual.button": {"ca": "Manual pas a pas", "es": "Manual paso a paso"},
    "install.manual.title": {"ca": "Manual d’instal·lació", "es": "Manual de instalación"},
    "install.manual.intro": {"ca": "Per a la persona que prepara l’ordinador del centre. L’alumnat no ha d’instal·lar Commons: hi accedeix des del navegador.", "es": "Para la persona que prepara el ordenador del centro. El alumnado no necesita instalar Commons: accede desde el navegador.", "va": "Per a la persona que prepara l’ordinador del centre. L’alumnat no ha d’instal·lar Commons: hi accedix des del navegador."},
    "install.manual.download.title": {"ca": "1. Afig el repositori oficial", "es": "1. Añade el repositorio oficial", "va": "1. Afig el repositori oficial"},
    "install.manual.download.text": {"ca": "Obre una terminal en l’ordinador que serà el servidor. Afig el repositori signat d’EduTicTac amb les ordres que trobaràs més avall. Només cal fer-ho la primera vegada.", "es": "Abre una terminal en el ordenador que será el servidor. Añade el repositorio firmado de EduTicTac con los comandos que encontrarás más abajo. Solo hay que hacerlo la primera vez.", "va": "Obri una terminal en l’ordinador que serà el servidor. Afig el repositori signat d’EduTicTac amb les ordes que trobaràs més avall. Només cal fer-ho la primera vegada."},
    "install.manual.install.title": {"ca": "2. Instal·la Commons amb APT", "es": "2. Instala Commons con APT", "va": "2. Instal·la Commons amb APT"},
    "install.manual.install.text": {"ca": "Amb el repositori afegit, executa esta ordre, introdueix la contrasenya d’administració de l’ordinador i espera que acabi. Es descarregaran els serveis; pot tardar uns minuts.", "es": "Con el repositorio añadido, ejecuta este comando, introduce la contraseña de administración del ordenador y espera a que termine. Se descargarán los servicios; puede tardar unos minutos.", "va": "Amb el repositori afegit, executa esta orde, introdueix la contrasenya d’administració de l’ordinador i espera que acabe. Es descarregaran els serveis; pot tardar uns minuts."},
    "install.manual.restart.title": {"ca": "3. Guarda el codi i reinicia", "es": "3. Guarda el código y reinicia"},
    "install.manual.restart.text": {"ca": "Al final apareix un codi d’activació. Guarda’l sense compartir-lo i reinicia l’ordinador abans d’activar aplicacions o fer còpies des del panell.", "es": "Al final aparece un código de activación. Guárdalo sin compartirlo y reinicia el ordenador antes de activar aplicaciones o hacer copias desde el panel."},
    "install.manual.open.title": {"ca": "4. Obre Commons", "es": "4. Abre Commons"},
    "install.manual.open.text": {"ca": "Obre EduTicTac Commons des del menú d’aplicacions. La instal·lació de la beta6.4 mostra l’adreça mDNS i la IP, i l’accés directe inclou el port; si edutictac.local no es resol, usa la IP que apareix a la instal·lació.", "es": "Abre EduTicTac Commons desde el menú de aplicaciones. La instalación de la beta6.4 muestra la dirección mDNS y la IP, y el acceso directo incluye el puerto; si edutictac.local no se resuelve, usa la IP que aparece en la instalación.", "va": "Obri EduTicTac Commons des del menú d’aplicacions. La instal·lació de la beta6.4 mostra l’adreça mDNS i la IP, i l’accés directe inclou el port; si edutictac.local no es resol, usa la IP que apareix a la instal·lació."},
    "install.access.title": {"ca": "Com accedir-hi", "es": "Cómo acceder", "va": "Com accedir-hi"},
    "install.access.text": {"ca": "Amb la beta6.4, la instal·lació mostra l’adreça mDNS i la IP del servidor, i l’accés directe inclou el port. Si edutictac.local no es resol, entra per la IP.", "es": "Con la beta6.4, la instalación muestra la dirección mDNS y la IP del servidor, y el acceso directo incluye el puerto. Si edutictac.local no se resuelve, entra por la IP.", "va": "Amb la beta6.4, la instal·lació mostra l’adreça mDNS i la IP del servidor, i l’accés directe inclou el port. Si edutictac.local no es resol, entra per la IP."},
    "install.access.icon": {"ca": "Menú d’aplicacions: «EduTicTac Commons». La beta6.4 també crea una icona a l’escriptori de qui instal·la.", "es": "Menú de aplicaciones: «EduTicTac Commons». La beta6.4 también crea un icono en el escritorio de quien instala.", "va": "Menú d’aplicacions: «EduTicTac Commons». La beta6.4 també crea una icona a l’escriptori de qui instal·la."},
    "install.access.url": {"ca": "Adreça habitual: http://edutictac.local:8082/. Si el port és el 80, sense :8082.", "es": "Dirección habitual: http://edutictac.local:8082/. Si el puerto es el 80, sin :8082.", "va": "Adreça habitual: http://edutictac.local:8082/. Si el port és el 80, sense :8082."},
    "install.access.ip": {"ca": "Si edutictac.local no resol, usa la IP del servidor: http://192.168.x.x:8082/. Per al login docent per IP, cal configurar EDUTICTAC_PUBLIC_HOST.", "es": "Si edutictac.local no se resuelve, usa la IP del servidor: http://192.168.x.x:8082/. Para el login docente por IP, hay que configurar EDUTICTAC_PUBLIC_HOST.", "va": "Si edutictac.local no resol, usa la IP del servidor: http://192.168.x.x:8082/. Per al login docent per IP, cal configurar EDUTICTAC_PUBLIC_HOST."},
    "install.manual.activate.title": {"ca": "5. Activa la instal·lació", "es": "5. Activa la instalación"},
    "install.manual.activate.text": {"ca": "Introdueix el codi que has guardat. La pantalla mostra les credencials inicials d’administració: guarda-les de manera segura i canvia la contrasenya des de l’enllaç al panell d’accés. Només cal activar una vegada.", "es": "Introduce el código que has guardado. La pantalla muestra las credenciales iniciales de administración: guárdalas de forma segura y cambia la contraseña desde el enlace al panel de acceso. La activación solo se hace una vez.", "va": "Introduïx el codi que has guardat. La pantalla mostra les credencials inicials d’administració: guarda-les de manera segura i canvia la contrasenya des de l’enllaç al panell d’accés. Només cal activar una vegada."},
    "install.manual.modules.title": {"ca": "6. Tria les aplicacions", "es": "6. Elige las aplicaciones"},
    "install.manual.modules.text": {"ca": "Entra a Administració amb el compte inicial. Activa les eines que necessites i espera que acabi: Play, EduHoot, Banc de recursos, Blocs, Llibres o Quiosc. El nucli ja inclou les aules, Rebost i els fitxers d’aula.", "es": "Entra en Administración con la cuenta inicial. Activa las herramientas que necesites y espera a que termine: Play, EduHoot, Banc de recursos, Blocs, Llibres o Quiosc. El núcleo ya incluye las aulas, Rebost y los archivos del aula.", "va": "Entra a Administració amb el compte inicial. Activa les ferramentes que necessites i espera que acabe: Play, EduHoot, Banc de recursos, Blocs, Llibres o Quiosc. El nucli ja inclou les aules, Rebost i els fitxers d’aula."},
    "install.manual.quiosc": {"ca": "Quiosc necessita un servidor Epoptes compatible. No cal activar-lo per utilitzar les altres aplicacions.", "es": "Quiosc necesita un servidor Epoptes compatible. No hace falta activarlo para utilizar las demás aplicaciones.", "va": "Quiosc necessita un servidor Epoptes compatible. No cal activar-lo per a utilitzar les altres aplicacions."},
    "install.manual.checks.title": {"ca": "Comprova que funciona", "es": "Comprueba que funciona"},
    "install.manual.checks.text": {"ca": "Entra com a docent i crea una aula de prova. Genera una credencial d’alumnat i prova-la des d’un altre navegador o equip de la mateixa xarxa amb el codi i el PIN. Obre una aplicació i comparteix un fitxer amb l’aula.", "es": "Entra como docente y crea un aula de prueba. Genera una credencial de alumnado y pruébala desde otro navegador o equipo de la misma red con el código y el PIN. Abre una aplicación y comparte un archivo con el aula.", "va": "Entra com a docent i crea una aula de prova. Genera una credencial d’alumnat i prova-la des d’un altre navegador o equip de la mateixa xarxa amb el codi i el PIN. Obri una aplicació i compartix un fitxer amb l’aula."},
    "install.manual.checks.on": {"ca": "Mantén el servidor encès mentre s’utilitza Commons. L’alumnat entra amb codi i PIN; no necessita un compte docent.", "es": "Mantén el servidor encendido mientras se utiliza Commons. El alumnado entra con código y PIN; no necesita una cuenta docente.", "va": "Mantín el servidor encés mentre s’utilitza Commons. L’alumnat entra amb codi i PIN; no necessita un compte docent."},
    "install.manual.help.title": {"ca": "Si alguna cosa no respon", "es": "Si algo no responde"},
    "install.manual.help.wait.title": {"ca": "L’accés encara no apareix", "es": "Todavía no aparece el acceso"},
    "install.manual.help.wait.text": {"ca": "El servei d’accés pot tardar més que el portal a preparar-se. Espera una mica i torna a provar. Si encara s’està instal·lant, deixa que acabi la descàrrega.", "es": "El servicio de acceso puede tardar más que el portal en prepararse. Espera un poco y vuelve a intentarlo. Si todavía se está instalando, deja que termine la descarga.", "va": "El servei d’accés pot tardar més que el portal a preparar-se. Espera un poc i torna a provar. Si encara s’està instal·lant, deixa que acabe la descàrrega."},
    "install.manual.help.address.title": {"ca": "No s’obre des d’un altre equip", "es": "No abre desde otro equipo"},
    "install.manual.help.address.text": {"ca": "Comprova que tots dos equips siguin a la mateixa xarxa i utilitza l’adreça que ha indicat l’instal·lador. Si edutictac.local no es resol, usa la IP del servidor; en LliureX, Commons sol utilitzar el port 8082.", "es": "Comprueba que ambos equipos estén en la misma red y utiliza la dirección indicada por el instalador. Si edutictac.local no se resuelve, usa la IP del servidor; en LliureX, Commons suele utilizar el puerto 8082.", "va": "Comprova que els dos equips estiguen en la mateixa xarxa i utilitza l’adreça que ha indicat l’instal·lador. Si edutictac.local no es resol, usa la IP del servidor; en LliureX, Commons sol utilitzar el port 8082."},
    "install.manual.help.code.title": {"ca": "Falta el codi o la contrasenya inicial", "es": "Falta el código o la contraseña inicial"},
    "install.manual.help.code.text": {"ca": "Demana ajuda a qui va instal·lar el servidor. No reinstal·lis ni esborris dades per recuperar l’accés.", "es": "Pide ayuda a quien instaló el servidor. No reinstales ni borres datos para recuperar el acceso.", "va": "Demana ajuda a qui va instal·lar el servidor. No reinstal·les ni esborres dades per a recuperar l’accés."},
    "install.manual.copies": {"ca": "Les còpies del servidor no inclouen els projectes guardats només al navegador. Descarrega també els llibres i projectes que vulguis conservar, i guarda una còpia del servidor fora de l’equip.", "es": "Las copias del servidor no incluyen los proyectos guardados solo en el navegador. Descarga también los libros y proyectos que quieras conservar, y guarda una copia del servidor fuera del equipo.", "va": "Les còpies del servidor no inclouen els projectes guardats només al navegador. Descarrega també els llibres i projectes que vullgues conservar, i guarda una còpia del servidor fora de l’equip."},

    /* ---------- Portada ---------- */
    'home.docTitle': { ca: `Comunitat EduTicTac · Serveis i eines lliures per al professorat`, es: `Comunidad EduTicTac · Servicios y herramientas libres para el profesorado` },
    'home.metaDescription': {
      ca: `Serveis lliures per als centres educatius (Commons, EduHoot, Oyla, blogs, recursos i vídeos), eines per al professorat i robòtica, amb programari lliure i respecte per la privacitat.`,
      va: `Serveis lliures per als centres educatius (Commons, EduHoot, Oyla, blogs, recursos i vídeos), ferramentes per al professorat i robòtica, amb programari lliure i respecte per la privacitat.`,
      es: `Servicios libres para los centros educativos (Commons, EduHoot, Oyla, blogs, recursos y vídeos), herramientas para el profesorado y robótica, con software libre y respeto por la privacidad.`
    },
    'home.nav.label': { ca: `Serveis EduTicTac`, es: `Servicios EduTicTac` },
    'home.h1': { ca: `Comunitat EduTicTac`, es: `Comunidad EduTicTac` },
    'home.subtitle': {
      ca: `Porta d'entrada als serveis lliures de la comunitat: recursos, documentació, codi, núvol i aplicacions educatives.`,
      es: `Puerta de entrada a los servicios libres de la comunidad: recursos, documentación, código, nube y aplicaciones educativas.`
    },
    'home.award.eyebrow': { ca: `Premis 4D 2026`, va: `Premis 4D 2026`, es: `Premios 4D 2026` },
    'home.award.title': { ca: `EduTicTac Commons, finalista`, va: `EduTicTac Commons, finalista`, es: `EduTicTac Commons, finalista` },
    'home.award.text': {
      ca: `El projecte ha estat seleccionat com a finalista en els premis de drets digitals des del disseny.`,
      va: `El projecte ha estat seleccionat com a finalista en els premis de drets digitals des del disseny.`,
      es: `El proyecto ha sido seleccionado como finalista en los premios de derechos digitales desde el diseño.`
    },
    'home.award.link': { ca: `Coneix el projecte 4D`, va: `Coneix el projecte 4D`, es: `Conoce el proyecto 4D` },
    'home.teacherGuide': {
      ca: `Què és i com fer-ho servir · Guia del professorat`,
      va: `Què és i com s'utilitza · Guia del professorat`,
      es: `Qué es y cómo usarlo · Guía del profesorado`
    },
    'home.nav.resources': { ca: `Banc de recursos`, es: `Banco de recursos` },
    'home.nav.blogs': { ca: `Blogs`, es: `Blogs` },
    'home.nav.play': { ca: `Play`, va: `Play`, es: `Play` },
    'home.nav.eduhoot': { ca: `EduHoot`, es: `EduHoot` },
    'home.nav.blockly': { ca: `Blockly Games`, es: `Blockly Games` },
    'home.nav.llibres': { ca: `Llibres`, es: `Llibres` },
    'home.services.llibres.title': { ca: `EduTicTac Llibres`, es: `EduTicTac Llibres` },
    'home.services.llibres.desc': {
      ca: `Crea contes il·lustrats i còmics amb imatges del Rebost, llegeix-los i comparteix-los.`,
      va: `Crea contes il·lustrats i còmics amb imatges del Rebost, llig-los i compartix-los.`,
      es: `Crea cuentos ilustrados y cómics con imágenes de Rebost, léelos y compártelos.`
    },
    'home.nav.blocs': { ca: `Blocs`, es: `Blocs` },
    'home.nav.blocsJunior': { ca: `Blocs Junior`, es: `Blocs Junior` },
    'home.nav.jclic': { ca: `JClic`, es: `JClic` },
    'home.identity.eyebrow': { ca: `Compte comú`, es: `Cuenta común` },
    'home.identity.title': {
      ca: `Una mateixa identitat per als serveis de treball`,
      es: `Una misma identidad para los servicios de trabajo`
    },
    'home.identity.text': {
      ca: `Els serveis col·laboratius s'estan connectant a Authentik per reduir comptes dispersos. La forja i els wikimanuals ja permeten iniciar sessió amb el compte EduTicTac; Nextcloud i altres serveis s'aniran alineant dins del Commons.`,
      va: `Els serveis col·laboratius s'estan connectant a Authentik per a reduir comptes dispersos. La forja i els wikimanuals ja permeten iniciar sessió amb el compte EduTicTac; Nextcloud i altres serveis s'aniran alineant dins del Commons.`,
      es: `Los servicios colaborativos se están conectando a Authentik para reducir cuentas dispersas. La forja y los wikimanuales ya permiten iniciar sesión con la cuenta EduTicTac; Nextcloud y otros servicios se irán alineando dentro del Commons.`
    },
    'home.services.eyebrow': { ca: `EduTicTac Commons`, es: `EduTicTac Commons` },
    'home.services.title': { ca: `Serveis de la comunitat`, es: `Servicios de la comunidad` },
    'home.services.text': {
      ca: `Espais per trobar recursos, publicar, documentar, compartir fitxers i desenvolupar programari educatiu lliure.`,
      va: `Espais per a trobar recursos, publicar, documentar, compartir fitxers i desenvolupar programari educatiu lliure.`,
      es: `Espacios para encontrar recursos, publicar, documentar, compartir archivos y desarrollar software educativo libre.`
    },
    'home.services.resources.title': { ca: `Banc de recursos`, es: `Banco de recursos` },
    'home.services.resources.desc': {
      ca: `Directori de jocs educatius filtrables per etapa, matèria i idioma.`,
      es: `Directorio de juegos educativos filtrables por etapa, materia e idioma.`
    },
    'home.services.blogs.title': { ca: `Blogs`, es: `Blogs` },
    'home.services.blogs.desc': {
      ca: `Publicacions, experiències i recursos compartits per la comunitat EduTicTac.`,
      es: `Publicaciones, experiencias y recursos compartidos por la comunidad EduTicTac.`
    },
    'home.services.nextcloud.title': { ca: `Nextcloud`, es: `Nextcloud` },
    'home.services.nextcloud.desc': {
      ca: `Núvol privat amb fitxers, edició col·laborativa i formularis per al treball docent.`,
      es: `Nube privada con archivos, edición colaborativa y formularios para el trabajo docente.`
    },
    'home.services.wikimanuals.title': { ca: `Wikimanuals`, es: `Wikimanuals` },
    'home.services.wikimanuals.desc': {
      ca: `Documentació col·laborativa sobre programari lliure, aula digital i eines educatives.`,
      va: `Documentació col·laborativa sobre programari lliure, aula digital i ferramentes educatives.`,
      es: `Documentación colaborativa sobre software libre, aula digital y herramientas educativas.`
    },
    'home.services.forge.title': { ca: `Forja`, es: `Forja` },
    'home.services.forge.desc': {
      ca: `Repositoris de codi EduTicTac (Forgejo): el codi font de les aplicacions i projectes de la comunitat.`,
      es: `Repositorios de código EduTicTac (Forgejo): el código fuente de las aplicaciones y proyectos de la comunidad.`
    },
    'home.services.telegram.title': { ca: `Telegram`, es: `Telegram` },
    'home.services.telegram.desc': {
      ca: `Canal de conversa per compartir dubtes, novetats i recursos amb la comunitat.`,
      va: `Canal de conversa per a compartir dubtes, novetats i recursos amb la comunitat.`,
      es: `Canal de conversación para compartir dudas, novedades y recursos con la comunidad.`
    },
    'home.services.install.title': { ca: `Instal·la Commons`, es: `Instala Commons` },
    'home.services.install.desc': {
      ca: `Guia per instal·lar EduTicTac Commons al teu propi servidor.`,
      va: `Guia per a instal·lar EduTicTac Commons en el teu propi servidor.`,
      es: `Guía para instalar EduTicTac Commons en tu propio servidor.`
    },
    'home.apps.eyebrow': { ca: `Aula i aprenentatge`, es: `Aula y aprendizaje` },
    'home.apps.title': { ca: `Aplicacions educatives`, es: `Aplicaciones educativas` },
    'home.apps.text': {
      ca: `Eines i activitats accessibles des del navegador per crear, jugar i treballar competències digitals sense plataformes publicitàries.`,
      va: `Ferramentes i activitats accessibles des del navegador per a crear, jugar i treballar competències digitals sense plataformes publicitàries.`,
      es: `Herramientas y actividades accesibles desde el navegador para crear, jugar y trabajar competencias digitales sin plataformas publicitarias.`
    },
    'home.apps.eduhoot.title': { ca: `EduHoot`, es: `EduHoot` },
    'home.apps.eduhoot.desc': {
      ca: `Joc de preguntes tipus concurs per crear activitats ràpides i participatives.`,
      va: `Joc de preguntes tipus concurs per a crear activitats ràpides i participatives.`,
      es: `Juego de preguntas tipo concurso para crear actividades rápidas y participativas.`
    },
    'home.apps.oyla.title': { ca: `Oyla`, va: `Oyla`, es: `Oyla` },
    'home.apps.oyla.desc': {
      ca: `Enquestes, núvols de paraules i preguntes en directe. Participa amb un codi o un QR, sense compte.`,
      va: `Enquestes, núvols de paraules i preguntes en directe. Participa amb un codi o un QR, sense compte.`,
      es: `Encuestas, nubes de palabras y preguntas en directo. Participa con un código o un QR, sin cuenta.`
    },
    'home.apps.prompt.title': { ca: `EduTicTac Prompt`, es: `EduTicTac Prompt` },
    'home.apps.prompt.desc': {
      ca: `Construeix, organitza i reutilitza prompts educatius amb formularis guiats i funcionament local.`,
      es: `Construye, organiza y reutiliza prompts educativos con formularios guiados y funcionamiento local.`
    },
    'home.apps.play.title': { ca: `EduTicTac Play`, es: `EduTicTac Play` },
    'home.apps.play.desc': {
      ca: `Crea jocs i activitats interactives H5P al navegador i descarrega'ls per a l'aula o Aules.`,
      es: `Crea juegos y actividades interactivas H5P en el navegador y descárgalos para el aula o Aules.`
    },
    'home.apps.jclic.title': { ca: `JClic`, es: `JClic` },
    'home.apps.jclic.desc': {
      ca: `Biblioteca d'activitats educatives JClic accessibles des del navegador.`,
      es: `Biblioteca de actividades educativas JClic accesibles desde el navegador.`
    },
    'home.apps.edumusic.title': { ca: `EduMusic`, es: `EduMusic` },
    'home.apps.edumusic.desc': {
      ca: `Recursos musicals i activitats interactives per treballar ritme, lectura i creació sonora.`,
      va: `Recursos musicals i activitats interactives per a treballar ritme, lectura i creació sonora.`,
      es: `Recursos musicales y actividades interactivas para trabajar ritmo, lectura y creación sonora.`
    },
    'home.apps.educraft.title': { ca: `EduCraft`, es: `EduCraft` },
    'home.apps.educraft.desc': {
      ca: `Entorn de construcció i exploració inspirat en mons voxel per a activitats creatives.`,
      es: `Entorno de construcción y exploración inspirado en mundos voxel para actividades creativas.`
    },
    'home.teachers.eyebrow': { ca: `Treball docent`, es: `Trabajo docente` },
    'home.teachers.title': { ca: `Eines per al professorat`, va: `Ferramentes per al professorat`, es: `Herramientas para el profesorado` },
    'home.teachers.text': {
      ca: `Eines lliures per preparar materials, documents, apunts i enllaços des del navegador.`,
      va: `Ferramentes lliures per a preparar materials, documents, apunts i enllaços des del navegador.`,
      es: `Herramientas libres para preparar materiales, documentos, apuntes y enlaces desde el navegador.`
    },
    'home.teachers.rebost.title': { ca: `Rebost`, va: `Rebost`, es: `Rebost` },
    'home.teachers.rebost.desc': {
      ca: `Biblioteca d'imatges i recursos per reutilitzar en els teus materials i projectes educatius.`,
      va: `Biblioteca d'imatges i recursos per a reutilitzar en els teus materials i projectes educatius.`,
      es: `Biblioteca de imágenes y recursos para reutilizar en tus materiales y proyectos educativos.`
    },
    'home.teachers.edimarkdown.title': { ca: `EdiMarkdown`, es: `EdiMarkdown` },
    'home.teachers.edimarkdown.desc': {
      ca: `Editor Markdown amb vista visual, fórmules LaTeX i cites; exporta a DOCX, ODT, EPUB, HTML i PDF. Funciona en local al navegador. De Juan José de Haro.`,
      es: `Editor Markdown con vista visual, fórmulas LaTeX y citas; exporta a DOCX, ODT, EPUB, HTML y PDF. Funciona en local en el navegador. De Juan José de Haro.`
    },
    'home.teachers.correuClassic.title': { ca: `EduTicTac Correu Clàssic`, es: `EduTicTac Correu Clàssic` },
    'home.teachers.correuClassic.desc': {
      ca: `Extensió per a Chrome i Firefox que dona a Outlook web l'aspecte d'un client de correu d'escriptori clàssic, amb menys soroll visual i les accions de sempre a la vista.`,
      va: `Extensió per a Chrome i Firefox que dona a Outlook web l'aspecte d'un client de correu d'escriptori clàssic, amb menys soroll visual i les accions de sempre a la vista.`,
      es: `Extensión para Chrome y Firefox que da a Outlook web el aspecto de un cliente de correo de escritorio clásico, con menos ruido visual y las acciones de siempre a la vista.`
    },
    'home.teachers.pdfAlumnado.title': {
      ca: `PDF a llista d'alumnat`,
      va: `PDF a llista d'alumnat`,
      es: `PDF a lista de alumnado`
    },
    'home.teachers.pdfAlumnado.desc': {
      ca: `Extrau els noms d'un llistat PDF i copia'ls en una columna d'Excel. Els noms no ixen del navegador.`,
      va: `Extrau els noms d'un llistat PDF i copia'ls en una columna d'Excel. Els noms no ixen del navegador.`,
      es: `Extrae los nombres de un listado PDF y cópialos en una columna de Excel. Los nombres no salen del navegador.`
    },
    'home.teachers.qrLocal.title': { ca: `QR Local`, es: `QR Local` },
    'home.teachers.qrLocal.desc': {
      ca: `Crea codis QR per a enllaços, textos i xarxes wifi al navegador. Sense compte; descàrrega en PNG o SVG.`,
      va: `Crea codis QR per a enllaços, textos i xarxes wifi al navegador. Sense compte; descàrrega en PNG o SVG.`,
      es: `Crea códigos QR para enlaces, textos y redes wifi en el navegador. Sin cuenta; descarga en PNG o SVG.`
    },
    'home.teachers.breu.title': {
      ca: `Breu, escurçador d'enllaços`,
      va: `Breu, escurçador d'enllaços`,
      es: `Breu, acortador de enlaces`
    },
    'home.teachers.breu.desc': {
      ca: `Crea enllaços curts del domini edutictac.es amb codi QR i estadístiques de clics. Cal compte docent.`,
      va: `Crea enllaços curts del domini edutictac.es amb codi QR i estadístiques de clics. Cal compte docent.`,
      es: `Crea enlaces cortos del dominio edutictac.es con código QR y estadísticas de clics. Requiere cuenta docente.`
    },
    'breu.docTitle': { ca: `Breu, escurçador d'enllaços · EduTicTac`, es: `Breu, acortador de enlaces · EduTicTac` },
    'breu.metaDescription': {
      ca: `Breu és l'escurçador d'enllaços d'EduTicTac per al professorat: crea enllaços curts, codis QR i consulta les estadístiques de clics.`,
      es: `Breu es el acortador de enlaces de EduTicTac para el profesorado: crea enlaces cortos, códigos QR y consulta las estadísticas de clics.`
    },
    'breu.eyebrow': { ca: `Eina per al professorat`, es: `Herramienta para el profesorado` },
    'breu.h1': { ca: `Breu, escurçador d'enllaços`, es: `Breu, acortador de enlaces` },
    'breu.subtitle': {
      ca: `Crea enllaços curts del domini edutictac.es per a compartir a l'aula, amb codi QR i estadístiques de clics.`,
      es: `Crea enlaces cortos del dominio edutictac.es para compartir en el aula, con código QR y estadísticas de clics.`
    },
    'breu.accountLabel': { ca: `Compte docent`, es: `Cuenta docente` },
    'breu.accountTitle': { ca: `Cal compte docent per a crear enllaços`, es: `Hace falta cuenta docente para crear enlaces` },
    'breu.accountText': {
      ca: `Inicia sessió amb el teu compte EduTicTac. Els enllaços curts es poden obrir sense compte: només cal identificar-se per a crear-los i consultar-ne les estadístiques.`,
      es: `Inicia sesión con tu cuenta EduTicTac. Los enlaces cortos se pueden abrir sin cuenta: solo hay que identificarse para crearlos y consultar sus estadísticas.`
    },
    'breu.howTitle': { ca: `Com funciona`, es: `Cómo funciona` },
    'breu.step1.title': { ca: `1. Entra amb el compte EduTicTac`, es: `1. Entra con la cuenta EduTicTac` },
    'breu.step1.text': {
      ca: `Fes clic a «Obrir Breu» i inicia sessió amb el teu compte docent. No cal crear cap contrasenya nova.`,
      es: `Haz clic en «Abrir Breu» e inicia sesión con tu cuenta docente. No hace falta crear ninguna contraseña nueva.`
    },
    'breu.step2.title': { ca: `2. Enganxa l'adreça llarga`, es: `2. Pega la dirección larga` },
    'breu.step2.text': {
      ca: `Tria un àlies si vols, per exemple estiu-2026, i prem «Shorten». Breu et donarà una adreça com https://e.edutictac.es/estiu-2026.`,
      es: `Elige un alias si quieres, por ejemplo verano-2026, y pulsa «Shorten». Breu te dará una dirección como https://e.edutictac.es/verano-2026.`
    },
    'breu.step3.title': { ca: `3. Comparteix o projecta`, es: `3. Comparte o proyecta` },
    'breu.step3.text': {
      ca: `Copia l'enllaç, descarrega el codi QR o projecta'l a l'aula. Les estadístiques de clics estan al teu tauler.`,
      es: `Copia el enlace, descarga el código QR o proyéctalo en el aula. Las estadísticas de clics están en tu panel.`
    },
    'breu.featuresTitle': { ca: `Què pots fer`, es: `Qué puedes hacer` },
    'breu.feature.stats': { ca: `Consultar els clics de cada enllaç, amb país, navegador i referent.`, es: `Consultar los clics de cada enlace, con país, navegador y referente.` },
    'breu.feature.qr': { ca: `Generar un codi QR per a projectar o imprimir.`, es: `Generar un código QR para proyectar o imprimir.` },
    'breu.feature.alias': { ca: `Triar un àlies llegible i personalitzat.`, es: `Elegir un alias legible y personalizado.` },
    'breu.feature.expire': { ca: `Posar una data de caducitat als enllaços temporals.`, es: `Poner una fecha de caducidad a los enlaces temporales.` },
    'breu.feature.moderation': { ca: `Crear enllaços només amb compte docent; l'administració pot revisar i retirar els inadequats.`, es: `Crear enlaces solo con cuenta docente; la administración puede revisar y retirar los inadecuados.` },
    'breu.openTitle': { ca: `Ja pots començar`, es: `Ya puedes empezar` },
    'breu.openText': {
      ca: `Breu s'obri en una pestanya nova. La interfície està en anglés; els passos bàsics són els d'esta guia.`,
      es: `Breu se abre en una pestaña nueva. La interfaz está en inglés; los pasos básicos son los de esta guía.`
    },
    'breu.open': { ca: `Obrir Breu`, es: `Abrir Breu` },
    'breu.abuseLabel': { ca: `Privacitat i abús`, es: `Privacidad y abuso` },
    'breu.abuseTitle': { ca: `Privacitat i bon ús`, es: `Privacidad y buen uso` },
    'breu.abuseText': {
      ca: `Els enllaços i les estadístiques es guarden al servidor d'EduTicTac. No es mostren anuncis ni se cedeixen dades a tercers. Si trobes un enllaç inadequat, escriu a info@sasogu.es i el revisarem.`,
      es: `Los enlaces y las estadísticas se guardan en el servidor de EduTicTac. No se muestran anuncios ni se ceden datos a terceros. Si encuentras un enlace inadecuado, escribe a info@sasogu.es y lo revisaremos.`
    },
    'breu.builtWith': {
      ca: `Breu està construït amb <a class="hover:underline" href="https://github.com/thedevs-network/kutt" target="_blank" rel="noopener">Kutt</a>, programari lliure (MIT).`,
      es: `Breu está construido con <a class="hover:underline" href="https://github.com/thedevs-network/kutt" target="_blank" rel="noopener">Kutt</a>, software libre (MIT).`
    },
    'breu.service': { ca: `Breu`, es: `Breu` },
    'pdfRoster.docTitle': { ca: `PDF a llista d'alumnat · EduTicTac`, es: `PDF a lista de alumnado · EduTicTac` },
    'pdfRoster.metaDescription': { ca: `Extrau noms d'un llistat PDF i copia'ls en una columna d'Excel. El PDF i els noms es processen al navegador, sense enviar-los a cap servidor.`, es: `Extrae nombres de un listado PDF y cópialos en una columna de Excel. El PDF y los nombres se procesan en el navegador, sin enviarlos a ningún servidor.` },
    'pdfRoster.eyebrow': { ca: `Eina per al professorat`, es: `Herramienta para el profesorado` },
    'pdfRoster.h1': { ca: `PDF a llista d'alumnat`, es: `PDF a lista de alumnado` },
    'pdfRoster.subtitle': { ca: `Extrau els noms d'un PDF, revisa'ls i apega'ls en una columna del teu quadern de notes.`, es: `Extrae los nombres de un PDF, revísalos y pégalos en una columna de tu cuaderno de notas.` },
    'pdfRoster.privacyLabel': { ca: `Privacitat`, es: `Privacidad` },
    'pdfRoster.privacyTitle': { ca: `Privacitat: tot es queda al teu navegador`, es: `Privacidad: todo se queda en tu navegador` },
    'pdfRoster.privacyText': { ca: `El PDF i els noms es processen localment al teu dispositiu. No s'envien a edutictac.es ni a cap altre servidor, i esta eina no els guarda.`, es: `El PDF y los nombres se procesan localmente en tu dispositivo. No se envían a edutictac.es ni a ningún otro servidor, y esta herramienta no los guarda.` },
    'pdfRoster.step1': { ca: `1. Tria el PDF`, es: `1. Elige el PDF` },
    'pdfRoster.gradeReportNote': { ca: `Funciona amb el PDF «Listado de calificaciones» d'ITACA Docent per a extraure els noms de l'alumnat.`, es: `Funciona con el PDF «Listado de calificaciones» de ITACA Docent para extraer los nombres del alumnado.` },
    'pdfRoster.select': { ca: `Seleccionar PDF`, es: `Seleccionar PDF` },
    'pdfRoster.step2': { ca: `2. Revisa els noms`, es: `2. Revisa los nombres` },
    'pdfRoster.reviewHint': { ca: `La detecció pot incloure alguna línia aliena al llistat o ometre algun nom. Deixa una persona per línia i corregix la llista abans de copiar-la.`, es: `La detección puede incluir alguna línea ajena al listado u omitir algún nombre. Deja una persona por línea y corrige la lista antes de copiarla.` },
    'pdfRoster.namesLabel': { ca: `Noms (un per línia)`, es: `Nombres (uno por línea)` },
    'pdfRoster.initialStatus': { ca: `Selecciona un PDF per a començar.`, es: `Selecciona un PDF para empezar.` },
    'pdfRoster.step3': { ca: `3. Porta'ls a Excel`, es: `3. Llévalos a Excel` },
    'pdfRoster.exportHint': { ca: `Selecciona una cel·la buida en Excel i apega: cada nom ocuparà una fila. També pots descarregar un CSV.`, es: `Selecciona una celda vacía en Excel y pega: cada nombre ocupará una fila. También puedes descargar un CSV.` },
    'pdfRoster.copy': { ca: `Copiar columna`, es: `Copiar columna` },
    'pdfRoster.csv': { ca: `Descarregar CSV`, es: `Descargar CSV` },
    'pdfRoster.clear': { ca: `Esborrar llista`, es: `Borrar lista` },
    'pdfRoster.service': { ca: `PDF a llista d'alumnat`, es: `PDF a lista de alumnado` },
    'home.videos.card.title': { ca: `EduTicTac Vídeos`, va: `EduTicTac Vídeos`, es: `EduTicTac Vídeos` },
    'home.videos.card.desc': {
      ca: `Sessions de formació gravades sobre Microsoft 365, IA educativa i Aules. Es poden veure sense compte i sense publicitat.`,
      va: `Sessions de formació gravades sobre Microsoft 365, IA educativa i Aules. Es poden veure sense compte i sense publicitat.`,
      es: `Sesiones de formación grabadas sobre Microsoft 365, IA educativa y Aules. Se pueden ver sin cuenta y sin publicidad.`
    },
    'home.support.eyebrow': { ca: `Col·labora`, va: `Col·labora`, es: `Colabora` },
    'home.support.title': { ca: `Caixa solidària`, va: `Caixa solidària`, es: `Caja solidaria` },
    'home.support.text1': {
      ca: `EduTicTac és possible gràcies a les aportacions voluntàries de les persones que en fan ús.`,
      va: `EduTicTac és possible gràcies a les aportacions voluntàries de les persones que en fan ús.`,
      es: `EduTicTac es posible gracias a las aportaciones voluntarias de las personas que lo utilizan.`
    },
    'home.support.text2': {
      ca: `Si feu servir els serveis, podeu fer la vostra aportació econòmica a la caixa solidària.`,
      va: `Si feu servir els serveis, podeu fer la vostra aportació econòmica a la caixa solidària.`,
      es: `Si utilizáis los servicios, podéis hacer vuestra aportación económica a la caja solidaria.`
    },
    'home.support.note': {
      ca: `Les aportacions es fan a l'Aixeta, una plataforma de micromecenatge. Cal crear-hi un compte gratuït (és un minut) i es paga amb targeta, puntualment o cada mes.`,
      va: `Les aportacions es fan a l'Aixeta, una plataforma de micromecenatge. Cal crear-hi un compte gratuït (és un minut) i es paga amb targeta, puntualment o cada mes.`,
      es: `Las aportaciones se hacen en Aixeta, una plataforma de micromecenazgo. Hay que crear una cuenta gratuita (es un minuto) y se paga con tarjeta, de forma puntual o mensual.`
    },
    'home.support.button': { ca: `Vull col·laborar`, va: `Vull col·laborar`, es: `Quiero colaborar` },
    'home.pc.eyebrow': { ca: `Programació i robòtica`, es: `Programación y robótica` },
    'home.pc.title': { ca: `Pensament computacional i robòtica`, es: `Pensamiento computacional y robótica` },
    'home.pc.text': {
      ca: `Entorns lliures per programar amb blocs i treballar la robòtica educativa des del navegador, sense comptes ni plataformes publicitàries.`,
      va: `Entorns lliures per a programar amb blocs i treballar la robòtica educativa des del navegador, sense comptes ni plataformes publicitàries.`,
      es: `Entornos libres para programar con bloques y trabajar la robótica educativa desde el navegador, sin cuentas ni plataformas publicitarias.`
    },
    'home.pc.linkText': {
      ca: `Tens activitats llestes per a l'aula a la col·lecció de <a href="https://recursos.edutictac.es/" class="text-blue-600 hover:underline transition">pensament computacional i robòtica del Banc de recursos</a>.`,
      es: `Tienes actividades listas para el aula en la colección de <a href="https://recursos.edutictac.es/" class="text-blue-600 hover:underline transition">pensamiento computacional y robótica del Banco de recursos</a>.`
    },
    'home.pc.blockly.title': { ca: `Blockly Games`, es: `Blockly Games` },
    'home.pc.blockly.desc': {
      ca: `Jocs progressius per iniciar-se en la programació amb blocs i JavaScript.`,
      va: `Jocs progressius per a iniciar-se en la programació amb blocs i JavaScript.`,
      es: `Juegos progresivos para iniciarse en la programación con bloques y JavaScript.`
    },
    'home.pc.blocs.title': { ca: `EduTicTac Blocs`, es: `EduTicTac Blocs` },
    'home.pc.blocs.desc': {
      ca: `Editor de programació per blocs compatible amb Scratch, lliure, sense rastrejadors i sense comptes.`,
      es: `Editor de programación por bloques compatible con Scratch, libre, sin rastreadores y sin cuentas.`
    },
    'home.pc.blocsJunior.title': { ca: `EduTicTac Blocs Junior`, es: `EduTicTac Blocs Junior` },
    'home.pc.blocsJunior.desc': {
      ca: `Programació visual per blocs per a Educació Infantil i primers cursos de Primària, inspirada en ScratchJr.`,
      es: `Programación visual por bloques para Educación Infantil y primeros cursos de Primaria, inspirada en ScratchJr.`
    },
    'home.pc.robotics.title': { ca: `Robòtica`, es: `Robótica` },
    'home.pc.robotics.desc': {
      ca: `Simulador de micro:bit al navegador per programar i provar robots sense maquinari.`,
      va: `Simulador de micro:bit en el navegador per a programar i provar robots sense maquinari.`,
      es: `Simulador de micro:bit en el navegador para programar y probar robots sin hardware.`
    },
    'home.pc.roberta.title': { ca: `Open Roberta Lab`, es: `Open Roberta Lab` },
    'home.pc.roberta.desc': {
      ca: `Entorn de programació per blocs i text per a micro:bit, Arduino i altres robots, amb simulador.`,
      es: `Entorno de programación por bloques y texto para micro:bit, Arduino y otros robots, con simulador.`
    },
    'home.pc.spike.title': { ca: `Simulador LEGO SPIKE`, es: `Simulador LEGO SPIKE` },
    'home.pc.spike.desc': {
      ca: `Programa un robot LEGO SPIKE Prime al navegador i prova'l sense el kit.`,
      va: `Programa un robot LEGO SPIKE Prime en el navegador i prova'l sense el kit.`,
      es: `Programa un robot LEGO SPIKE Prime en el navegador y pruébalo sin el kit.`
    },
    'home.pc.roboticadocents.title': { ca: `Robòtica200`, es: `Robòtica200` },
    'home.pc.roboticadocents.desc': {
      ca: `Recursos oberts de robòtica educativa i pensament computacional per a docents: activitats, fitxes imprimibles i simuladors.`,
      es: `Recursos abiertos de robótica educativa y pensamiento computacional para docentes: actividades, fichas imprimibles y simuladores.`
    },
    'home.pc.link.title': { ca: `EduTicTac Link`, es: `EduTicTac Link` },
    'home.pc.link.desc': {
      ca: `Connecta el micro:bit amb Blocs i Scratch des de Linux, sense Scratch Link de Windows/macOS.`,
      es: `Conecta el micro:bit con Blocs y Scratch desde Linux, sin Scratch Link de Windows/macOS.`
    },

    /* ---------- Commons (guia del professorat) ---------- */
    'commons.docTitle': {
      ca: `EduTicTac Commons — Guia del professorat`,
      es: `EduTicTac Commons — Guía del profesorado`
    },
    'commons.metaDescription': {
      ca: `Què és EduTicTac Commons, quins serveis inclou i com fer-los servir a l'aula, amb guia per al professorat.`,
      va: `Què és EduTicTac Commons, quins serveis inclou i com utilitzar-los en l'aula, amb guia per al professorat.`,
      es: `Qué es EduTicTac Commons, qué servicios incluye y cómo usarlos en el aula, con guía para el profesorado.`
    },
    'commons.h1': { ca: `EduTicTac Commons`, es: `EduTicTac Commons` },
    'commons.subtitle': {
      ca: `Què és, què hi trobaràs i com començar a fer-lo servir a l'aula.`,
      va: `Què és, què hi trobaràs i com començar a utilitzar-lo en l'aula.`,
      es: `Qué es, qué encontrarás y cómo empezar a usarlo en el aula.`
    },
    'commons.backHome': { ca: `Torna a la portada`, es: `Volver a la portada` },
    'commons.what.eyebrow': { ca: `El projecte`, es: `El proyecto` },
    'commons.what.title': { ca: `Què és EduTicTac Commons`, es: `Qué es EduTicTac Commons` },
    'commons.what.text': {
      ca: `EduTicTac és una comunitat de docents que treballa amb programari lliure. El Commons és el conjunt de serveis digitals que la comunitat s'autogestiona: un núvol privat per compartir fitxers, una forja per al codi, documentació col·laborativa i aplicacions educatives, sense plataformes publicitàries ni rastreig. Tot està autoallotjat i publicat amb llicències lliures.`,
      va: `EduTicTac és una comunitat de docents que treballa amb programari lliure. El Commons és el conjunt de serveis digitals que la comunitat s'autogestiona: un núvol privat per a compartir fitxers, una forja per al codi, documentació col·laborativa i aplicacions educatives, sense plataformes publicitàries ni rastreig. Tot està autoallotjat i publicat amb llicències lliures.`,
      es: `EduTicTac es una comunidad de docentes que trabaja con software libre. El Commons es el conjunto de servicios digitales que la comunidad autogestiona: una nube privada para compartir archivos, una forja para el código, documentación colaborativa y aplicaciones educativas, sin plataformas publicitarias ni rastreo. Todo está autoalojado y publicado con licencias libres.`
    },
    'commons.feature.free.title': { ca: `Lliure`, es: `Libre` },
    'commons.feature.free.desc': {
      ca: `Programari de codi obert amb llicències lliures (AGPL, MIT, Apache, EUPL).`,
      es: `Software de código abierto con licencias libres (AGPL, MIT, Apache, EUPL).`
    },
    'commons.feature.private.title': { ca: `Privat per disseny`, es: `Privado por diseño` },
    'commons.feature.private.desc': {
      ca: `Sense rastreig publicitari, fonts i recursos autoallotjats, mínim de dades personals.`,
      es: `Sin rastreo publicitario, fuentes y recursos autoalojados, mínimo de datos personales.`
    },
    'commons.feature.community.title': { ca: `Comunitari`, es: `Comunitario` },
    'commons.feature.community.desc': {
      ca: `Fet i mantingut per docents, per a la comunitat educativa.`,
      es: `Hecho y mantenido por docentes, para la comunidad educativa.`
    },
    'commons.feature.noprofiles.title': { ca: `Sense perfils d'alumnat`, es: `Sin perfiles de alumnado` },
    'commons.feature.noprofiles.desc': {
      ca: `L'alumnat accedeix amb codi i PIN, sense correu electrònic ni noms.`,
      es: `El alumnado accede con código y PIN, sin correo electrónico ni nombres.`
    },
    'commons.identity.eyebrow': { ca: `Compte comú`, es: `Cuenta común` },
    'commons.identity.title': { ca: `Una sola identitat per entrar-hi`, es: `Una sola identidad para entrar` },
    'commons.identity.text': {
      ca: `Els serveis de treball comparteixen un compte comú (Authentik, a <a href="https://id.edutictac.es/" class="text-blue-600 hover:underline transition">id.edutictac.es</a>). Amb una única contrasenya pots accedir als serveis que ja estan connectats.`,
      es: `Los servicios de trabajo comparten una cuenta común (Authentik, en <a href="https://id.edutictac.es/" class="text-blue-600 hover:underline transition">id.edutictac.es</a>). Con una única contraseña puedes acceder a los servicios que ya están conectados.`
    },
    'commons.identity.resources.title': { ca: `Banc de recursos`, es: `Banco de recursos` },
    'commons.identity.resources.desc': {
      ca: `Connectat · favorits, valoracions i panell docent amb el compte comú.`,
      es: `Conectado · favoritos, valoraciones y panel docente con la cuenta común.`
    },
    'commons.identity.forge.title': { ca: `Forja`, es: `Forja` },
    'commons.identity.forge.desc': {
      ca: `Connectat · codi font i incidències amb inici de sessió pel compte comú.`,
      es: `Conectado · código fuente e incidencias con inicio de sesión por la cuenta común.`
    },
    'commons.identity.wikimanuals.title': { ca: `Wikimanuals`, es: `Wikimanuals` },
    'commons.identity.wikimanuals.desc': {
      ca: `Connectat · documentació col·laborativa amb el compte comú.`,
      es: `Conectado · documentación colaborativa con la cuenta común.`
    },
    'commons.identity.nextcloud.title': { ca: `Nextcloud`, es: `Nextcloud` },
    'commons.identity.nextcloud.desc': {
      ca: `En camí · el núvol privat s'anirà alineant amb el compte comú.`,
      es: `En camino · la nube privada se irá alineando con la cuenta común.`
    },
    'commons.identity.blogs.title': { ca: `Blogs`, es: `Blogs` },
    'commons.identity.blogs.desc': {
      ca: `En camí · les publicacions de la comunitat s'aniran connectant.`,
      es: `En camino · las publicaciones de la comunidad se irán conectando.`
    },
    'commons.services.eyebrow': { ca: `Serveis de la comunitat`, es: `Servicios de la comunidad` },
    'commons.services.title': { ca: `Espais per trobar, publicar i compartir`, va: `Espais per a trobar, publicar i compartir`, es: `Espacios para encontrar, publicar y compartir` },
    'commons.services.text': {
      ca: `Recursos, publicacions, fitxers, documentació i codi: els serveis col·laboratius del Commons.`,
      es: `Recursos, publicaciones, archivos, documentación y código: los servicios colaborativos del Commons.`
    },
    'commons.services.resources.title': { ca: `Banc de recursos`, es: `Banco de recursos` },
    'commons.services.resources.desc': {
      ca: `Directori de jocs i activitats educatives filtrables per etapa, matèria i idioma.`,
      es: `Directorio de juegos y actividades educativas filtrables por etapa, materia e idioma.`
    },
    'commons.services.blogs.title': { ca: `Blogs`, es: `Blogs` },
    'commons.services.blogs.desc': {
      ca: `Publicacions, experiències i recursos compartits per la comunitat.`,
      es: `Publicaciones, experiencias y recursos compartidos por la comunidad.`
    },
    'commons.services.nextcloud.title': { ca: `Nextcloud`, es: `Nextcloud` },
    'commons.services.nextcloud.desc': {
      ca: `Núvol privat amb fitxers, edició col·laborativa i formularis.`,
      es: `Nube privada con archivos, edición colaborativa y formularios.`
    },
    'commons.services.wikimanuals.title': { ca: `Wikimanuals`, es: `Wikimanuals` },
    'commons.services.wikimanuals.desc': {
      ca: `Documentació col·laborativa sobre programari lliure i aula digital.`,
      es: `Documentación colaborativa sobre software libre y aula digital.`
    },
    'commons.services.forge.title': { ca: `Forja`, es: `Forja` },
    'commons.services.forge.desc': {
      ca: `Repositoris de codi (Forgejo): el codi font de les aplicacions i projectes.`,
      es: `Repositorios de código (Forgejo): el código fuente de las aplicaciones y proyectos.`
    },
    'commons.services.telegram.title': { ca: `Telegram`, es: `Telegram` },
    'commons.services.telegram.desc': {
      ca: `Canal de conversa per compartir dubtes, novetats i recursos.`,
      va: `Canal de conversa per a compartir dubtes, novetats i recursos.`,
      es: `Canal de conversación para compartir dudas, novedades y recursos.`
    },
    'commons.apps.eyebrow': { ca: `Aula i aprenentatge`, es: `Aula y aprendizaje` },
    'commons.apps.title': { ca: `Aplicacions educatives`, es: `Aplicaciones educativas` },
    'commons.apps.text': {
      ca: `Eines i activitats accessibles des del navegador per crear, jugar, programar i treballar competències digitals.`,
      va: `Ferramentes i activitats accessibles des del navegador per a crear, jugar, programar i treballar competències digitals.`,
      es: `Herramientas y actividades accesibles desde el navegador para crear, jugar, programar y trabajar competencias digitales.`
    },
    'commons.apps.eduhoot.title': { ca: `EduHoot`, es: `EduHoot` },
    'commons.apps.eduhoot.desc': {
      ca: `Joc de preguntes tipus concurs per crear activitats ràpides i participatives.`,
      va: `Joc de preguntes tipus concurs per a crear activitats ràpides i participatives.`,
      es: `Juego de preguntas tipo concurso para crear actividades rápidas y participativas.`
    },
    'commons.apps.blockly.title': { ca: `Blockly Games`, es: `Blockly Games` },
    'commons.apps.blockly.desc': {
      ca: `Jocs progressius per iniciar-se en la programació amb blocs i JavaScript.`,
      va: `Jocs progressius per a iniciar-se en la programació amb blocs i JavaScript.`,
      es: `Juegos progresivos para iniciarse en la programación con bloques y JavaScript.`
    },
    'commons.apps.jclic.title': { ca: `JClic`, es: `JClic` },
    'commons.apps.jclic.desc': {
      ca: `Biblioteca d'activitats educatives JClic accessibles des del navegador.`,
      es: `Biblioteca de actividades educativas JClic accesibles desde el navegador.`
    },
    'commons.apps.edumusic.title': { ca: `EduMusic`, es: `EduMusic` },
    'commons.apps.edumusic.desc': {
      ca: `Recursos musicals i activitats per treballar ritme, lectura i creació sonora.`,
      va: `Recursos musicals i activitats per a treballar ritme, lectura i creació sonora.`,
      es: `Recursos musicales y actividades para trabajar ritmo, lectura y creación sonora.`
    },
    'commons.apps.educraft.title': { ca: `EduCraft`, es: `EduCraft` },
    'commons.apps.educraft.desc': {
      ca: `Entorn de construcció i exploració inspirat en mons voxel.`,
      es: `Entorno de construcción y exploración inspirado en mundos voxel.`
    },
    'commons.apps.robotics.title': { ca: `Robòtica`, es: `Robótica` },
    'commons.apps.robotics.desc': {
      ca: `Simulador de micro:bit al navegador per programar i provar robots sense maquinari.`,
      va: `Simulador de micro:bit en el navegador per a programar i provar robots sense maquinari.`,
      es: `Simulador de micro:bit en el navegador para programar y probar robots sin hardware.`
    },
    'commons.guide.eyebrow': { ca: `Guia ràpida`, es: `Guía rápida` },
    'commons.guide.title': { ca: `Com començar a utilitzar-lo`, es: `Cómo empezar a usarlo` },
    'commons.guide.step1.title': { ca: `Entra al portal`, es: `Entra en el portal` },
    'commons.guide.step1.desc': {
      ca: `Des d'edutictac.es tria el servei o l'aplicació que necessites.`,
      es: `Desde edutictac.es elige el servicio o la aplicación que necesitas.`
    },
    'commons.guide.step2.title': { ca: `Inicia sessió amb el compte comú`, es: `Inicia sesión con la cuenta común` },
    'commons.guide.step2.desc': {
      ca: `Als serveis connectats, fes servir la mateixa identitat (Authentik).`,
      va: `En els serveis connectats, utilitza la mateixa identitat (Authentik).`,
      es: `En los servicios conectados, usa la misma identidad (Authentik).`
    },
    'commons.guide.step3.title': { ca: `Prepara la classe`, es: `Prepara la clase` },
    'commons.guide.step3.desc': {
      ca: `Cerca activitats al Banc de recursos, crea un qüestionari amb EduHoot o treballa la programació amb Blockly Games i Robòtica.`,
      va: `Busca activitats en el Banc de recursos, crea un qüestionari amb EduHoot o treballa la programació amb Blockly Games i Robòtica.`,
      es: `Busca actividades en el Banco de recursos, crea un cuestionario con EduHoot o trabaja la programación con Blockly Games y Robótica.`
    },
    'commons.guide.step4.title': { ca: `Dona accés a l'alumnat`, es: `Da acceso al alumnado` },
    'commons.guide.step4.desc': {
      ca: `Des del tauler del professorat genera codis i PIN per al teu grup, sense correu ni noms.`,
      es: `Desde el panel del profesorado genera códigos y PIN para tu grupo, sin correo ni nombres.`
    },
    'commons.guide.step5.title': { ca: `Fes el seguiment`, es: `Haz el seguimiento` },
    'commons.guide.step5.desc': {
      ca: `Consulta el resum de credencials i l'activitat des del tauler del professorat.`,
      es: `Consulta el resumen de credenciales y la actividad desde el panel del profesorado.`
    },
    'commons.students.eyebrow': { ca: `Alumnat`, es: `Alumnado` },
    'commons.students.title': { ca: `Com entra l'alumnat`, es: `Cómo entra el alumnado` },
    'commons.students.text': {
      ca: `L'alumnat no necessita correu electrònic ni nom real: entra amb un <strong>codi públic i un PIN</strong> que generes des del tauler. Així treballem sense recollir dades personals innecessàries.`,
      es: `El alumnado no necesita correo electrónico ni nombre real: entra con un <strong>código público y un PIN</strong> que generas desde el panel. Así trabajamos sin recoger datos personales innecesarios.`
    },
    'commons.students.teacher.title': { ca: `Tauler del professorat`, es: `Panel del profesorado` },
    'commons.students.teacher.desc': {
      ca: `Genera codis i PIN, i consulta el resum de credencials i serveis.`,
      es: `Genera códigos y PIN, y consulta el resumen de credenciales y servicios.`
    },
    'commons.students.student.title': { ca: `Tauler de l'alumnat`, es: `Panel del alumnado` },
    'commons.students.student.desc': {
      ca: `Vista de l'alumnat per entrar amb el codi i el PIN i accedir a les activitats.`,
      va: `Vista de l'alumnat per a entrar amb el codi i el PIN i accedir a les activitats.`,
      es: `Vista del alumnado para entrar con el código y el PIN y acceder a las actividades.`
    },

    /* ---------- Privacitat i termes ---------- */
    'terms.docTitle': {
      ca: `Termes i condicions d'ús — Comunitat EduTicTac`,
      es: `Términos y condiciones de uso — Comunidad EduTicTac`
    },
    'terms.metaDescription': {
      ca: `Termes i condicions d'ús de la Comunitat EduTicTac: compte, serveis gratuïts, EduCrea, dades de l'alumnat i responsabilitat.`,
      es: `Términos y condiciones de uso de la Comunidad EduTicTac: cuenta, servicios gratuitos, EduCrea, datos del alumnado y responsabilidad.`
    },
    'privacy.docTitle': {
      ca: `Política de privacitat — Comunitat EduTicTac`,
      es: `Política de privacidad — Comunidad EduTicTac`
    },
    'privacy.metaDescription': {
      ca: `Política de privacitat de les aplicacions de la Comunitat EduTicTac: quines dades demanem, per a què i com controlar-les.`,
      es: `Política de privacidad de las aplicaciones de la Comunidad EduTicTac: qué datos pedimos, para qué y cómo controlarlos.`
    },
    'privacy.h1': { ca: `Política de privacitat`, es: `Política de privacidad` },
    'privacy.subtitle': {
      ca: `Què fem amb les teves dades a les aplicacions de la Comunitat EduTicTac.`,
      va: `Què fem amb les teues dades en les aplicacions de la Comunitat EduTicTac.`,
      es: `Qué hacemos con tus datos en las aplicaciones de la Comunidad EduTicTac.`
    },
    'privacy.principles.eyebrow': { ca: `En quatre línies`, es: `En cuatro líneas` },
    'privacy.principles.title': { ca: `Principis de la comunitat`, es: `Principios de la comunidad` },
    'privacy.principle.free': {
      ca: `<strong class="text-slate-900">Programari lliure.</strong> El codi font de totes les aplicacions és públic i es pot auditar a <a class="text-blue-600 hover:underline" href="https://git.edutictac.es" target="_blank" rel="noopener">git.edutictac.es</a>.`,
      es: `<strong class="text-slate-900">Software libre.</strong> El código fuente de todas las aplicaciones es público y se puede auditar en <a class="text-blue-600 hover:underline" href="https://git.edutictac.es" target="_blank" rel="noopener">git.edutictac.es</a>.`
    },
    'privacy.principle.ads': {
      ca: `<strong class="text-slate-900">Sense publicitat ni venda de dades.</strong> No mostrem anuncis ni venem dades. Només hi intervenen altres empreses quan cal per a prestar el servei, com s'explica en cada aplicació.`,
      es: `<strong class="text-slate-900">Sin publicidad ni venta de datos.</strong> No mostramos anuncios ni vendemos datos. Solo intervienen otras empresas cuando hace falta para prestar el servicio, como se explica en cada aplicación.`
    },
    'privacy.principle.minimal': {
      ca: `<strong class="text-slate-900">Dades mínimes.</strong> Cada aplicació només demana el que necessita per funcionar; la majoria no demanen res.`,
      va: `<strong class="text-slate-900">Dades mínimes.</strong> Cada aplicació només demana el que necessita per a funcionar; la majoria no demanen res.`,
      es: `<strong class="text-slate-900">Datos mínimos.</strong> Cada aplicación solo pide lo que necesita para funcionar; la mayoría no piden nada.`
    },
    'privacy.principle.servers': {
      ca: `<strong class="text-slate-900">Servidors propis a la Unió Europea.</strong> Les aplicacions i les seves dades s'allotgen en un servidor propi de la comunitat (Contabo, a França). Google intervé si entres amb el teu compte de Google o si uses la IA d'EduCrea amb Gemini.`,
      va: `<strong class="text-slate-900">Servidors propis en la Unió Europea.</strong> Les aplicacions i les seues dades s'allotgen en un servidor propi de la comunitat (Contabo, a França). Google intervé si entres amb el teu compte de Google o si uses la IA d'EduCrea amb Gemini.`,
      es: `<strong class="text-slate-900">Servidores propios en la Unión Europea.</strong> Las aplicaciones y sus datos se alojan en un servidor propio de la comunidad (Contabo, en Francia). Google interviene si entras con tu cuenta de Google o si usas la IA de EduCrea con Gemini.`
    },
    'privacy.controller.title': {
      ca: `Responsable i contacte`,
      es: `Responsable y contacto`
    },
    'privacy.controller.p1': {
      ca: `El responsable del tractament de les dades és <strong class="text-slate-900">Samuel Soriano</strong>, que coordina la Comunitat EduTicTac. Per a qualsevol qüestió de privacitat o per exercir els teus drets, escriu a <a class="text-blue-600 hover:underline" href="mailto:info@sasogu.es">info@sasogu.es</a>.`,
      va: `El responsable del tractament de les dades és <strong class="text-slate-900">Samuel Soriano</strong>, que coordina la Comunitat EduTicTac. Per a qualsevol qüestió de privacitat o per a exercir els teus drets, escriu a <a class="text-blue-600 hover:underline" href="mailto:info@sasogu.es">info@sasogu.es</a>.`,
      es: `El responsable del tratamiento de los datos es <strong class="text-slate-900">Samuel Soriano</strong>, que coordina la Comunidad EduTicTac. Para cualquier cuestión de privacidad o para ejercer tus derechos, escribe a <a class="text-blue-600 hover:underline" href="mailto:info@sasogu.es">info@sasogu.es</a>.`
    },
    'privacy.apps.eyebrow': { ca: `Servei a servei`, es: `Servicio a servicio` },
    'privacy.apps.title': { ca: `Aplicacions`, es: `Aplicaciones` },
    'privacy.apps.account.name': {
      ca: `Compte EduTicTac`,
      es: `Cuenta EduTicTac`
    },
    'privacy.apps.account.p1': {
      ca: `Inici de sessió comú (Authentik) per als serveis que necessiten compte, com EduTicTac Prompt, la forja o els vídeos. És opcional i està pensat per al professorat; l'alumnat no en necessita cap.`,
      es: `Inicio de sesión común (Authentik) para los servicios que necesitan cuenta, como EduTicTac Prompt, la forja o los vídeos. Es opcional y está pensado para el profesorado; el alumnado no necesita ninguna.`
    },
    'privacy.apps.account.p2': {
      ca: `<strong class="text-slate-900">Dades:</strong> nom d'usuari, nom i correu electrònic, i una cookie tècnica de sessió. Pots entrar amb usuari i contrasenya o amb el teu compte de Google. Si tries Google, Google sap que has iniciat sessió a EduTicTac i ens envia el teu nom i el teu correu; no rep cap contingut teu.`,
      va: `<strong class="text-slate-900">Dades:</strong> nom d'usuari, nom i correu electrònic, i una cookie tècnica de sessió. Pots entrar amb usuari i contrasenya o amb el teu compte de Google. Si tries Google, Google sap que has iniciat sessió en EduTicTac i ens envia el teu nom i el teu correu; no rep cap contingut teu.`,
      es: `<strong class="text-slate-900">Datos:</strong> nombre de usuario, nombre y correo electrónico, y una cookie técnica de sesión. Puedes entrar con usuario y contraseña o con tu cuenta de Google. Si eliges Google, Google sabe que has iniciado sesión en EduTicTac y nos envía tu nombre y tu correo; no recibe ningún contenido tuyo.`
    },
    'privacy.apps.account.license': {
      ca: `Programari lliure · Authentik,`,
      es: `Software libre · Authentik,`
    },
    'privacy.apps.prompt.name': {
      ca: `EduTicTac Prompt`,
      es: `EduTicTac Prompt`
    },
    'privacy.apps.prompt.p1': {
      ca: `Generador de prompts educatius. Sense compte, els prompts es guarden només al teu dispositiu i generar un prompt no crida cap IA.`,
      va: `Generador de prompts educatius. Sense compte, els prompts es guarden només en el teu dispositiu i generar un prompt no crida cap IA.`,
      es: `Generador de prompts educativos. Sin cuenta, los prompts se guardan solo en tu dispositivo y generar un prompt no llama a ninguna IA.`
    },
    'privacy.apps.prompt.p2': {
      ca: `<strong class="text-slate-900">Dades:</strong> si inicies sessió amb el compte EduTicTac i sincronitzes la biblioteca, els teus prompts es guarden al servidor de la comunitat associats al teu compte. Són privats: només tu els veus. No escriguis dades personals de l'alumnat als prompts.`,
      va: `<strong class="text-slate-900">Dades:</strong> si inicies sessió amb el compte EduTicTac i sincronitzes la biblioteca, els teus prompts es guarden en el servidor de la comunitat associats al teu compte. Són privats: només tu els veus. No escrigues dades personals de l'alumnat en els prompts.`,
      es: `<strong class="text-slate-900">Datos:</strong> si inicias sesión con la cuenta EduTicTac y sincronizas la biblioteca, tus prompts se guardan en el servidor de la comunidad asociados a tu cuenta. Son privados: solo tú los ves. No escribas datos personales del alumnado en los prompts.`
    },
    'privacy.apps.prompt.license': {
      ca: `Programari lliure · codi a`,
      va: `Programari lliure · codi en`,
      es: `Software libre · código en`
    },
    'privacy.apps.resources.name': { ca: `Banc de recursos`, es: `Banco de recursos` },
    'privacy.apps.resources.p1': {
      ca: `Directori de jocs educatius. No cal crear cap compte: la identitat és anònima (una cookie tècnica sense dades personals) i s'usa només per a recordar les teves valoracions i favorits.`,
      va: `Directori de jocs educatius. No cal crear cap compte: la identitat és anònima (una cookie tècnica sense dades personals) i s'usa només per a recordar les teues valoracions i favorits.`,
      es: `Directorio de juegos educativos. No hace falta crear ninguna cuenta: la identidad es anónima (una cookie técnica sin datos personales) y se usa solo para recordar tus valoraciones y favoritos.`
    },
    'privacy.apps.resources.p2': {
      ca: `<strong class="text-slate-900">Dades:</strong> valoracions, avisos d'enllaços trencats i favorits, associats a la cookie anònima. Sense seguiment, sense publicitat, sense tercers.`,
      es: `<strong class="text-slate-900">Datos:</strong> valoraciones, reportes de enlaces rotos y favoritos, asociados a la cookie anónima. Sin seguimiento, sin publicidad, sin terceros.`
    },
    'privacy.apps.resources.license': { ca: `Programari lliure · codi a`, es: `Software libre · código en` },
    'privacy.apps.edumusic.name': { ca: `EduMusic`, es: `EduMusic` },
    'privacy.apps.edumusic.p1': {
      ca: `Jocs musicals interactius. No cal crear cap compte per a jugar.`,
      es: `Juegos musicales interactivos. No hace falta crear ninguna cuenta para jugar.`
    },
    'privacy.apps.edumusic.p2': {
      ca: `<strong class="text-slate-900">Dades:</strong> si vols aparèixer al rànquing, tries lliurement un pseudònim; només es guarda aquest nom i la puntuació, mai dades personals. Sense seguiment, sense publicitat, sense tercers.`,
      va: `<strong class="text-slate-900">Dades:</strong> si vols aparéixer en el rànquing, tries lliurement un pseudònim; només es guarda eixe nom i la puntuació, mai dades personals. Sense seguiment, sense publicitat, sense tercers.`,
      es: `<strong class="text-slate-900">Datos:</strong> si quieres aparecer en la clasificación, eliges libremente un seudónimo; solo se guarda ese nombre y la puntuación, nunca datos personales. Sin seguimiento, sin publicidad, sin terceros.`
    },
    'privacy.apps.edumusic.license': { ca: `Programari lliure · codi a`, es: `Software libre · código en` },
    'privacy.apps.educrea.name': { ca: `EduCrea`, es: `EduCrea` },
    'privacy.apps.educrea.p1': {
      ca: `Creació de materials educatius amb ajuda de la intel·ligència artificial. Es pot provar com a visitant o entrar amb el compte EduTicTac.`,
      es: `Creación de materiales educativos con ayuda de la inteligencia artificial. Se puede probar como visitante o entrar con la cuenta EduTicTac.`
    },
    'privacy.apps.educrea.data': {
      ca: `<strong class="text-slate-900">Dades:</strong> el correu del compte, els projectes (encàrrecs, fitxers, fonts, imatges, àudios i versions anteriors), les propostes de la IA i un registre d'ús sense el text dels encàrrecs: data, servei, model, quantitat de text processat i cost. Si demanes participar en la beta, també el nivell o l'especialitat i l'ús previst que ens indiquis. Si guardes una clau pròpia d'IA, es desa xifrada; com a visitant, la clau és temporal.`,
      va: `<strong class="text-slate-900">Dades:</strong> el correu del compte, els projectes (encàrrecs, fitxers, fonts, imatges, àudios i versions anteriors), les propostes de la IA i un registre d'ús sense el text dels encàrrecs: data, servei, model, quantitat de text processat i cost. Si demanes participar en la beta, també el nivell o l'especialitat i l'ús previst que ens indiques. Si guardes una clau pròpia d'IA, es guarda xifrada; com a visitant, la clau és temporal.`,
      es: `<strong class="text-slate-900">Datos:</strong> el correo de la cuenta, los proyectos (encargos, archivos, fuentes, imágenes, audios y versiones anteriores), las propuestas de la IA y un registro de uso sin el texto de los encargos: fecha, servicio, modelo, cantidad de texto procesado y coste. Si pides participar en la beta, también el nivel o la especialidad y el uso previsto que nos indiques. Si guardas una clave propia de IA, se almacena cifrada; como visitante, la clave es temporal.`
    },
    'privacy.apps.educrea.guest': {
      ca: `<strong class="text-slate-900">Visitants:</strong> la sessió dura 7 dies. Quan caduca, perds l'accés als projectes, però no s'esborren automàticament del servidor. Esborra'ls abans de sortir si no els vols conservar.`,
      va: `<strong class="text-slate-900">Visitants:</strong> la sessió dura 7 dies. Quan caduca, perds l'accés als projectes, però no s'esborren automàticament del servidor. Esborra'ls abans d'eixir si no els vols conservar.`,
      es: `<strong class="text-slate-900">Visitantes:</strong> la sesión dura 7 días. Cuando caduca, pierdes el acceso a los proyectos, pero no se borran automáticamente del servidor. Bórralos antes de salir si no quieres conservarlos.`
    },
    'privacy.apps.educrea.ai': {
      ca: `<strong class="text-slate-900">Intel·ligència artificial:</strong> quan demanes una generació, s'envien al servei d'IA la teva instrucció i el contingut necessari del projecte, com ara els fitxers i les fonts que fas servir. No hi enviem el teu nom ni el teu correu.`,
      va: `<strong class="text-slate-900">Intel·ligència artificial:</strong> quan demanes una generació, s'envien al servei d'IA la teua instrucció i el contingut necessari del projecte, com ara els fitxers i les fonts que uses. No hi enviem el teu nom ni el teu correu.`,
      es: `<strong class="text-slate-900">Inteligencia artificial:</strong> cuando pides una generación, se envían al servicio de IA tu instrucción y el contenido necesario del proyecto, como los archivos y las fuentes que usas. No enviamos tu nombre ni tu correo.`
    },
    'privacy.apps.educrea.included': {
      ca: `<strong class="text-slate-900">IA EduCrea (inclosa):</strong> el servei és Google Gemini. Google actua com a encarregat del tractament, no fa servir el contingut per a millorar els seus productes i el registra durant un temps limitat per a detectar usos prohibits. El pot emmagatzemar temporalment en països de fora de la Unió Europea.`,
      va: `<strong class="text-slate-900">IA EduCrea (inclosa):</strong> el servei és Google Gemini. Google actua com a encarregat del tractament, no usa el contingut per a millorar els seus productes i el registra durant un temps limitat per a detectar usos prohibits. El pot emmagatzemar temporalment en països de fora de la Unió Europea.`,
      es: `<strong class="text-slate-900">IA EduCrea (incluida):</strong> el servicio es Google Gemini. Google actúa como encargado del tratamiento, no usa el contenido para mejorar sus productos y lo registra durante un tiempo limitado para detectar usos prohibidos. Puede almacenarlo temporalmente en países de fuera de la Unión Europea.`
    },
    'privacy.apps.educrea.own': {
      ca: `<strong class="text-slate-900">Clau pròpia d'IA:</strong> el contingut s'envia al proveïdor que tries (per exemple, Google, OpenAI, Anthropic, OpenRouter o Groq), amb les condicions que hagis acceptat amb ell.`,
      va: `<strong class="text-slate-900">Clau pròpia d'IA:</strong> el contingut s'envia al proveïdor que tries (per exemple, Google, OpenAI, Anthropic, OpenRouter o Groq), amb les condicions que hages acceptat amb ell.`,
      es: `<strong class="text-slate-900">Clave propia de IA:</strong> el contenido se envía al proveedor que elijas (por ejemplo, Google, OpenAI, Anthropic, OpenRouter o Groq), con las condiciones que hayas aceptado con él.`
    },
    'privacy.apps.educrea.banks': {
      ca: `<strong class="text-slate-900">Bancs d'imatges i sons:</strong> les cerques les fa el nostre servidor. ARASAAC, Openverse, Wikimedia Commons o The Met reben les paraules que busques, però no qui ets.`,
      va: `<strong class="text-slate-900">Bancs d'imatges i sons:</strong> les cerques les fa el nostre servidor. ARASAAC, Openverse, Wikimedia Commons o The Met reben les paraules que busques, però no qui eres.`,
      es: `<strong class="text-slate-900">Bancos de imágenes y sonidos:</strong> las búsquedas las hace nuestro servidor. ARASAAC, Openverse, Wikimedia Commons o The Met reciben las palabras que buscas, pero no quién eres.`
    },
    'privacy.apps.educrea.students': {
      ca: `<strong class="text-slate-900">No hi posis dades de l'alumnat:</strong> ni noms, ni qualificacions, ni diagnòstics, ni fotos, ni treballs identificables, tampoc en els documents que pugis.`,
      va: `<strong class="text-slate-900">No hi poses dades de l'alumnat:</strong> ni noms, ni qualificacions, ni diagnòstics, ni fotos, ni treballs identificables, tampoc en els documents que puges.`,
      es: `<strong class="text-slate-900">No incluyas datos del alumnado:</strong> ni nombres, ni calificaciones, ni diagnósticos, ni fotos, ni trabajos identificables, tampoco en los documentos que subas.`
    },
    'privacy.apps.educrea.license': { ca: `Programari lliure (AGPL-3.0) · codi a`, es: `Software libre (AGPL-3.0) · código en` },
    'privacy.apps.commons.name': { ca: `EduTicTac Commons`, es: `EduTicTac Commons` },
    'privacy.apps.commons.p1': {
      ca: `Espai de classe: el professorat crea grups, proposa activitats i comparteix fitxers. L'alumnat no crea cap compte: entra amb un codi de tres caràcters i un PIN que li dona el docent.`,
      es: `Espacio de clase: el profesorado crea grupos, propone actividades y comparte ficheros. El alumnado no crea ninguna cuenta: entra con un código de tres caracteres y un PIN que le da el docente.`
    },
    'privacy.apps.commons.students': {
      ca: `<strong class="text-slate-900">Dades de l'alumnat:</strong> el codi, el PIN protegit de manera que ningú el pot llegir, la icona triada, les puntuacions i les activitats fetes i, si el docent ho activa, els fitxers que lliura. No demanem ni el nom ni el correu. Només el docent sap a qui ha donat cada codi.`,
      va: `<strong class="text-slate-900">Dades de l'alumnat:</strong> el codi, el PIN protegit de manera que ningú el pot llegir, la icona triada, les puntuacions i les activitats fetes i, si el docent ho activa, els fitxers que entrega. No demanem ni el nom ni el correu. Només el docent sap a qui ha donat cada codi.`,
      es: `<strong class="text-slate-900">Datos del alumnado:</strong> el código, el PIN protegido de manera que nadie lo puede leer, el icono elegido, las puntuaciones y las actividades hechas y, si el docente lo activa, los ficheros que entrega. No pedimos ni el nombre ni el correo. Solo el docente sabe a quién ha dado cada código.`
    },
    'privacy.apps.commons.teachers': {
      ca: `<strong class="text-slate-900">Dades del professorat:</strong> un identificador del compte sense nom ni correu, els grups, les activitats, els fitxers compartits i les imatges i els sons que desa al Rebost.`,
      va: `<strong class="text-slate-900">Dades del professorat:</strong> un identificador del compte sense nom ni correu, els grups, les activitats, els fitxers compartits i les imatges i els sons que guarda en el Rebost.`,
      es: `<strong class="text-slate-900">Datos del profesorado:</strong> un identificador de la cuenta sin nombre ni correo, los grupos, las actividades, los ficheros compartidos y las imágenes y los sonidos que guarda en el Rebost.`
    },
    'privacy.apps.commons.retention': {
      ca: `<strong class="text-slate-900">Quant de temps:</strong> les dades del grup es conserven fins que el docent l'esborra. En esborrar-lo, també s'eliminen els codis, les puntuacions i els fitxers.`,
      es: `<strong class="text-slate-900">Cuánto tiempo:</strong> los datos del grupo se conservan hasta que el docente lo borra. Al borrarlo, también se eliminan los códigos, las puntuaciones y los ficheros.`
    },
    'privacy.apps.commons.care': {
      ca: `<strong class="text-slate-900">Per al professorat:</strong> no escriguis noms ni altres dades personals de l'alumnat a l'etiqueta del grup, als títols ni als noms dels fitxers.`,
      va: `<strong class="text-slate-900">Per al professorat:</strong> no escrigues noms ni altres dades personals de l'alumnat en l'etiqueta del grup, en els títols ni en els noms dels fitxers.`,
      es: `<strong class="text-slate-900">Para el profesorado:</strong> no escribas nombres ni otros datos personales del alumnado en la etiqueta del grupo, en los títulos ni en los nombres de los ficheros.`
    },
    'privacy.apps.commons.centres': {
      ca: `<strong class="text-slate-900">Instal·lacions dels centres:</strong> si un centre instal·la Commons al seu servidor, les dades queden al centre, que n'és el responsable. Aquesta pàgina només parla del servei de commons.edutictac.es.`,
      va: `<strong class="text-slate-900">Instal·lacions dels centres:</strong> si un centre instal·la Commons en el seu servidor, les dades queden en el centre, que n'és el responsable. Esta pàgina només parla del servici de commons.edutictac.es.`,
      es: `<strong class="text-slate-900">Instalaciones de los centros:</strong> si un centro instala Commons en su servidor, los datos quedan en el centro, que es el responsable. Esta página solo habla del servicio de commons.edutictac.es.`
    },
    'privacy.apps.commons.license': { ca: `Programari lliure · codi a`, es: `Software libre · código en` },
    'privacy.apps.oyla.name': { ca: `Oyla`, es: `Oyla` },
    'privacy.apps.oyla.p1': {
      ca: `Presentacions interactives amb preguntes al públic. Per a participar-hi no cal cap compte.`,
      es: `Presentaciones interactivas con preguntas al público. Para participar no hace falta ninguna cuenta.`
    },
    'privacy.apps.oyla.p2': {
      ca: `<strong class="text-slate-900">Dades:</strong> les presentacions, les respostes i un identificador aleatori de cada dispositiu, que serveix per a no perdre les respostes si es talla la connexió. En els concursos, també el sobrenom que tria cada participant. Demana a l'alumnat que no hi posi el nom real.`,
      va: `<strong class="text-slate-900">Dades:</strong> les presentacions, les respostes i un identificador aleatori de cada dispositiu, que servix per a no perdre les respostes si es talla la connexió. En els concursos, també el sobrenom que tria cada participant. Demana a l'alumnat que no hi pose el nom real.`,
      es: `<strong class="text-slate-900">Datos:</strong> las presentaciones, las respuestas y un identificador aleatorio de cada dispositivo, que sirve para no perder las respuestas si se corta la conexión. En los concursos, también el apodo que elige cada participante. Pide al alumnado que no ponga su nombre real.`
    },
    'privacy.apps.oyla.retention': {
      ca: `<strong class="text-slate-900">Quant de temps:</strong> les presentacions creades sense compte s'esborren, amb les respostes, després de 30 dies sense ús. Les creades amb el compte EduTicTac es conserven fins que les esborres.`,
      es: `<strong class="text-slate-900">Cuánto tiempo:</strong> las presentaciones creadas sin cuenta se borran, con las respuestas, después de 30 días sin uso. Las creadas con la cuenta EduTicTac se conservan hasta que las borras.`
    },
    'privacy.apps.blocs.name': { ca: `Blocs`, es: `Blocs` },
    'privacy.apps.blocs.p1': {
      ca: `Programació per blocs. Sense compte, els projectes es queden al teu dispositiu.`,
      va: `Programació per blocs. Sense compte, els projectes es queden en el teu dispositiu.`,
      es: `Programación por bloques. Sin cuenta, los proyectos se quedan en tu dispositivo.`
    },
    'privacy.apps.blocs.p2': {
      ca: `<strong class="text-slate-900">Dades:</strong> si inicies sessió i deses un projecte al teu compte, es guarden al servidor el projecte, el títol, la data i les imatges que hi pugis, amb un identificador sense nom ni correu.`,
      va: `<strong class="text-slate-900">Dades:</strong> si inicies sessió i guardes un projecte en el teu compte, es guarden en el servidor el projecte, el títol, la data i les imatges que hi puges, amb un identificador sense nom ni correu.`,
      es: `<strong class="text-slate-900">Datos:</strong> si inicias sesión y guardas un proyecto en tu cuenta, se guardan en el servidor el proyecto, el título, la fecha y las imágenes que subas, con un identificador sin nombre ni correo.`
    },
    'privacy.apps.blocs.license': { ca: `Programari lliure · codi a`, es: `Software libre · código en` },
    'privacy.apps.junior.name': { ca: `Blocs Junior`, es: `Blocs Junior` },
    'privacy.apps.junior.p1': {
      ca: `Programació per blocs per a Infantil i primer cicle de Primària. No cal cap compte. Els projectes, els dibuixos i les gravacions de veu es queden al navegador del dispositiu; no s'envien al servidor.`,
      va: `Programació per blocs per a Infantil i primer cicle de Primària. No cal cap compte. Els projectes, els dibuixos i les gravacions de veu es queden en el navegador del dispositiu; no s'envien al servidor.`,
      es: `Programación por bloques para Infantil y primer ciclo de Primaria. No hace falta ninguna cuenta. Los proyectos, los dibujos y las grabaciones de voz se quedan en el navegador del dispositivo; no se envían al servidor.`
    },
    'privacy.apps.junior.license': { ca: `Programari lliure · codi a`, es: `Software libre · código en` },
    'privacy.apps.books.name': { ca: `Llibres`, es: `Llibres` },
    'privacy.apps.books.p1': {
      ca: `Taller per a crear i llegir llibres digitals. No cal cap compte: els llibres es guarden al navegador del dispositiu.`,
      va: `Taller per a crear i llegir llibres digitals. No cal cap compte: els llibres es guarden en el navegador del dispositiu.`,
      es: `Taller para crear y leer libros digitales. No hace falta ninguna cuenta: los libros se guardan en el navegador del dispositivo.`
    },
    'privacy.apps.books.p2': {
      ca: `<strong class="text-slate-900">Dades:</strong> només si tries publicar un llibre, se n'envia una còpia al servidor de la comunitat. Abans de publicar-lo, comprova que no hi hagi noms, fotos ni altres dades de l'alumnat.`,
      va: `<strong class="text-slate-900">Dades:</strong> només si tries publicar un llibre, se n'envia una còpia al servidor de la comunitat. Abans de publicar-lo, comprova que no hi haja noms, fotos ni altres dades de l'alumnat.`,
      es: `<strong class="text-slate-900">Datos:</strong> solo si eliges publicar un libro, se envía una copia al servidor de la comunidad. Antes de publicarlo, comprueba que no haya nombres, fotos ni otros datos del alumnado.`
    },
    'privacy.apps.books.license': { ca: `Programari lliure · codi a`, es: `Software libre · código en` },
    'privacy.apps.eduhoot.name': { ca: `EduHoot`, es: `EduHoot` },
    'privacy.apps.eduhoot.p1': {
      ca: `Joc de preguntes tipus concurs. L'alumnat que juga no necessita cap compte: només tria un pseudònim per a aquesta partida, que desapareix en acabar.`,
      va: `Joc de preguntes tipus concurs. L'alumnat que juga no necessita cap compte: només tria un pseudònim per a eixa partida, que desapareix en acabar.`,
      es: `Juego de preguntas tipo concurso. El alumnado que juega no necesita ninguna cuenta: solo elige un seudónimo para esa partida, que desaparece al terminar.`
    },
    'privacy.apps.eduhoot.p2': {
      ca: `<strong class="text-slate-900">Dades:</strong> el professorat que crea qüestionaris entra amb el seu compte de Google; es guarden el nom, el correu i els qüestionaris que crea. Sense publicitat.`,
      va: `<strong class="text-slate-900">Dades:</strong> el professorat que crea qüestionaris entra amb el seu compte de Google; es guarden el nom, el correu i els qüestionaris que crea. Sense publicitat.`,
      es: `<strong class="text-slate-900">Datos:</strong> el profesorado que crea cuestionarios entra con su cuenta de Google; se guardan el nombre, el correo y los cuestionarios que crea. Sin publicidad.`
    },
    'privacy.apps.eduhoot.license': { ca: `Programari lliure (AGPL-3.0) · codi a`, es: `Software libre (AGPL-3.0) · código en` },
    'privacy.apps.breu.name': { ca: `Breu`, es: `Breu` },
    'privacy.apps.breu.p1': {
      ca: `Escurçador d'enllaços del professorat. Cal iniciar sessió amb el compte EduTicTac per a crear enllaços; qualsevol persona pot obrir un enllaç curt sense compte.`,
      es: `Acortador de enlaces del profesorado. Hay que iniciar sesión con la cuenta EduTicTac para crear enlaces; cualquier persona puede abrir un enlace corto sin cuenta.`
    },
    'privacy.apps.breu.p2': {
      ca: `<strong class="text-slate-900">Dades:</strong> correu del compte, adreça de destinació, àlies, data de creació i estadístiques de visites agregades (país, navegador, sistema operatiu i referent). No es guarden adreces IP individuals.`,
      es: `<strong class="text-slate-900">Datos:</strong> correo de la cuenta, dirección de destino, alias, fecha de creación y estadísticas de visitas agregadas (país, navegador, sistema operativo y referente). No se guardan direcciones IP individuales.`
    },
    'privacy.apps.breu.license': { ca: `Programari lliure (MIT) · codi a`, es: `Software libre (MIT) · código en` },
    'privacy.apps.jclic.name': { ca: `JClic`, es: `JClic` },
    'privacy.apps.jclic.p1': {
      ca: `Biblioteca d'activitats educatives. No es demana cap dada: no cal compte ni identificar-se per a fer les activitats.`,
      es: `Biblioteca de actividades educativas. No se pide ningún dato: no hace falta cuenta ni identificarse para hacer las actividades.`
    },
    'privacy.apps.jclic.license': { ca: `Programari lliure · codi a`, es: `Software libre · código en` },
    'privacy.apps.blockly.name': { ca: `Blockly Games`, es: `Blockly Games` },
    'privacy.apps.blockly.p1': {
      ca: `Jocs de programació per blocs. No cal cap compte; el progrés queda només al navegador de l'alumne.`,
      es: `Juegos de programación por bloques. No hace falta ninguna cuenta; el progreso queda solo en el navegador del alumno.`
    },
    'privacy.apps.blockly.license': { ca: `Programari lliure (Apache-2.0) · codi a`, es: `Software libre (Apache-2.0) · código en` },
    'privacy.apps.robotics.name': { ca: `Robòtica`, es: `Robótica` },
    'privacy.apps.robotics.p1': {
      ca: `Simulador de micro:bit i ESP32 al navegador. No hi ha cap servidor de dades: el progrés i el pseudònim de l'alumnat es guarden només en l'ordinador o tauleta de l'aula (<code>localStorage</code>).`,
      es: `Simulador de micro:bit y ESP32 en el navegador. No hay ningún servidor de datos: el progreso y el seudónimo del alumnado se guardan solo en el ordenador o tableta del aula (<code>localStorage</code>).`
    },
    'privacy.apps.robotics.license': { ca: `Programari lliure (MIT) · codi a`, es: `Software libre (MIT) · código en` },
    'privacy.rights.title': {
      ca: `Els teus drets`,
      es: `Tus derechos`
    },
    'privacy.rights.basis': {
      ca: `<strong class="text-slate-900">Per què les tractem.</strong> Les dades dels comptes es tracten amb el teu consentiment, que dones en crear el compte, i només per donar-te accés als serveis. No es venen ni s'usen per a publicitat. Els proveïdors que ens presten servei, com l'allotjament o la IA d'EduCrea, les tracten per encàrrec nostre.`,
      va: `<strong class="text-slate-900">Per què les tractem.</strong> Les dades dels comptes es tracten amb el teu consentiment, que dones en crear el compte, i només per a donar-te accés als serveis. No es venen ni s'usen per a publicitat. Els proveïdors que ens presten servei, com l'allotjament o la IA d'EduCrea, les tracten per encàrrec nostre.`,
      es: `<strong class="text-slate-900">Por qué los tratamos.</strong> Los datos de las cuentas se tratan con tu consentimiento, que das al crear la cuenta, y solo para darte acceso a los servicios. No se venden ni se usan para publicidad. Los proveedores que nos prestan servicio, como el alojamiento o la IA de EduCrea, los tratan por encargo nuestro.`
    },
    'privacy.rights.retention': {
      ca: `<strong class="text-slate-900">Quant de temps.</strong> Mentre el compte estigui actiu. Si demanes esborrar-lo, s'eliminen el compte i el contingut associat en un termini màxim de 30 dies.`,
      va: `<strong class="text-slate-900">Quant de temps.</strong> Mentre el compte estiga actiu. Si demanes esborrar-lo, s'eliminen el compte i el contingut associat en un termini màxim de 30 dies.`,
      es: `<strong class="text-slate-900">Cuánto tiempo.</strong> Mientras la cuenta esté activa. Si pides borrarla, se eliminan la cuenta y el contenido asociado en un plazo máximo de 30 días.`
    },
    'privacy.rights.logs': {
      ca: `<strong class="text-slate-900">Registres del servidor.</strong> Com qualsevol web, el servidor apunta l'adreça IP, la data i la pàgina demanada, per a resoldre errors i detectar atacs. Els de la web s'esborren al cap d'uns 14 dies; els interns d'algunes aplicacions, quan s'actualitza l'aplicació.`,
      va: `<strong class="text-slate-900">Registres del servidor.</strong> Com qualsevol web, el servidor apunta l'adreça IP, la data i la pàgina demanada, per a resoldre errors i detectar atacs. Els de la web s'esborren al cap d'uns 14 dies; els interns d'algunes aplicacions, quan s'actualitza l'aplicació.`,
      es: `<strong class="text-slate-900">Registros del servidor.</strong> Como cualquier web, el servidor anota la dirección IP, la fecha y la página pedida, para resolver errores y detectar ataques. Los de la web se borran al cabo de unos 14 días; los internos de algunas aplicaciones, cuando se actualiza la aplicación.`
    },
    'privacy.rights.p1': {
      ca: `<strong class="text-slate-900">Què pots fer.</strong> Pots demanar l'accés, la rectificació, l'esborrament o la portabilitat de les teves dades, o oposar-te al tractament, escrivint a <a class="text-blue-600 hover:underline" href="mailto:info@sasogu.es">info@sasogu.es</a>. Si no estàs d'acord amb la resposta, pots reclamar davant l'<a class="text-blue-600 hover:underline" href="https://www.aepd.es" target="_blank" rel="noopener">Agència Espanyola de Protecció de Dades</a>.`,
      va: `<strong class="text-slate-900">Què pots fer.</strong> Pots demanar l'accés, la rectificació, l'esborrament o la portabilitat de les teues dades, o oposar-te al tractament, escrivint a <a class="text-blue-600 hover:underline" href="mailto:info@sasogu.es">info@sasogu.es</a>. Si no estàs d'acord amb la resposta, pots reclamar davant de l'<a class="text-blue-600 hover:underline" href="https://www.aepd.es" target="_blank" rel="noopener">Agència Espanyola de Protecció de Dades</a>.`,
      es: `<strong class="text-slate-900">Qué puedes hacer.</strong> Puedes pedir el acceso, la rectificación, la supresión o la portabilidad de tus datos, u oponerte al tratamiento, escribiendo a <a class="text-blue-600 hover:underline" href="mailto:info@sasogu.es">info@sasogu.es</a>. Si no estás de acuerdo con la respuesta, puedes reclamar ante la <a class="text-blue-600 hover:underline" href="https://www.aepd.es" target="_blank" rel="noopener">Agencia Española de Protección de Datos</a>.`
    },
    'privacy.rights.minors': {
      ca: `<strong class="text-slate-900">Menors.</strong> Els comptes són per a professorat i persones majors d'edat. L'alumnat pot usar les aplicacions sense compte; a Commons entra amb un codi i un PIN, sense donar el nom ni el correu.`,
      va: `<strong class="text-slate-900">Menors.</strong> Els comptes són per a professorat i persones majors d'edat. L'alumnat pot usar les aplicacions sense compte; en Commons entra amb un codi i un PIN, sense donar el nom ni el correu.`,
      es: `<strong class="text-slate-900">Menores.</strong> Las cuentas son para profesorado y personas mayores de edad. El alumnado puede usar las aplicaciones sin cuenta; en Commons entra con un código y un PIN, sin dar el nombre ni el correo.`
    },
    'privacy.rights.p2': {
      ca: `La documentació completa del projecte —incloent-hi la metodologia de revisió de privacitat servei a servei— és pública al repositori <a class="text-blue-600 hover:underline" href="https://git.edutictac.es/Edutictac/edutictac-commons" target="_blank" rel="noopener">edutictac-commons</a>.`,
      es: `La documentación completa del proyecto —incluida la metodología de revisión de privacidad servicio a servicio— es pública en el repositorio <a class="text-blue-600 hover:underline" href="https://git.edutictac.es/Edutictac/edutictac-commons" target="_blank" rel="noopener">edutictac-commons</a>.`
    },
    'privacy.lastReview': {
      ca: `Última revisió: desembre de 2026 · <a class="hover:underline" href="index.html">Tornar a l'inici</a>`,
      es: `Última revisión: diciembre de 2026 · <a class="hover:underline" href="index.html">Volver al inicio</a>`
    },

    /* ---------- Galetes ---------- */
    'cookies.docTitle': {
      ca: `Cookies i emmagatzematge — Comunitat EduTicTac`,
      es: `Cookies y almacenamiento — Comunidad EduTicTac`
    },
    'cookies.metaDescription': {
      ca: `Cookies i emmagatzematge del navegador que usen les aplicacions de la Comunitat EduTicTac: quines són, per a què i com controlar-les.`,
      va: `Galetes i emmagatzematge del navegador que usen les aplicacions de la Comunitat EduTicTac: quines són, per a què i com controlar-les.`,
      es: `Cookies y almacenamiento del navegador que usan las aplicaciones de la Comunidad EduTicTac: cuáles son, para qué y cómo controlarlas.`
    },
    'cookies.h1': { ca: `Cookies i emmagatzematge`, va: `Galetes i emmagatzematge`, es: `Cookies y almacenamiento` },
    'cookies.subtitle': {
      ca: `Què guarda el navegador quan uses les aplicacions de la Comunitat EduTicTac.`,
      va: `Què guarda el navegador quan uses les aplicacions de la Comunitat EduTicTac.`,
      es: `Qué guarda el navegador cuando usas las aplicaciones de la Comunidad EduTicTac.`
    },
    'cookies.introEyebrow': { ca: `Només el necessari`, va: `Només el necessari`, es: `Solo lo necesario` },
    'cookies.introTitle': { ca: `Què guardem`, es: `Qué guardamos` },
    'cookies.introText': {
      ca: `Les aplicacions d'EduTicTac utilitzen cookies i emmagatzematge del navegador per a mantenir la sessió, protegir l'accés i recordar les teves preferències. No hi ha analítica, publicitat, perfilat ni mesurament de tercers.`,
      va: `Les aplicacions d'EduTicTac utilitzen galetes i emmagatzematge del navegador per a mantindre la sessió, protegir l'accés i recordar les teues preferències. No hi ha analítica, publicitat, perfilatge ni mesurament de tercers.`,
      es: `Las aplicaciones de EduTicTac utilizan cookies y almacenamiento del navegador para mantener la sesión, proteger el acceso y recordar tus preferencias. No hay analítica, publicidad, perfilado ni medición de terceros.`
    },
    'cookies.whyTitle': {
      ca: `Per què no veuràs un avís de consentiment`,
      es: `Por qué no verás un aviso de consentimiento`
    },
    'cookies.whyText': {
      ca: `L'article 22.2 de la LSSI exigeix consentiment per a guardar informació en el teu dispositiu, excepte quan és estrictament necessari per al servei que has demanat o quan tu tries una preferència, com l'idioma o el tema. Totes les cookies d'EduTicTac estan en aquests supòsits, així que no cal un banner.`,
      va: `L'article 22.2 de la LSSI exigix consentiment per a guardar informació en el teu dispositiu, excepte quan és estrictament necessari per al servici que has demanat o quan tu tries una preferència, com l'idioma o el tema. Totes les galetes d'EduTicTac estan en estos supòsits, així que no cal un bàner.`,
      es: `El artículo 22.2 de la LSSI exige consentimiento para guardar información en tu dispositivo, salvo cuando es estrictamente necesario para el servicio que has pedido o cuando tú eliges una preferencia, como el idioma o el tema. Todas las cookies de EduTicTac están en esos supuestos, así que no hace falta un banner.`
    },
    'cookies.tableTitle': { ca: `Cookies`, va: `Galetes`, es: `Cookies` },
    'cookies.tableIntro': {
      ca: `Aquestes són les cookies que poden aparèixer quan uses les aplicacions de la comunitat.`,
      va: `Estes són les galetes que poden aparéixer quan uses les aplicacions de la comunitat.`,
      es: `Estas son las cookies que pueden aparecer cuando usas las aplicaciones de la comunidad.`
    },
    'cookies.colName': { ca: `Nom`, va: `Nom`, es: `Nombre` },
    'cookies.colApp': { ca: `Aplicació`, va: `Aplicació`, es: `Aplicación` },
    'cookies.colPurpose': { ca: `Finalitat`, va: `Finalitat`, es: `Finalidad` },
    'cookies.colDuration': { ca: `Durada`, va: `Duració`, es: `Duración` },
    'cookies.colType': { ca: `Tipus`, va: `Tipus`, es: `Tipo` },
    'cookies.app.community': { ca: `Comunitat`, va: `Comunitat`, es: `Comunidad` },
    'cookies.app.account': { ca: `Compte central`, es: `Cuenta central` },
    'cookies.app.kiosk': { ca: `Quiosc`, va: `Quiosc`, es: `Quiosco` },
    'cookies.app.resources': { ca: `Banc de recursos`, es: `Banco de recursos` },
    'cookies.app.blocs': { ca: `Blocs`, es: `Blocs` },
    'cookies.app.educrea': { ca: `EduCrea`, es: `EduCrea` },
    'cookies.app.eduhoot': { ca: `EduHoot`, es: `EduHoot` },
    'cookies.app.blockly': { ca: `Blockly Games`, es: `Blockly Games` },
    'cookies.app.edumusic': { ca: `EduMusic`, es: `EduMusic` },
    'cookies.language.purpose': { ca: `Recordar l'idioma que tries.`, es: `Recordar el idioma que eliges.` },
    'cookies.language.duration': { ca: `1 any`, es: `1 año` },
    'cookies.theme.purpose': { ca: `Recordar el tema clar, fosc o automàtic.`, va: `Recordar el tema clar, fosc o automàtic.`, es: `Recordar el tema claro, oscuro o automático.` },
    'cookies.theme.duration': { ca: `1 any`, es: `1 año` },
    'cookies.central.purpose': { ca: `Mantenir la sessió i la identitat del compte central.`, es: `Mantener la sesión y la identidad de la cuenta central.` },
    'cookies.central.duration': {
      ca: `180 dies (codi de l'alumnat) · 12 hores (professorat) · 8 hores (accés docent antic)`,
      es: `180 días (código del alumnado) · 12 horas (profesorado) · 8 horas (acceso docente antiguo)`
    },
    'cookies.kiosk.purpose': { ca: `Mantenir la sessió local del quiosc.`, va: `Mantindre la sessió local del quiosc.`, es: `Mantener la sesión local del quiosco.` },
    'cookies.kiosk.duration': { ca: `4 hores`, es: `4 horas` },
    'cookies.resources.purpose': { ca: `Mantenir la sessió del Banc i completar el login.`, es: `Mantener la sesión del Banco y completar el login.` },
    'cookies.resources.duration': { ca: `10 minuts · 30 dies (docent) o 1 any (alumnat)`, es: `10 minutos · 30 días (docente) o 1 año (alumnado)` },
    'cookies.blocs.purpose': { ca: `Mantenir la sessió de Blocs i completar el login.`, es: `Mantener la sesión de Blocs y completar el login.` },
    'cookies.blocs.duration': { ca: `10 minuts · 24 hores`, es: `10 minutos · 24 horas` },
    'cookies.educrea.purpose': { ca: `Mantenir la sessió d'EduCrea i completar el SSO.`, es: `Mantener la sesión de EduCrea y completar el SSO.` },
    'cookies.educrea.duration': { ca: `10 minuts · 7 dies`, es: `10 minutos · 7 días` },
    'cookies.eduhoot.purpose': { ca: `Mantenir la sessió d'EduHoot i completar el login.`, es: `Mantener la sesión de EduHoot y completar el login.` },
    'cookies.eduhoot.duration': { ca: `Fins a tancar el navegador · 10 minuts`, es: `Hasta cerrar el navegador · 10 minutos` },
    'cookies.blockly.purpose': { ca: `Recordar l'idioma dels jocs.`, es: `Recordar el idioma de los juegos.` },
    'cookies.blockly.duration': { ca: `1 any`, es: `1 año` },
    'cookies.edumusic.purpose': { ca: `Guardar la puntuació local del minijoc.`, es: `Guardar la puntuación local del minijuego.` },
    'cookies.edumusic.duration': { ca: `999 dies`, es: `999 días` },
    'cookies.type.necessary': { ca: `Necessària`, va: `Necessària`, es: `Necesaria` },
    'cookies.type.preference': { ca: `Preferència`, es: `Preferencia` },
    'cookies.tableNote': {
      ca: `Les cookies de sessió només es creen quan inicies sessió. Les de preferència només guarden l'idioma o el tema triat.`,
      va: `Les galetes de sessió només es creen quan inicies sessió. Les de preferència només guarden l'idioma o el tema triat.`,
      es: `Las cookies de sesión solo se crean cuando inicias sesión. Las de preferencia solo guardan el idioma o el tema elegido.`
    },
    'cookies.storageTitle': { ca: `Emmagatzematge local`, va: `Emmagatzematge local`, es: `Almacenamiento local` },
    'cookies.storageText': {
      ca: `A més de les cookies, les aplicacions guarden al teu navegador preferències d'idioma i tema i, en alguns casos, dades de treball locals (per exemple, esborranys, puntuacions o el progrés dels jocs). Aquestes dades no s'envien al servidor tret que l'aplicació desi el projecte al teu compte.`,
      va: `A més de les galetes, les aplicacions guarden al teu navegador preferències d'idioma i tema i, en alguns casos, dades de treball locals (per exemple, esborranys, puntuacions o el progrés dels jocs). Estes dades no s'envien al servidor tret que l'aplicació desi el projecte al teu compte.`,
      es: `Además de las cookies, las aplicaciones guardan en tu navegador preferencias de idioma y tema y, en algunos casos, datos de trabajo locales (por ejemplo, borradores, puntuaciones o el progreso de los juegos). Estos datos no se envían al servidor salvo que la aplicación guarde el proyecto en tu cuenta.`
    },
    'cookies.manageTitle': {
      ca: `Com esborrar-les o bloquejar-les`,
      es: `Cómo borrarlas o bloquearlas`
    },
    'cookies.manageText': {
      ca: `Pots eliminar o bloquejar les cookies i l'emmagatzematge des de la configuració de privacitat del navegador. Si bloques les cookies necessàries, no podràs iniciar sessió ni guardar canvis. Si esborres la preferència d'idioma, les aplicacions tornaran a usar l'idioma del navegador. La sessió central es tanca des del xip de compte.`,
      va: `Pots eliminar o bloquejar les galetes i l'emmagatzematge des de la configuració de privacitat del navegador. Si bloques les galetes necessàries, no podràs iniciar sessió ni guardar canvis. Si esborres la preferència d'idioma, les aplicacions tornaran a usar l'idioma del navegador. La sessió central es tanca des del xip de compte.`,
      es: `Puedes eliminar o bloquear las cookies y el almacenamiento desde la configuración de privacidad del navegador. Si bloqueas las cookies necesarias, no podrás iniciar sesión ni guardar cambios. Si borras la preferencia de idioma, las aplicaciones volverán a usar el idioma del navegador. La sesión central se cierra desde el chip de cuenta.`
    },
    'cookies.moreTitle': { ca: `Més informació`, es: `Más información` },
    'cookies.moreText': {
      ca: `El responsable del tractament, els drets i la resta d'informació estan a la <a class="text-blue-600 hover:underline" href="privacitat.html">política de privacitat</a>.`,
      va: `El responsable del tractament, els drets i la resta d'informació estan en la <a class="text-blue-600 hover:underline" href="privacitat.html">política de privacitat</a>.`,
      es: `El responsable del tratamiento, los derechos y el resto de información están en la <a class="text-blue-600 hover:underline" href="privacitat.html">política de privacidad</a>.`
    },
    'cookies.lastReview': {
      ca: `Última revisió: novembre de 2026 · <a class="hover:underline" href="index.html">Tornar a l'inici</a>`,
      es: `Última revisión: noviembre de 2026 · <a class="hover:underline" href="index.html">Volver al inicio</a>`
    },

    /* ---------- Instal·la Commons ---------- */
    'install.docTitle': { ca: `Instal·la EduTicTac Commons`, es: `Instala EduTicTac Commons` },
    'install.metaDescription': {
      ca: `Descarrega i instal·la EduTicTac Commons en un servidor LliureX, Debian o Ubuntu.`,
      es: `Descarga e instala EduTicTac Commons en un servidor LliureX, Debian o Ubuntu.`
    },
    'install.eyebrow': { ca: `Instal·lació autònoma`, es: `Instalación autónoma` },
    'install.h1': { ca: `EduTicTac Commons`, es: `EduTicTac Commons` },
    'install.subtitle': {
      ca: `Instal·la al teu propi servidor un conjunt d'eines educatives lliures, amb identitat comuna, recursos, activitats i taulers per a l'aula.`,
      va: `Instal·la en el teu propi servidor un conjunt de ferramentes educatives lliures, amb identitat comuna, recursos, activitats i taulers per a l'aula.`,
      es: `Instala en tu propio servidor un conjunto de herramientas educativas libres, con identidad común, recursos, actividades y paneles para el aula.`
    },
    'install.version': { ca: `Versió actual: 0.1.1-beta6.4 · LliureX · Debian/Ubuntu amd64`, va: `Versió actual: 0.1.1-beta6.4 · LliureX · Debian/Ubuntu amd64`, es: `Versión actual: 0.1.1-beta6.4 · LliureX · Debian/Ubuntu amd64` },
    'install.transferNote': {
      ca: `En instal·lacions noves, el trasllat xifrat d’aules comença activat. Administració pot desactivar-lo. Les dades pseudònimes continuen sent dades personals.`,
      va: `En instal·lacions noves, el trasllat xifrat d’aules comença activat. Admin pot apagar-lo. Les dades pseudònimes continuen sent dades personals.`,
      es: `En instalaciones nuevas, el traslado cifrado de aulas empieza activado. Administración puede desactivarlo. Los datos seudónimos siguen siendo datos personales.`
    },
    'install.what.eyebrow': { ca: `Què instal·la`, es: `Qué instala` },
    'install.what.title': { ca: `Un Commons per al teu centre`, es: `Un Commons para tu centro` },
    'install.what.text': {
      "ca": "Instal·la Commons al teu centre i activa les eines que necessites des d’Administració. Les dades es guarden al teu servidor, sense plataformes publicitàries. La beta6.4 inclou les millores d’estabilitat i accés LAN; la beta5 es va validar en LliureX.",
      "va": "Instal·la Commons al teu centre i activa les ferramentes que necessites des d’Administració. Les dades es guarden al teu servidor, sense plataformes publicitàries. La beta6.4 inclou les millores d’estabilitat i accés LAN; la beta5 es va validar en LliureX.",
      "es": "Instala Commons en tu centro y activa las herramientas que necesites desde Administración. Los datos se guardan en tu servidor, sin plataformas publicitarias. La beta6.4 incluye las mejoras de estabilidad y acceso LAN; la beta5 se validó en LliureX."
    },
    'install.what.commons.title': { ca: `Commons`, es: `Commons` },
    'install.what.commons.desc': {
      "ca": "Aules, codis i PIN, Rebost d’imatges, fitxers compartits i entregues privades de l’alumnat.",
      "va": "Aules, codis i PIN, Rebost d’imatges, fitxers compartits i entregues privades de l’alumnat.",
      "es": "Aulas, códigos y PIN, Rebost de imágenes, archivos compartidos y entregas privadas del alumnado."
    },
    'install.what.eduhoot.title': { ca: `EduHoot`, es: `EduHoot` },
    'install.what.eduhoot.desc': { ca: `Qüestionaris i partides participatives per a l'aula.`, es: `Cuestionarios y partidas participativas para el aula.` },
    'install.what.resources.title': { ca: `Recursos i Play`, es: `Recursos y Play` },
    'install.what.resources.desc': {
      ca: `Banc de recursos i creació d'activitats H5P senzilles.`,
      es: `Banco de recursos y creación de actividades H5P sencillas.`
    },
    'install.what.blocs.title': {"ca": "Blocs", "va": "Blocs", "es": "Blocs"},
    'install.what.blocs.desc': {"ca": "Programació amb blocs, personatges i escenaris del Rebost.", "va": "Programació amb blocs, personatges i escenaris del Rebost.", "es": "Programación con bloques, personajes y escenarios del Rebost."},
    'install.what.llibres.title': {"ca": "Llibres", "va": "Llibres", "es": "Llibres"},
    'install.what.llibres.desc': {"ca": "Contes il·lustrats i còmics, amb enviament al docent per a revisar-los.", "va": "Contes il·lustrats i còmics, amb enviament al docent per a revisar-los.", "es": "Cuentos ilustrados y cómics, con envío al docente para revisarlos."},
    'install.what.quiosc.title': {"ca": "Quiosc per a LliureX", "va": "Quiosc per a LliureX", "es": "Quiosc para LliureX"},
    'install.what.quiosc.desc': {"ca": "Activitats supervisades amb Epoptes en l’ordinador del professorat.", "va": "Activitats supervisades amb Epoptes en l’ordinador del professorat.", "es": "Actividades supervisadas con Epoptes en el ordenador del profesorado."},
    'install.install.eyebrow': { ca: `Instal·lació`, es: `Instalación` },
    'install.install.title': { ca: `Com posar-lo en marxa`, es: `Cómo ponerlo en marcha` },
    'install.install.step1': {
      "ca": "Utilitza un ordinador o servidor amd64 amb LliureX, Ubuntu o Debian i connexió a Internet.",
      "va": "Utilitza un ordinador o servidor amd64 amb LliureX, Ubuntu o Debian i connexió a Internet.",
      "es": "Utiliza un ordenador o servidor amd64 con LliureX, Ubuntu o Debian y conexión a Internet."
    },
    'install.install.step2': {
      ca: `Afig el repositori oficial i instal·la Commons amb APT:`,
      es: `Añade el repositorio oficial e instala Commons con APT:`
    },
    'install.install.commandLabel': { ca: `Ordre d'instal·lació`, es: `Comando de instalación` },
    'install.install.step3': {
      ca: `L'instal·lador genera els secrets, descarrega les imatges i activa el servei.`,
      es: `El instalador genera los secretos, descarga las imágenes y activa el servicio.`
    },
    'install.install.step4': {
      "ca": "Reinicia l’equip, obre Commons des del menú d’aplicacions i utilitza el codi d’activació d’un sol ús.",
      "va": "Reinicia l’equip, obri Commons des del menú d’aplicacions i utilitza el codi d’activació d’un sol ús.",
      "es": "Reinicia el equipo, abre Commons desde el menú de aplicaciones y utiliza el código de activación de un solo uso."
    },
    'install.install.step5': {
      "ca": "Entra com a administrador, canvia la contrasenya inicial i activa les eines que necessites.",
      "va": "Entra com a administrador, canvia la contrasenya inicial i activa les ferramentes que necessites.",
      "es": "Entra como administrador, cambia la contraseña inicial y activa las herramientas que necesites."
    },
    'install.download.eyebrow': { ca: `Repositori i actualitzacions`, va: `Repositori i actualitzacions`, es: `Repositorio y actualizaciones` },
    'install.download.title': { ca: `Repositori oficial`, va: `Repositori oficial`, es: `Repositorio oficial` },
    'install.download.text': {
      ca: `La versió publicada actualment és <strong>0.1.1-beta6.4</strong>. Afig el repositori signat d'EduTicTac per a instal·lar Commons i rebre les properes versions des d'APT.`,
      va: `La versió publicada actualment és <strong>0.1.1-beta6.4</strong>. Afig el repositori signat d'EduTicTac per a instal·lar Commons i rebre les pròximes versions des d'APT.`,
      es: `La versión publicada actualmente es <strong>0.1.1-beta6.4</strong>. Añade el repositorio firmado de EduTicTac para instalar Commons y recibir las próximas versiones desde APT.`
    },
    'install.sourceBtn': { ca: `Consulta el codi font`, es: `Consulta el código fuente` },
    'install.guide.title': { ca: `Guia d’instal·lació en PDF`, va: `Guia d’instal·lació en PDF`, es: `Guía de instalación en PDF` },
    'install.guide.button': { ca: `Guia d’instal·lació (PDF)`, va: `Guia d’instal·lació (PDF)`, es: `Guía de instalación (PDF)` },
    'install.guide.text': {
      ca: `Guia de la sèrie beta6.2, també vàlida per a beta6.4: requisits, instal·lació, activació, professorat, alumnat, còpies i problemes.`,
      va: `Guia de la sèrie beta6.2, també vàlida per a beta6.4: requisits, instal·lació, activació, professorat, alumnat, còpies i problemes.`,
      es: `Guía de la serie beta6.2, también válida para beta6.4: requisitos, instalación, activación, profesorado, alumnado, copias y problemas.`
    },
    'install.guide.va': { ca: `Valencià (PDF)`, va: `Valencià (PDF)`, es: `Valenciano (PDF)` },
    'install.guide.es': { ca: `Castellà (PDF)`, va: `Castellà (PDF)`, es: `Castellano (PDF)` },
    'install.apt.title': { ca: `Afegeix el repositori APT`, va: `Afig el repositori APT`, es: `Añade el repositorio APT` },
    'install.apt.text': {
      ca: `Així podràs instal·lar i actualitzar Commons amb les actualitzacions signades del projecte:`,
      es: `Así podrás instalar y actualizar Commons con las actualizaciones firmadas del proyecto:`
    },
    'install.apt.commandLabel': { ca: `Ordres del repositori APT`, es: `Comandos del repositorio APT` },
    'install.apt.updateText': {
      "ca": "Per a actualitzar una instal·lació anterior, instal·la el paquet nou amb <code class=\"bg-slate-100 rounded px-1.5 py-0.5\">sudo apt update &amp;&amp; sudo apt install --only-upgrade edutictac-commons</code>. Abans d’actualitzar les imatges, configura el xifratge de les còpies i guarda la clau privada fora del servidor. Després, actualitza les imatges des d’Administració. Es conserven els comptes, les aules i els treballs del servidor; l’actualitzador fa una còpia abans del canvi.",
      "va": "Per a actualitzar una instal·lació anterior, instal·la el paquet nou amb <code class=\"bg-slate-100 rounded px-1.5 py-0.5\">sudo apt update &amp;&amp; sudo apt install --only-upgrade edutictac-commons</code>. Abans d’actualitzar les imatges, configura el xifratge de les còpies i guarda la clau privada fora del servidor. Després, actualitza les imatges des d’Administració. Es conserven els comptes, les aules i els treballs del servidor; l’actualitzador fa una còpia abans del canvi.",
      "es": "Para actualizar una instalación anterior, instala el paquete nuevo con <code class=\"bg-slate-100 rounded px-1.5 py-0.5\">sudo apt update &amp;&amp; sudo apt install --only-upgrade edutictac-commons</code>. Antes de actualizar las imágenes, configura el cifrado de las copias y guarda la clave privada fuera del servidor. Después, actualiza las imágenes desde Administración. Se conservan las cuentas, las aulas y los trabajos del servidor; el actualizador hace una copia antes del cambio."
    },
    'install.how.eyebrow': { ca: `Funcionament`, es: `Funcionamiento` },
    'install.how.title': { ca: `Què passa després`, es: `Qué pasa después` },
    'install.how.step1.title': { ca: `1. Identitat comuna`, es: `1. Identidad común` },
    'install.how.step1.desc': {
      ca: `El professorat inicia sessió amb un compte comú en els serveis connectats.`,
      es: `El profesorado inicia sesión con una cuenta común en los servicios conectados.`
    },
    'install.how.step2.title': { ca: `2. Aula sense perfils`, es: `2. Aula sin perfiles` },
    'install.how.step2.desc': {
      ca: `L'alumnat entra amb un codi i un PIN, sense haver d'utilitzar correu ni nom real.`,
      es: `El alumnado entra con un código y un PIN, sin tener que usar correo ni nombre real.`
    },
    'install.how.step3.title': { ca: `3. Dades locals`, es: `3. Datos locales` },
    'install.how.step3.desc': {
      ca: `Les bases de dades, activitats i còpies es guarden en el servidor del centre.`,
      es: `Las bases de datos, actividades y copias se guardan en el servidor del centro.`
    },
    'install.req.title': { ca: `Abans d'instal·lar`, es: `Antes de instalar` },
    'install.req.1': {"ca": "Equip amd64 amb LliureX, Debian o Ubuntu. Provat en LliureX amb 5 GB de RAM assignats al professor; el consum depén de les eines activades.", "va": "Equip amd64 amb LliureX, Debian o Ubuntu. Provat en LliureX amb 5 GB de RAM assignats al professor; el consum depén de les ferramentes activades.", "es": "Equipo amd64 con LliureX, Debian o Ubuntu. Probado en LliureX con 5 GB de RAM asignados al profesor; el consumo depende de las herramientas activadas."},
    'install.req.2': {
      ca: `Docker Engine, Docker Compose v2 i accés de sortida a Internet.`,
      va: `Docker Engine, Docker Compose v2 i accés d'eixida a Internet.`,
      es: `Docker Engine, Docker Compose v2 y acceso de salida a Internet.`
    },
    'install.req.3': {"ca": "Nucli: ports 8082, 8091 (local), 9000 i 9443. Mòduls opcionals: 8084, 8086, 8090 i 8098.", "va": "Nucli: ports 8082, 8091 (local), 9000 i 9443. Mòduls opcionals: 8084, 8086, 8090 i 8098.", "es": "Núcleo: puertos 8082, 8091 (local), 9000 y 9443. Módulos opcionales: 8084, 8086, 8090 y 8098."},
    'install.req.4': {
      ca: `Per a utilitzar-lo fora de la xarxa local, configura HTTPS i un proxy invers.`,
      es: `Para usarlo fuera de la red local, configura HTTPS y un proxy inverso.`
    },
    'install.footer': {
      ca: `Codi i documentació: <a href="https://git.edutictac.es/Edutictac/edutictac-commons" class="text-blue-600 hover:underline">repositori d'EduTicTac Commons</a>.`,
      es: `Código y documentación: <a href="https://git.edutictac.es/Edutictac/edutictac-commons" class="text-blue-600 hover:underline">repositorio de EduTicTac Commons</a>.`
    },

    /* ---------- EduTicTac Link ---------- */
    'link.docTitle': {
      ca: `EduTicTac Link — Maquinari educatiu amb Scratch i Blocs`,
      es: `EduTicTac Link — Hardware educativo con Scratch y Blocs`
    },
    'link.metaDescription': {
      ca: `Connecta el micro:bit (i altre maquinari) amb Scratch i EduTicTac Blocs des de Linux, sense Scratch Link de Windows/macOS.`,
      es: `Conecta el micro:bit (y otro hardware) con Scratch y EduTicTac Blocs desde Linux, sin Scratch Link de Windows/macOS.`
    },
    'link.eyebrow': { ca: `Maquinari educatiu`, es: `Hardware educativo` },
    'link.h1': { ca: `EduTicTac Link`, es: `EduTicTac Link` },
    'link.subtitle': {
      ca: `Connecta el <strong>micro:bit</strong> amb <strong>EduTicTac Blocs</strong> i Scratch des de Linux, sense dependre de l'aplicació Scratch Link de Windows/macOS.`,
      es: `Conecta el <strong>micro:bit</strong> con <strong>EduTicTac Blocs</strong> y Scratch desde Linux, sin depender de la aplicación Scratch Link de Windows/macOS.`
    },
    'link.openBlocs': { ca: `Obre EduTicTac Blocs`, va: `Obri EduTicTac Blocs`, es: `Abre EduTicTac Blocs` },
    'link.backBtn': { ca: `Torna a edutictac.es`, es: `Volver a edutictac.es` },
    'link.what.eyebrow': { ca: `Què és`, es: `Qué es` },
    'link.what.title': { ca: `Scratch i maquinari, de manera lliure`, es: `Scratch y hardware, de forma libre` },
    'link.what.p1': {
      ca: `Scratch Link és l'aplicació que connecta Scratch amb plaques i robots per Bluetooth, però només s'ofereix per a Windows i macOS. EduTicTac Link és una alternativa lliure per a Linux (Debian, Ubuntu, LliureX i derivats) que connecta el micro:bit —i, de manera experimental, LEGO EV3— amb Scratch i EduTicTac Blocs.`,
      va: `Scratch Link és l'aplicació que connecta Scratch amb plaques i robots per Bluetooth, però només s'oferix per a Windows i macOS. EduTicTac Link és una alternativa lliure per a Linux (Debian, Ubuntu, LliureX i derivats) que connecta el micro:bit —i, de manera experimental, LEGO EV3— amb Scratch i EduTicTac Blocs.`,
      es: `Scratch Link es la aplicación que conecta Scratch con placas y robots por Bluetooth, pero solo se ofrece para Windows y macOS. EduTicTac Link es una alternativa libre para Linux (Debian, Ubuntu, LliureX y derivados) que conecta el micro:bit —y, de forma experimental, LEGO EV3— con Scratch y EduTicTac Blocs.`
    },
    'link.what.p2': {
      ca: `Hi ha <strong>dos camins</strong>. Tots dos funcionen; el primer no requereix instal·lar res.`,
      va: `Hi ha <strong>dos camins</strong>. Tots dos funcionen; el primer no requerix instal·lar res.`,
      es: `Hay <strong>dos caminos</strong>. Ambos funcionan; el primero no requiere instalar nada.`
    },
    'link.optionA.eyebrow': { ca: `Opció A · recomanada`, es: `Opción A · recomendada` },
    'link.optionA.title': { ca: `Sense instal·lar res (només navegador)`, es: `Sin instalar nada (solo navegador)` },
    'link.optionA.p1': {
      ca: `Amb <strong>EduTicTac Blocs</strong> i un navegador Chromium (Chrome o Edge), la connexió es fa directament pel navegador (Web Bluetooth). No cal instal·lar cap programa.`,
      es: `Con <strong>EduTicTac Blocs</strong> y un navegador Chromium (Chrome o Edge), la conexión se hace directamente por el navegador (Web Bluetooth). No hace falta instalar ningún programa.`
    },
    'link.optionA.step1': {
      ca: `Utilitza <strong>Chrome o Edge</strong>. (A Linux, activa Web Bluetooth a <code class="bg-slate-100 rounded px-1.5 py-0.5">chrome://flags</code>: «Web Bluetooth» i «Experimental Web Platform Features».)`,
      es: `Usa <strong>Chrome o Edge</strong>. (En Linux, activa Web Bluetooth en <code class="bg-slate-100 rounded px-1.5 py-0.5">chrome://flags</code>: «Web Bluetooth» y «Experimental Web Platform Features».)`
    },
    'link.optionA.step2': {
      ca: `Obre <a href="https://blocs.edutictac.es" class="text-blue-600 hover:underline">blocs.edutictac.es</a>, prem <strong>Afegeix una extensió</strong> i tria <strong>micro:bit (Bluetooth)</strong>.`,
      va: `Obri <a href="https://blocs.edutictac.es" class="text-blue-600 hover:underline">blocs.edutictac.es</a>, prem <strong>Afig una extensió</strong> i tria <strong>micro:bit (Bluetooth)</strong>.`,
      es: `Abre <a href="https://blocs.edutictac.es" class="text-blue-600 hover:underline">blocs.edutictac.es</a>, pulsa <strong>Añadir una extensión</strong> y elige <strong>micro:bit (Bluetooth)</strong>.`
    },
    'link.optionA.step3': {
      ca: `Arrossega el bloc <strong>connecta el micro:bit</strong>, fes-hi clic i tria la placa al diàleg.`,
      va: `Arrossega el bloc <strong>connecta el micro:bit</strong>, fes clic damunt i tria la placa en el diàleg.`,
      es: `Arrastra el bloque <strong>conecta el micro:bit</strong>, haz clic sobre él y elige la placa en el diálogo.`
    },
    'link.optionA.step4': {
      ca: `Ja pots fer servir els blocs (botons, inclinació, pantalla, gestos...).`,
      va: `Ja pots utilitzar els blocs (botons, inclinació, pantalla, gestos...).`,
      es: `Ya puedes usar los bloques (botones, inclinación, pantalla, gestos...).`
    },
    'link.optionA.note': {
      ca: `<strong>Important:</strong> el navegador ha d'estar en el <strong>mateix ordinador</strong> on està connectat el micro:bit, i la placa ha de tenir el <strong>firmware de Scratch</strong> (vegeu més avall). Amb Firefox aquest camí no està disponible.`,
      va: `<strong>Important:</strong> el navegador ha d'estar en el <strong>mateix ordinador</strong> on està connectat el micro:bit, i la placa ha de tindre el <strong>firmware de Scratch</strong> (vegeu més avall). En Firefox este camí no està disponible.`,
      es: `<strong>Importante:</strong> el navegador debe estar en el <strong>mismo ordenador</strong> donde está conectado el micro:bit, y la placa debe tener el <strong>firmware de Scratch</strong> (ver más abajo). En Firefox este camino no está disponible.`
    },
    'link.optionB.eyebrow': { ca: `Opció B · avançada`, es: `Opción B · avanzada` },
    'link.optionB.title': { ca: `Instal·lar el daemon (Firefox i Chromium)`, es: `Instalar el daemon (Firefox y Chromium)` },
    'link.optionB.p1': {
      ca: `El daemon <strong>edutictac-link</strong> funciona en segon pla i connecta el micro:bit amb Scratch o Blocs igual que ho faria Scratch Link. Funciona també amb <strong>Firefox</strong> i descobreix la placa automàticament. Disponible com a paquet <code class="bg-slate-100 rounded px-1.5 py-0.5">.deb</code> signat.`,
      va: `El daemon <strong>edutictac-link</strong> funciona en segon pla i connecta el micro:bit amb Scratch o Blocs igual que ho faria Scratch Link. Funciona també amb <strong>Firefox</strong> i descobrix la placa automàticament. Disponible com a paquet <code class="bg-slate-100 rounded px-1.5 py-0.5">.deb</code> signat.`,
      es: `El daemon <strong>edutictac-link</strong> funciona en segundo plano y conecta el micro:bit con Scratch o Blocs igual que lo haría Scratch Link. Funciona también con <strong>Firefox</strong> y descubre la placa automáticamente. Disponible como paquete <code class="bg-slate-100 rounded px-1.5 py-0.5">.deb</code> firmado.`
    },
    'link.optionB.check': { ca: `Comprova l'entorn i inicia'l:`, va: `Comprova l'entorn i arranca'l:`, es: `Comprueba el entorno y arráncalo:` },
    'link.usageLabel': { ca: `Ús`, es: `Uso` },
    'link.optionB.p2': {
      ca: `Després, en EduTicTac Blocs o Scratch, afegeix l'extensió <strong>micro:bit</strong> (la de Scratch) i connecta. El daemon pot quedar-se com a servei d'usuari: <code class="bg-slate-100 rounded px-1.5 py-0.5">systemctl --user enable --now edutictac-link</code>.`,
      va: `Després, en EduTicTac Blocs o Scratch, afig l'extensió <strong>micro:bit</strong> (la de Scratch) i connecta. El daemon pot quedar-se com a servei d'usuari: <code class="bg-slate-100 rounded px-1.5 py-0.5">systemctl --user enable --now edutictac-link</code>.`,
      es: `Después, en EduTicTac Blocs o Scratch, añade la extensión <strong>micro:bit</strong> (la de Scratch) y conecta. El daemon puede quedarse como servicio de usuario: <code class="bg-slate-100 rounded px-1.5 py-0.5">systemctl --user enable --now edutictac-link</code>.`
    },
    'link.firmware.title': { ca: `El micro:bit necessita el firmware de Scratch`, es: `El micro:bit necesita el firmware de Scratch` },
    'link.firmware.p1': {
      ca: `Perquè la placa parli amb Scratch o Blocs cal gravar-li el firmware de Scratch:`,
      va: `Perquè la placa parle amb Scratch o Blocs cal gravar-li el firmware de Scratch:`,
      es: `Para que la placa hable con Scratch o Blocs hay que grabarle el firmware de Scratch:`
    },
    'link.firmware.step1': {
      ca: `Descarrega <a href="https://blocs.edutictac.es/microbit/scratch-microbit-1.2.0.hex" class="text-blue-600 hover:underline">scratch-microbit-1.2.0.hex</a>.`,
      es: `Descarga <a href="https://blocs.edutictac.es/microbit/scratch-microbit-1.2.0.hex" class="text-blue-600 hover:underline">scratch-microbit-1.2.0.hex</a>.`
    },
    'link.firmware.step2': {
      ca: `Connecta el micro:bit per USB: apareixerà una unitat anomenada <strong>MICROBIT</strong>.`,
      es: `Conecta el micro:bit por USB: aparecerá una unidad llamada <strong>MICROBIT</strong>.`
    },
    'link.firmware.step3': {
      ca: `Copia el fitxer <code class="bg-white rounded px-1.5 py-0.5">.hex</code> a aquesta unitat. La placa es reiniciarà i mostrarà un nom de 5 caràcters (p. ex. <em>petov</em>).`,
      va: `Copia el fitxer <code class="bg-white rounded px-1.5 py-0.5">.hex</code> a eixa unitat. La placa es reiniciarà i mostrarà un nom de 5 caràcters (p. ex. <em>petov</em>).`,
      es: `Copia el archivo <code class="bg-white rounded px-1.5 py-0.5">.hex</code> a esa unidad. La placa se reiniciará y mostrará un nombre de 5 caracteres (p. ej. <em>petov</em>).`
    },
    'link.firmware.p2': {
      ca: `Si veus una <strong>cara trista</strong> a la matriu, és normal: el firmware la mostra quan està desconnectat. En connectar, canvia.`,
      es: `Si ves una <strong>cara triste</strong> en la matriz, es normal: el firmware la muestra cuando está desconectado. Al conectar, cambia.`
    },
    'link.more.title': { ca: `Més informació`, es: `Más información` },
    'link.more.sourceBtn': { ca: `Codi font i documentació`, es: `Código fuente y documentación` },
    'link.more.packagesBtn': { ca: `Paquets EduTicTac`, es: `Paquetes EduTicTac` },
    'link.footer': {
      ca: `Codi i documentació: <a href="https://git.edutictac.es/Edutictac/edutictac-link" class="text-blue-600 hover:underline">repositori d'EduTicTac Link</a> · <a href="privacitat.html" class="text-blue-600 hover:underline">Privacitat</a>`,
      es: `Código y documentación: <a href="https://git.edutictac.es/Edutictac/edutictac-link" class="text-blue-600 hover:underline">repositorio de EduTicTac Link</a> · <a href="privacitat.html" class="text-blue-600 hover:underline">Privacidad</a> · <a href="index.html" class="text-blue-600 hover:underline">edutictac.es</a>`
    },
    /* ---------- EduTicTac Correu Clàssic ---------- */
    'correu.docTitle': {
      ca: `EduTicTac Correu Clàssic — Extensió per a Outlook web`,
      es: `EduTicTac Correu Clàssic — Extensión para Outlook web`
    },
    'correu.metaDescription': {
      ca: `Extensió per a Chrome i Firefox que dona a Outlook web l'aspecte d'un client de correu d'escriptori clàssic.`,
      es: `Extensión para Chrome y Firefox que da a Outlook web el aspecto de un cliente de correo de escritorio clásico.`
    },
    'correu.eyebrow': { ca: `Extensió de navegador`, es: `Extensión de navegador` },
    'correu.h1': { ca: `EduTicTac Correu Clàssic`, es: `EduTicTac Correu Clàssic` },
    'correu.subtitle': {
      ca: `Dona a Outlook web l'aspecte d'un client de correu d'escriptori clàssic, amb menys soroll visual i les accions de sempre a la vista.`,
      es: `Da a Outlook web el aspecto de un cliente de correo de escritorio clásico, con menos ruido visual y las acciones de siempre a la vista.`
    },
    'correu.chromeBtn': { ca: `Instal·la per a Chrome`, va: `Instal·la-la en Chrome`, es: `Instalar en Chrome` },
    'correu.firefoxBtn': { ca: `Instal·la per a Firefox`, va: `Instal·la-la en Firefox`, es: `Instalar en Firefox` },
    'correu.backBtn': { ca: `Torna a edutictac.es`, es: `Volver a edutictac.es` },
    'correu.browsersNote': {
      ca: `La versió de Chrome també funciona a Edge, Brave i altres navegadors basats en Chromium.`,
      va: `La versió de Chrome també funciona en Edge, Brave i altres navegadors basats en Chromium.`,
      es: `La versión de Chrome también funciona en Edge, Brave y otros navegadores basados en Chromium.`
    },
    'correu.shots.eyebrow': { ca: `Com es veu`, es: `Cómo se ve` },
    'correu.shots.title': { ca: `Tema clar i tema fosc`, es: `Tema claro y tema oscuro` },
    'correu.shots.altLight': {
      ca: `Outlook web amb la pell clara de Correu Clàssic`,
      es: `Outlook web con la piel clara de Correu Clàssic`
    },
    'correu.shots.altDark': {
      ca: `Outlook web amb la pell fosca de Correu Clàssic`,
      es: `Outlook web con la piel oscura de Correu Clàssic`
    },
    'correu.what.eyebrow': { ca: `Què fa`, es: `Qué hace` },
    'correu.what.title': { ca: `Outlook, com un client de sempre`, es: `Outlook, como un cliente de siempre` },
    'correu.what.p1': {
      ca: `Pensada per al professorat i el personal de centres educatius que treballen amb Outlook al navegador i troben a faltar una interfície més sòbria.`,
      va: `Pensada per al professorat i el personal de centres educatius que treballen amb Outlook en el navegador i troben a faltar una interfície més sòbria.`,
      es: `Pensada para el profesorado y el personal de centros educativos que trabajan con Outlook en el navegador y echan de menos una interfaz más sobria.`
    },
    'correu.what.li1': {
      ca: `Barra d'eines unificada a dalt: <strong>Rep, Redacta, Llibreta d'adreces, Calendari</strong> i <strong>Filtre ràpid</strong>.`,
      es: `Barra de herramientas unificada arriba: <strong>Recibir, Redactar, Libreta de direcciones, Calendario</strong> y <strong>Filtro rápido</strong>.`
    },
    'correu.what.li2': {
      ca: `Barra d'accions del missatge: <strong>Respon, Respon a tots, Reenvia, Arxiva, Brossa</strong> i <strong>Suprimeix</strong>.`,
      es: `Barra de acciones del mensaje: <strong>Responder, Responder a todos, Reenviar, Archivar, No deseado</strong> y <strong>Eliminar</strong>.`
    },
    'correu.what.li3': {
      ca: `Colors sobris, files compactes i, si es vol, files alternes a la llista.`,
      es: `Colores sobrios, filas compactas y, si se quiere, filas alternas en la lista.`
    },
    'correu.what.li4': {
      ca: `Tema clar, fosc o automàtic (segueix el tema d'Outlook).`,
      es: `Tema claro, oscuro o automático (sigue el tema de Outlook).`
    },
    'correu.what.li5': {
      ca: `Opció per amagar la cinta d'Outlook.`,
      va: `Opció per a amagar la cinta d'Outlook.`,
      es: `Opción para ocultar la cinta de Outlook.`
    },
    'correu.privacy.title': { ca: `Privacitat`, es: `Privacidad` },
    'correu.privacy.p1': {
      ca: `L'extensió no llegeix, no envia ni guarda el contingut del correu. Només desa les seves preferències a l'emmagatzematge del navegador. No té servidor propi ni analítica.`,
      va: `L'extensió no llig, no envia ni guarda el contingut del correu. Només guarda les seues preferències en l'emmagatzematge del navegador. No té servidor propi ni analítica.`,
      es: `La extensión no lee, no envía ni guarda el contenido del correo. Solo guarda sus preferencias en el almacenamiento del navegador. No tiene servidor propio ni analítica.`
    },
    'correu.privacy.p2': {
      ca: `Projecte de la Comunitat EduTicTac, programari lliure. No està afiliada ni avalada per Microsoft; Outlook és una marca de Microsoft Corporation.`,
      es: `Proyecto de la Comunitat EduTicTac, software libre. No está afiliada ni avalada por Microsoft; Outlook es una marca de Microsoft Corporation.`
    },
    'correu.footer': {
      ca: `Codi i documentació: <a href="https://github.com/Edutictac/edutictac-correu-classic" class="text-blue-600 hover:underline">repositori d'EduTicTac Correu Clàssic</a> · <a href="https://github.com/Edutictac/edutictac-correu-classic/blob/main/PRIVACY.md" class="text-blue-600 hover:underline">Política de privacitat</a> · <a href="../../index.html" class="text-blue-600 hover:underline">edutictac.es</a>`,
      es: `Código y documentación: <a href="https://github.com/Edutictac/edutictac-correu-classic" class="text-blue-600 hover:underline">repositorio de EduTicTac Correu Clàssic</a> · <a href="https://github.com/Edutictac/edutictac-correu-classic/blob/main/PRIVACY.md" class="text-blue-600 hover:underline">Política de privacidad</a> · <a href="../../index.html" class="text-blue-600 hover:underline">edutictac.es</a>`
    },

    /* ---------- Simulador LEGO SPIKE ---------- */
    'spike.docTitle': {
      ca: `Simulador LEGO SPIKE — EduTicTac`,
      es: `Simulador LEGO SPIKE — EduTicTac`
    },
    'spike.metaDescription': {
      ca: `Simulador de LEGO SPIKE Prime al navegador per programar robots sense maquinari.`,
      va: `Simulador de LEGO SPIKE Prime en el navegador per a programar robots sense maquinari.`,
      es: `Simulador de LEGO SPIKE Prime en el navegador para programar robots sin hardware.`
    },
    'spike.eyebrow': { ca: `Pensament computacional i robòtica`, es: `Pensamiento computacional y robótica` },
    'spike.h1': { ca: `Simulador LEGO SPIKE`, es: `Simulador LEGO SPIKE` },
    'spike.subtitle': {
      ca: `Programa un robot LEGO SPIKE Prime directament al navegador i prova'l sense necessitat de tenir el kit.`,
      va: `Programa un robot LEGO SPIKE Prime directament en el navegador i prova'l sense necessitat de tindre el kit.`,
      es: `Programa un robot LEGO SPIKE Prime directamente en el navegador y pruébalo sin necesidad de tener el kit.`
    },
    'spike.openBtn': { ca: `Obre a pantalla completa`, va: `Obri a pantalla completa`, es: `Abrir a pantalla completa` },
    'spike.backBtn': { ca: `Torna a edutictac.es`, es: `Volver a edutictac.es` },
    'spike.iframeTitle': { ca: `Simulador LEGO SPIKE`, es: `Simulador LEGO SPIKE` },
    'spike.footer': {
      ca: `Simulador d'<a href="https://github.com/alexandrehardy/lego-spike-simulator" class="text-blue-600 hover:underline">Alexandre Hardy</a> (GPL-2.0), traduït per EduTicTac: <a href="https://git.edutictac.es/Edutictac/lego-spike-simulator" class="text-blue-600 hover:underline">codi font</a>. LEGO i SPIKE són marques del Grup LEGO, que no avala aquest projecte.`,
      va: `Simulador d'<a href="https://github.com/alexandrehardy/lego-spike-simulator" class="text-blue-600 hover:underline">Alexandre Hardy</a> (GPL-2.0), traduït per EduTicTac: <a href="https://git.edutictac.es/Edutictac/lego-spike-simulator" class="text-blue-600 hover:underline">codi font</a>. LEGO i SPIKE són marques del Grup LEGO, que no avala este projecte.`,
      es: `Simulador de <a href="https://github.com/alexandrehardy/lego-spike-simulator" class="text-blue-600 hover:underline">Alexandre Hardy</a> (GPL-2.0), traducido por EduTicTac: <a href="https://git.edutictac.es/Edutictac/lego-spike-simulator" class="text-blue-600 hover:underline">código fuente</a>. LEGO y SPIKE son marcas del Grupo LEGO, que no avala este proyecto.`
    }
  };

  function isSupported(lang) {
    return SUPPORTED.indexOf(lang) !== -1;
  }

  function detectLang() {
    var saved = null;
    // Ordre del contracte comú: ?lang= explícit, galeta compartida, localStorage, navegador.
    var requested = (window.location.search.match(/[?&]lang=([a-z]+)(?:&|$)/) || [])[1];
    if (isSupported(requested)) return requested;
    // Preferència comuna de l'ecosistema (també la llig Commons).
    var cookie = (document.cookie.split(';').map(function (part) { return part.trim(); })
      .filter(function (part) { return part.indexOf(COOKIE + '=') === 0; })[0] || '').slice(COOKIE.length + 1);
    if (isSupported(cookie)) return cookie;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      saved = null;
    }
    if (saved && isSupported(saved)) return saved;

    var nav = '';
    if (window.navigator) {
      nav = (window.navigator.language || window.navigator.userLanguage || '').toLowerCase();
    }
    if (nav.indexOf('valencia') !== -1) return 'va';
    if (nav.indexOf('es') === 0) return 'es';
    return document.documentElement.getAttribute('data-default-lang') || DEFAULT_LANG;
  }

  function t(lang, key) {
    var entry = TRANSLATIONS[key];
    if (!entry) return undefined;
    if (typeof entry[lang] === 'string') return entry[lang];
    if (lang === 'va' && typeof entry.ca === 'string') return entry.ca;
    return entry[DEFAULT_LANG];
  }

  function setAttributeFromKey(node, attribute, key, lang) {
    var value = t(lang, key);
    if (typeof value === 'string') node.setAttribute(attribute, value);
  }

  var ATTRIBUTE_BINDINGS = [
    ['data-i18n-aria-label', 'aria-label'],
    ['data-i18n-placeholder', 'placeholder'],
    ['data-i18n-title', 'title'],
      ['data-i18n-content', 'content']
  ];

  function apply(lang) {
    if (!isSupported(lang)) lang = DEFAULT_LANG;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var text = t(lang, nodes[i].getAttribute('data-i18n'));
      if (typeof text === 'string') nodes[i].textContent = text;
    }

    nodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < nodes.length; j++) {
      var html = t(lang, nodes[j].getAttribute('data-i18n-html'));
      if (typeof html === 'string') nodes[j].innerHTML = html;
    }

    for (var b = 0; b < ATTRIBUTE_BINDINGS.length; b++) {
      var binding = ATTRIBUTE_BINDINGS[b];
      var bound = document.querySelectorAll('[' + binding[0] + ']');
      for (var k = 0; k < bound.length; k++) {
        setAttributeFromKey(bound[k], binding[1], bound[k].getAttribute(binding[0]), lang);
      }
    }

    var buttons = document.querySelectorAll('[data-lang]');
    for (var m = 0; m < buttons.length; m++) {
      var pressed = buttons[m].getAttribute('data-lang') === lang;
      buttons[m].setAttribute('aria-pressed', String(pressed));
    }

    document.documentElement.lang = HTML_LANG[lang];
    document.documentElement.setAttribute('data-lang-code', lang);
    document.documentElement.classList.remove('i18n-pending');
  }

  function setLang(lang) {
    if (!isSupported(lang)) lang = DEFAULT_LANG;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* El canvi d'idioma funciona igualment sense persistir-lo. */
    }
    apply(lang);
    var secure = window.location.protocol === 'https:' ? '; Secure' : '';
    var domain = /(^|\.)edutictac\.es$/.test(window.location.hostname) ? '; Domain=edutictac.es' : '';
    document.cookie = COOKIE + '=' + lang + '; Path=/; Max-Age=31536000; SameSite=Lax' + domain + secure;
    document.dispatchEvent(new CustomEvent('edutictac:langchange', { detail: { lang: lang } }));
    // El xip de compte de Commons escolta en window.
    window.dispatchEvent(new CustomEvent('edutictac:langchange', { detail: { lang: lang } }));
  }

  function init() {
    document.querySelectorAll('[data-lang]').forEach(function (button) {
      button.addEventListener('click', function () {
        setLang(button.getAttribute('data-lang'));
      });
    });
    apply(detectLang());
  }

  // Si el xip de Commons (que porta el selector d'idioma) no arriba, es mostren els
  // botons locals. L'error de càrrega ja ho fa des de l'atribut onerror de l'script;
  // ací es cobrix un Commons lent o un navegador sense elements personalitzats.
  var ACCOUNT_TIMEOUT_MS = 5000;
  function accountFallback() {
    document.documentElement.classList.add('account-fallback');
  }
  if (document.querySelector('script[src*="/assets/account-widget.js"]')) {
    if (!window.customElements) {
      accountFallback();
    } else {
      var accountTimer = window.setTimeout(function () {
        if (!window.customElements.get('edutictac-account')) accountFallback();
      }, ACCOUNT_TIMEOUT_MS);
      window.customElements.whenDefined('edutictac-account').then(function () {
        // Si Commons arriba tard, el xip torna a substituir els botons locals, però
        // només quan ja s'ha pintat de veritat (no n'hi ha prou que l'element existisca).
        // Es comprova el nav.eta, que sempre es pinta; l'enllaç .eta-home s'amaga
        // expressament quan ja som a la portada i no servix com a senyal.
        window.clearTimeout(accountTimer);
        var tries = 0;
        (function ready() {
          if (document.querySelector('edutictac-account nav.eta')) {
            document.documentElement.classList.remove('account-fallback');
          } else if (++tries < 50) {
            window.setTimeout(ready, 100);
          } else {
            accountFallback();
          }
        })();
      });
    }
  }

  // Tema en l'alternativa local: Auto → Clar → Fosc amb el mateix contracte que el xip.
  document.addEventListener('click', function (event) {
    var button = event.target && event.target.closest ? event.target.closest('[data-theme-cycle]') : null;
    if (!button || !window.edutictacTheme) return;
    var order = ['auto', 'light', 'dark'];
    var next = order[(order.indexOf(window.edutictacTheme.read()) + 1) % order.length];
    window.edutictacTheme.remember(next);
    button.setAttribute('data-theme-preference', next);
  });

  window.EduTicTacI18n = {
    detectLang: detectLang,
    getLang: function () {
      var code = document.documentElement.getAttribute('data-lang-code');
      return isSupported(code) ? code : DEFAULT_LANG;
    },
    apply: apply,
    setLang: setLang,
    t: t
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

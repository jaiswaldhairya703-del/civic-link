/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode, TranslationStrings } from './types';

export const translations: Record<LanguageCode, TranslationStrings> = {
  en: {
    title: "CivicLink",
    subtitle: "Simple access to your city's public services",
    searchPlaceholder: "Search for a service...",
    categoriesTitle: "Available Services",
    chatAssistantTitle: "Civic Assistant",
    chatPlaceholder: "How can I help you today?",
    services: {
      id_card: {
        title: "Citizen ID Card",
        description: "Apply for or renew your digital citizen identity card."
      },
      transport: {
        title: "Public Transit",
        description: "Manage your transit passes and check routes."
      },
      health: {
        title: "Health Services",
        description: "Register for public health benefits and appointments."
      },
      education: {
        title: "Education",
        description: "Enroll in public schools and access student portals."
      },
      permits: {
        title: "Building Permits",
        description: "Apply for construction and renovation permits."
      },
      waste: {
        title: "Waste Management",
        description: "Schedule large item pickup or report missed collections."
      },
      parking: {
        title: "Parking Services",
        description: "Pay parking fines or apply for residential parking permits."
      },
      birth_cert: {
        title: "Birth Certificate",
        description: "Request and download official digital birth records."
      },
      tax_portal: {
        title: "Property Tax",
        description: "View and pay your city property taxes online."
      },
      voter_id: {
        title: "Voter Services",
        description: "Register to vote and find your local polling station."
      },
      business: {
        title: "Business License",
        description: "Apply for or renew your commercial trade licenses."
      },
      community: {
        title: "Community Events",
        description: "Discover local workshops, town halls, and city festivals."
      },
      emergency_alert: {
        title: "Safety Alerts",
        description: "Subscribe to real-time emergency and weather notifications."
      },
      senior: {
        title: "Senior Support",
        description: "Access specialized services and benefits for elderly citizens."
      },
      library: {
        title: "Digital Library",
        description: "Access city e-books, research archives, and audiobooks."
      },
      street_report: {
        title: "Report Issue",
        description: "Report potholes, broken streetlights, or city damage (311)."
      },
      animal: {
        title: "Pet Registration",
        description: "Register domestic animals and manage pet licenses."
      }
    },
    common: {
      back: "Back",
      next: "Next",
      submit: "Submit",
      continue: "Continue",
      cancel: "Cancel",
      officialPortal: "Official Government Portal"
    },
    slogans: [
      "Building a smarter city, together.",
      "Your gateway to effortless city living.",
      "Efficiency. Transparency. Community.",
      "Connecting citizens, empowering lives."
    ],
    vault: {
      title: "Document Vault",
      description: "Securely store and access your municipal documents.",
      empty: "No documents stored yet."
    },
    accessibility: {
      title: "Accessibility",
      textSize: "Text Size",
      contrast: "High Contrast",
      keyboardNav: "Keyboard Shortcuts",
      screenReader: "Screen Reader Mode"
    },
    emergency: {
      title: "Emergency Services",
      praise: "Instant contact for life-safety services.",
      call: "Call"
    }
  },
  es: {
    title: "CivicLink",
    subtitle: "Acceso sencillo a los servicios públicos de su ciudad",
    searchPlaceholder: "Buscar un servicio...",
    categoriesTitle: "Servicios Disponibles",
    chatAssistantTitle: "Asistente Cívico",
    chatPlaceholder: "¿Cómo puedo ayudarle hoy?",
    services: {
      id_card: {
        title: "Cédula de Identidad",
        description: "Solicite o renueve su tarjeta de identidad digital."
      },
      transport: {
        title: "Transporte Público",
        description: "Gestione sus pases de transporte y consulte rutas."
      },
      health: {
        title: "Servicios de Salud",
        description: "Regístrese para beneficios de salud pública y citas."
      },
      education: {
        title: "Educación",
        description: "Inscríbase en escuelas públicas y acceda a portales estudiantiles."
      },
      permits: {
        title: "Permisos de Construcción",
        description: "Solicite permisos de construcción y renovación."
      },
      waste: {
        title: "Gestión de Residuos",
        description: "Programe la recogida de objetos grandes o informe de recogidas omitidas."
      },
      parking: {
        title: "Servicios de Aparcamiento",
        description: "Pague multas de aparcamiento o solicite permisos de estacionamiento residencial."
      },
      birth_cert: {
        title: "Acta de Nacimiento",
        description: "Solicite y descargue registros oficiales digitales de nacimiento."
      },
      tax_portal: {
        title: "Impuesto Predial",
        description: "Consulte y pague los impuestos de su ciudad en línea."
      },
      voter_id: {
        title: "Servicios Electorales",
        description: "Regístrese para votar y encuentre su centro de votación."
      },
      business: {
        title: "Licencia de Negocios",
        description: "Solicite o renueve sus licencias comerciales de comercio."
      },
      community: {
        title: "Eventos Comunitarios",
        description: "Descubra talleres, reuniones y festivales locales."
      },
      emergency_alert: {
        title: "Alertas de Seguridad",
        description: "Suscríbase a notificaciones de emergencia y clima en tiempo real."
      },
      senior: {
        title: "Apoyo a Personas Mayores",
        description: "Acceda a servicios y beneficios especializados para adultos mayores."
      },
      library: {
        title: "Biblioteca Digital",
        description: "Acceda a libros electrónicos, archivos y audiolibros de la ciudad."
      },
      street_report: {
        title: "Reportar Problema",
        description: "Reporte baches, farolas rotas o daños en la ciudad (311)."
      },
      animal: {
        title: "Registro de Mascotas",
        description: "Registre animales domésticos y gestione licencias."
      }
    },
    common: {
      back: "Atrás",
      next: "Siguiente",
      submit: "Enviar",
      continue: "Continuar",
      cancel: "Cancelar",
      officialPortal: "Portal Oficial del Gobierno"
    },
    slogans: [
      "Construyendo una ciudad más inteligente, juntos.",
      "Su gateway hacia una vida urbana sin esfuerzo.",
      "Eficiencia. Transparencia. Comunidad.",
      "Conectando ciudadanos, empoderando vidas."
    ],
    vault: {
      title: "Bóveda de Documentos",
      description: "Almacene y acceda de forma segura a sus documentos municipales.",
      empty: "Aún no hay documentos guardados."
    },
    accessibility: {
      title: "Accesibilidad",
      textSize: "Tamaño del texto",
      contrast: "Alto contraste",
      keyboardNav: "Atajos de teclado",
      screenReader: "Modo lector de pantalla"
    },
    emergency: {
      title: "Servicios de Emergencia",
      praise: "Contacto instantáneo para servicios de seguridad vital.",
      call: "Llamar"
    }
  },
  fr: {
    title: "CivicLink",
    subtitle: "Accès simple aux services publics de votre ville",
    searchPlaceholder: "Rechercher un service...",
    categoriesTitle: "Services Disponibles",
    chatAssistantTitle: "Assistant Civique",
    chatPlaceholder: "Comment puis-je vous aider aujourd'hui ?",
    services: {
      id_card: {
        title: "Carte d'Identité",
        description: "Demandez ou renouvelez votre carte d'identité numérique."
      },
      transport: {
        title: "Transport Public",
        description: "Gérez vos titres de transport et consultez les itinéraires."
      },
      health: {
        title: "Services de Santé",
        description: "Inscrivez-vous aux prestations de santé publique et aux rendez-vous."
      },
      education: {
        title: "Éducation",
        description: "Inscrivez-vous aux écoles publiques et accédez aux portails étudiants."
      },
      permits: {
        title: "Permis de Construire",
        description: "Demandez des permis de construction et de rénovation."
      },
      waste: {
        title: "Gestion des Déchets",
        description: "Planifiez le ramassage des articles volumineux ou signalez les collectes manquées."
      },
      parking: {
        title: "Services de Stationnement",
        description: "Payez vos amendes de stationnement ou demandez un permis de stationnement résidentiel."
      }
    },
    common: {
      back: "Retour",
      next: "Suivant",
      submit: "Envoyer",
      continue: "Continuer",
      cancel: "Annuler",
      officialPortal: "Portail Officiel du Gouvernement"
    },
    slogans: [
      "Bâtir ensemble une ville plus intelligente.",
      "Votre porte d'entrée vers une vie urbaine sans effort.",
      "Efficacité. Transparence. Communauté.",
      "Connecter les citoyens, autonomiser les vies."
    ],
    vault: {
      title: "Coffre-fort Numérique",
      description: "Stockez et accédez en toute sécurité à vos documents municipaux.",
      empty: "Aucun document stocké pour le moment."
    },
    accessibility: {
      title: "Accessibilité",
      textSize: "Taille du texte",
      contrast: "Contraste élevé",
      keyboardNav: "Raccourcis clavier",
      screenReader: "Mode lecteur d'écran"
    },
    emergency: {
      title: "Services d'Urgence",
      praise: "Contact instantané pour les services de sécurité.",
      call: "Appeler"
    }
  },
  hi: {
    title: "CivicLink",
    subtitle: "अपने शहर की सार्वजनिक सेवाओं तक आसान पहुँच",
    searchPlaceholder: "सेवा खोजें...",
    categoriesTitle: "उपलब्ध सेवाएँ",
    chatAssistantTitle: "नागरिक सहायक",
    chatPlaceholder: "मैं आज आपकी क्या मदद कर सकता हूँ?",
    services: {
      id_card: {
        title: "नागरिक पहचान पत्र",
        description: "अपने डिजिटल नागरिक पहचान पत्र के लिए आवेदन करें या उसका नवीनीकरण करें।"
      },
      transport: {
        title: "सार्वजनिक परिवहन",
        description: "अपने ट्रांजिट पास प्रबंधित करें और मार्ग देखें।"
      },
      health: {
        title: "स्वास्थ्य सेवाएँ",
        description: "सार्वजनिक स्वास्थ्य लाभों और नियुक्तियों के लिए पंजीकरण करें।"
      },
      education: {
        title: "शिक्षा",
        description: "सरकारी स्कूलों में नामांकन करें और छात्र पोर्टल्स तक पहुँचें।"
      },
      permits: {
        title: "भवन निर्माण अनुमति",
        description: "निर्माण और नवीनीकरण अनुमति के लिए आवेदन करें।"
      },
      waste: {
        title: "अपशिष्ट प्रबंधन",
        description: "बड़ी वस्तुओं को उठाने का समय निर्धारित करें या छूटी हुई वसूली की रिपोर्ट करें।"
      },
      parking: {
        title: "पार्किंग सेवाएँ",
        description: "पार्किंग जुर्माना भरें या आवासीय पार्किंग परमिट के लिए आवेदन करें।"
      },
      birth_cert: {
        title: "Birth Certificate",
        description: "Request and download official digital birth records."
      },
      tax_portal: {
        title: "Property Tax",
        description: "View and pay your city property taxes online."
      },
      voter_id: {
        title: "Voter Services",
        description: "Register to vote and find your local polling station."
      },
      business: {
        title: "Business License",
        description: "Apply for or renew your commercial trade licenses."
      },
      community: {
        title: "Community Events",
        description: "Discover local workshops, town halls, and city festivals."
      },
      emergency_alert: {
        title: "Safety Alerts",
        description: "Subscribe to real-time emergency and weather notifications."
      },
      senior: {
        title: "Senior Support",
        description: "Access specialized services and benefits for elderly citizens."
      },
      library: {
        title: "Digital Library",
        description: "Access city e-books, research archives, and audiobooks."
      },
      street_report: {
        title: "Report Issue",
        description: "Report potholes, broken streetlights, or city damage (311)."
      },
      animal: {
        title: "Pet Registration",
        description: "Register domestic animals and manage pet licenses."
      }
    },
    common: {
      back: "पीछे",
      next: "अगला",
      submit: "जमा करें",
      continue: "जारी रखें",
      cancel: "रद्द करें",
      officialPortal: "आधिकारिक सरकारी पोर्टल"
    },
    slogans: [
      "एक साथ मिलकर एक स्मार्ट शहर का निर्माण करें।",
      "प्रयासहीन शहर जीवन के लिए आपका प्रवेश द्वार।",
      "दक्षता। पारदर्शिता। समुदाय।",
      "नागरिकों को जोड़ना, जीवन को सशक्त बनाना।"
    ],
    vault: {
      title: "दस्तावेज़ वॉल्ट",
      description: "सुरक्षित रूप से अपने नगर निगम के दस्तावेज़ों को संग्रहीत करें और उन तक पहुँचें।",
      empty: "अभी तक कोई दस्तावेज़ संग्रहित नहीं है।"
    },
    accessibility: {
      title: "अभिगम्यता",
      textSize: "टेक्स्ट का आकार",
      contrast: "उच्च कंट्रास्ट",
      keyboardNav: "कीबोर्ड शॉर्टकट",
      screenReader: "स्क्रीन रीडर मोड"
    },
    emergency: {
      title: "आपातकालीन सेवाएँ",
      praise: "जीवन-सुरक्षा सेवाओं के लिए त्वरित संपर्क।",
      call: "कॉल करें"
    }
  }
};

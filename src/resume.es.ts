import { candidateData } from "./resume.data";
import type { CandidateData } from "./types";

// Keep the same ordering as the English data so both versions use the same
// profile priorities, career stages and skill unlocks.
export const spanishData: CandidateData = {
  ...candidateData,
  contact: {
    ...candidateData.contact,
    work_authorization: "Pasaporte de la UE",
    work_preferences: "España (CET/CEST) · Remoto · Disponibilidad para coincidir con el horario de EE. UU. y viajar"
  },
  impact_metrics: [
    "Reduje un 35% el tiempo para identificar la causa de los incidentes con mejores diagnósticos de infraestructura y Kubernetes.",
    "Reduje un 25% el tiempo medio de detección (MTTD) al ajustar las alertas y los paneles a los objetivos de servicio.",
    "Reduje un 20% los costes y mejoré la disponibilidad con ajustes de escalado automático, enrutamiento y monitorización.",
    "Reduje un 20% el trabajo manual al estandarizar y automatizar las tareas diarias de operación.",
    "Reduje un 30% el tiempo de inactividad al investigar los incidentes y corregir de raíz los fallos de Linux y red."
  ],
  core_competencies: [
    "Ingeniería de plataformas",
    "Ingeniería de fiabilidad de sitios (SRE)",
    "Kubernetes y Amazon EKS (AWS EKS)",
    "Infraestructura en la nube (AWS, Azure)",
    "Infraestructura como código (Terraform, Ansible)",
    "CI/CD y despliegues seguros (GitLab CI, Argo CD, GitHub Actions)",
    "Observabilidad (Prometheus, Grafana, Datadog, ELK, CloudWatch)",
    "Gestión de incidentes, análisis de causas, revisiones y guardias",
    "Objetivos de servicio y ajuste de alertas",
    "Resiliencia y recuperación ante desastres (conmutación, copias y restauración)",
    "Linux y redes (TCP/IP, DNS, TLS)",
    "Seguridad y refuerzo de sistemas",
    "Optimización de costes",
    "Operación de MySQL",
    "Desarrollo e integración de API",
    "Python y Bash",
    "PHP y Laravel",
    "Contenedores (Docker, Helm)",
    "IA generativa (GenAI, Claude, API de OpenAI)",
    "Liderazgo técnico",
    "Inferencia de LLM en Kubernetes con GPU",
    "MLOps y monitorización de modelos"
  ],
  experience: [
    {
      company: candidateData.experience[0].company,
      role: candidateData.experience[0].role,
      dates: "nov 2022 – actualidad",
      highlights: {
        title: "IA generativa y MLOps",
        bullets: [
          "Integré Claude y la API de OpenAI en aplicaciones para incorporar funciones de IA generativa.",
          "Desplegué modelos de lenguaje (LLM) en Kubernetes para inferencia con GPU.",
          "Monitoricé el rendimiento de los modelos tras el despliegue como parte del proceso de MLOps."
        ]
      },
      bullets: [
        "Gestiono redes, almacenamiento y balanceo de carga en Kubernetes en varias zonas de disponibilidad.",
        "Reduje un 35% el tiempo para hallar la causa de los incidentes con diagnósticos de Linux y Kubernetes.",
        "Estandaricé redes y permisos IAM con infraestructura como código y validaciones automáticas.",
        "Automaticé tareas vía API con Python y PHP/Laravel e incorporé la detección de desvíos de infraestructura antes del despliegue.",
        "Dirijo la respuesta a incidentes y las revisiones posteriores para definir medidas preventivas y procedimientos operativos."
      ]
    },
    {
      company: candidateData.experience[1].company,
      role: "Líder técnico de SRE y DevOps",
      dates: "nov 2021 – nov 2022",
      bullets: [
        "Migré cargas de producción a Amazon EKS en varias zonas de disponibilidad (multi-AZ).",
        "Actualicé Kubernetes de 1.20 a 1.22 en dos clústeres de producción con unos 20 servicios cada uno.",
        "Reduje un 25% el tiempo medio de detección de incidentes al ajustar las alertas y los paneles a los SLO.",
        "Introduje despliegues progresivos y planes de reversión en varios equipos y estandaricé la infraestructura de AWS y Azure.",
        "Validé las copias de seguridad y las guías de recuperación con pruebas de conmutación y restauración de Kubernetes y MySQL entre regiones."
      ]
    },
    {
      company: candidateData.experience[2].company,
      role: candidateData.experience[2].role,
      dates: "nov 2019 – nov 2021",
      bullets: [
        "Dirigí un equipo de 10 arquitectos e ingenieros a cargo de la infraestructura y la fiabilidad de los servicios.",
        "Reduje los costes un 20% y mejoré la disponibilidad al ajustar el escalado automático y el enrutamiento.",
        "Lideré la adopción de Kubernetes con plantillas de despliegue, reglas de Ingress y controles de seguridad.",
        "Coordiné actualizaciones de MySQL y validé los procedimientos de copia de seguridad y restauración.",
        "Participé en guardias y en la respuesta a incidentes. Investigué sus causas y mejoré las guías de operación para evitar que se repitieran."
      ]
    },
    {
      company: candidateData.experience[3].company,
      role: "Ingeniero de fiabilidad de sitios",
      dates: "ago 2014 – nov 2019",
      bullets: [
        "Gestioné los servicios DNS y DHCP de una red de telecomunicaciones en producción.",
        "Reduje un 20% el trabajo manual al automatizar tareas operativas con API, Python y PHP/Laravel.",
        "Reduje un 30% el tiempo de inactividad al resolver fallos recurrentes de Linux y redes.",
        "Mantuve los sistemas de aprovisionamiento, el servidor de configuración automática (ACS) y los servicios internos de soporte a operaciones.",
        "Documenté procedimientos para agilizar la respuesta a incidentes y compartir conocimientos."
      ]
    }
  ],
  education: "Técnico Superior, 2013",
  teaching: "Entre 1 y 2 años de experiencia impartiendo formación técnica.",
  languages: ["Español (nativo)", "Inglés (C1)"]
};

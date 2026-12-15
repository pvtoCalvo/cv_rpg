import { candidateData } from "./resume.data";
import type { CandidateData } from "./types";

// Keep the same ordering as the English data so both versions use the same
// profile priorities, career stages and skill unlocks.
export const spanishData: CandidateData = {
  ...candidateData,
  contact: {
    ...candidateData.contact,
    work_authorization: "Pasaporte de la UE",
    work_preferences: "Remoto, híbrido o presencial"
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
    "Operación de Kubernetes",
    "Infraestructura en la nube (AWS 60%, Azure 40%)",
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
    "Automatización con Python",
    "PHP y Laravel"
  ],
  experience: [
    {
      company: candidateData.experience[0].company,
      role: "Ingeniero de producción y sistemas",
      dates: "nov 2022 – actualidad",
      bullets: [
        "Diseño y opero plataformas de Kubernetes en producción. Gestiono la conectividad entre zonas, Ingress, balanceadores, WAF, segmentación de red, almacenamiento CSI y despliegues.",
        "Reduje un 35% el tiempo para identificar la causa de los incidentes con diagnósticos del núcleo, los discos, las interfaces de red y los nodos de Kubernetes.",
        "Estandaricé los cambios de red y permisos IAM con infraestructura como código. Incorporé detección de desvíos, controles de políticas, guías operativas y automatizaciones vía API con Python y PHP/Laravel.",
        "Mejoré la fiabilidad de los despliegues al integrar controles sobre los cambios de infraestructura y plataforma.",
        "Dirijo la respuesta a incidentes y las revisiones posteriores. Convierto los hallazgos en medidas preventivas y estándares de plataforma."
      ]
    },
    {
      company: candidateData.experience[1].company,
      role: "Líder técnico de SRE y DevOps",
      dates: "nov 2021 – nov 2022",
      bullets: [
        "Definí prácticas comunes de infraestructura como código, CI/CD, observabilidad, desarrollo de API, automatización con Python y servicios PHP/Laravel para varios equipos.",
        "Reduje el riesgo de las entregas con despliegues progresivos y planes de reversión.",
        "Estandaricé la infraestructura base en AWS y Azure y reforcé la seguridad de las imágenes para repetir el aprovisionamiento de forma fiable.",
        "Reduje un 25% el tiempo medio de detección al ajustar las alertas y los paneles a los objetivos de servicio y las necesidades del equipo de guardia.",
        "Validé las copias de seguridad y las guías de recuperación con pruebas de conmutación y restauración de Kubernetes y MySQL entre regiones."
      ]
    },
    {
      company: candidateData.experience[2].company,
      role: "Ingeniero de fiabilidad de sitios",
      dates: "nov 2019 – nov 2021",
      bullets: [
        "Implanté la observabilidad y las alertas en aplicaciones, balanceadores y bases de datos. Reduje un 20% los costes y mejoré la disponibilidad al ajustar el escalado y el enrutamiento.",
        "Lideré la adopción de Kubernetes con plantillas de despliegue, patrones de Ingress, guías operativas y controles de seguridad.",
        "Coordiné actualizaciones de MySQL y validé los procedimientos de copia de seguridad y restauración.",
        "Participé en guardias y en la respuesta a incidentes. Investigué sus causas y mejoré las guías de operación para evitar que se repitieran.",
        "Reduje las tareas repetitivas con integraciones de API, automatización en Python y herramientas comunes en PHP/Laravel."
      ]
    },
    {
      company: candidateData.experience[3].company,
      role: "Ingeniero de fiabilidad de sitios",
      dates: "ago 2014 – nov 2019",
      bullets: [
        "Gestioné los servicios DNS y DHCP de una red de telecomunicaciones en producción para asegurar su estabilidad y disponibilidad.",
        "Reduje un 20% el esfuerzo manual al estandarizar y automatizar tareas operativas y flujos OSS con API, Python y PHP/Laravel.",
        "Mantuve los sistemas de aprovisionamiento, el servidor de configuración automática (ACS) y los servicios internos de soporte a operaciones.",
        "Reduje un 30% el tiempo de inactividad al investigar y resolver de raíz los incidentes de Linux y redes (TCP/IP, DNS y TLS).",
        "Documenté procedimientos y preparé guías para agilizar la respuesta a incidentes y compartir conocimientos."
      ]
    }
  ],
  languages: ["Español", "Inglés"]
};

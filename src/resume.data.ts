import type { CandidateData, ProfileConfig, ProfileKey } from "./types";

const headline = "Senior DevOps / Platform Engineer";

export const candidateData: CandidateData = {
  name: "Cristo Fernando Abadia Lopez",
  headline_base: headline,
  contact: {
    email: "cv@kram.pro",
    linkedin: "linkedin.com/in/cristo-abadia",
    work_authorization: "EU passport holder",
    work_preferences: "Spain (CET/CEST) · Remote · Available to overlap with US business hours and to travel"
  },
  summary_facts: [
    "10+ years owning production reliability, delivery standards, and operational excellence",
    "Generative AI integrations with Claude and OpenAI, GPU inference on Kubernetes and MLOps",
    "Platform foundations and guardrails (Infrastructure as Code, CI/CD, release safety)",
    "Observability, incident management, postmortem-led hardening",
    "Hands-on leader setting technical direction and removing blockers"
  ],
  impact_metrics: [
    "Reduced time-to-root-cause by 35% via actionable diagnostics and operational visibility for infrastructure and Kubernetes health",
    "Improved mean time to detect (MTTD) by 25% via alert hygiene and SLO-aligned dashboards",
    "Reduced cost by 20% while improving uptime via tuned autoscaling/routing policies and monitoring improvements across tiers",
    "Reduced manual operational effort by 20% via standardizing and automating day-2 operations workflows",
    "Reduced downtime by 30% via disciplined incident response, RCA, and permanent fixes across Linux/network layers"
  ],
  core_competencies: [
    "Platform Engineering",
    "Site Reliability Engineering (SRE)",
    "Kubernetes & Amazon EKS (AWS EKS)",
    "Cloud Infrastructure (AWS, Azure)",
    "Infrastructure as Code (Terraform, Ansible)",
    "CI/CD and Release Safety (GitLab CI, Argo CD, GitHub Actions)",
    "Observability (Prometheus, Grafana, Datadog, ELK, CloudWatch)",
    "Incident Management, RCA/Postmortems, On-call Operations",
    "SLOs and Alert Hygiene",
    "Resilience/DR (failover, backup/restore validation)",
    "Linux & Networking (TCP/IP, DNS, TLS)",
    "Security Baselines/Hardening",
    "Cost Optimization",
    "MySQL Operations",
    "API Development and Integration",
    "Python & Bash",
    "PHP & Laravel",
    "Containers (Docker, Helm)",
    "Generative AI (GenAI, Claude, OpenAI API)",
    "Technical leadership",
    "LLM inference on Kubernetes with GPUs",
    "MLOps and model monitoring"
  ],
  experience: [
    {
      company: "KRAM.PRO / Freelance",
      role: headline,
      dates: "Nov 2022 - Present",
      highlights: {
        title: "Generative AI and MLOps",
        bullets: [
          "Integrated Claude and the OpenAI API into applications to add generative AI features.",
          "Deployed large language models (LLMs) on Kubernetes with GPUs for inference.",
          "Monitored model performance after deployment as part of the MLOps workflow."
        ]
      },
      bullets: [
        "Design and operate multi-zone Kubernetes platforms, including networking, storage and load balancing.",
        "Cut time to root cause by 35% with diagnostics for Linux hosts and Kubernetes nodes.",
        "Standardized cloud networking and IAM with infrastructure as code and automated policy checks.",
        "Automated API workflows in Python and PHP/Laravel and added checks for infrastructure drift before releases.",
        "Lead incident response and postmortems, turning findings into preventive fixes and operational procedures."
      ]
    },
    {
      company: "Comunistone SL",
      role: "Senior SRE & DevOps (Tech Lead)",
      dates: "Nov 2021 - Nov 2022",
      bullets: [
        "Migrated production workloads to Amazon EKS across multiple availability zones (multi-AZ).",
        "Upgraded Kubernetes from 1.20 to 1.22 on two production clusters running about 20 services each.",
        "Reduced mean time to detect incidents by 25% with targeted alerts and SLO-based dashboards.",
        "Introduced progressive deployments and rollback plans across teams and standardized AWS and Azure infrastructure.",
        "Tested cross-region failover and recovery for Kubernetes and MySQL, validating backups and recovery procedures."
      ]
    },
    {
      company: "BB Phone Levante SL",
      role: "Head of Engineering",
      dates: "Nov 2019 - Nov 2021",
      bullets: [
        "Led a team of 10 architects and engineers responsible for infrastructure and service reliability.",
        "Reduced costs by 20% and improved uptime by tuning autoscaling and traffic routing.",
        "Led Kubernetes adoption with shared deployment templates, ingress rules and security controls.",
        "Coordinated MySQL upgrades and tested backup and recovery procedures.",
        "Handled on-call incidents and updated runbooks to prevent recurring failures."
      ]
    },
    {
      company: "Telfy Telecom SL",
      role: "Site Reliability Engineer",
      dates: "Aug 2014 - Nov 2019",
      bullets: [
        "Managed production DNS and DHCP services for a telecommunications network.",
        "Reduced manual work by 20% by automating operations with APIs, Python and PHP/Laravel.",
        "Cut downtime by 30% by identifying and fixing recurring Linux and network issues.",
        "Maintained provisioning systems, including an Auto Configuration Server (ACS), and internal support services.",
        "Documented incident response procedures to help other engineers troubleshoot network issues."
      ]
    }
  ],
  certifications: [
    "AWS Certified Solutions Architect – Professional",
    "Claude Certified Architect – Professional",
    "Kubestronaut", "CKA", "CKAD", "CKS", "KCNA", "KCSA"
  ],
  education: "Higher Vocational Diploma (Técnico Superior), 2013",
  teaching: "1–2 years of experience teaching technical courses.",
  languages: ["Spanish (native)", "English (C1)"]
};

export const profileLabels: Record<ProfileKey, string> = {
  platform_sre: "Platform/SRE",
  devops: "DevOps",
  hybrid: "Hybrid"
};

export const profileConfigs: Record<ProfileKey, ProfileConfig> = {
  platform_sre: {
    summary: {
      es: [
        "10+ años liderando fiabilidad en producción, estándares de entrega y excelencia operativa.",
        "En KRAM.PRO despliego LLM con GPU en Kubernetes y monitorizo su rendimiento como parte del proceso de MLOps.",
        "Disponibilidad para guardias on-call y operación continua en producción.",
        "Impulsa SLOs, higiene de alertas y gestión de incidentes con postmortems orientados a hardening.",
        "Liderazgo hands-on de alcance técnico transversal, definiendo dirección y removiendo bloqueos de ejecución."
      ],
      en: [
        "10+ years improving production reliability, delivery standards, and operational excellence.",
        "At KRAM.PRO, I deploy LLMs on GPU-backed Kubernetes clusters and monitor model performance as part of MLOps.",
        "Available for on-call rotations and continuous production support.",
        "Drives SLOs, alert hygiene, incident management, and postmortem-driven hardening.",
        "Hands-on technical leader with cross-functional ownership who sets direction and removes delivery blockers."
      ]
    },
    focusTitle: {
      es: "Fiabilidad y Observabilidad",
      en: "Reliability and Observability"
    },
    focusBullets: {
      es: [
        "SLOs y alerta accionable alineada a salud operacional.",
        "Gestión de incidentes, RCA y postmortems con acciones permanentes.",
        "Resiliencia/DR con ejercicios de failover y validación de backup/restore.",
        "Operación de Kubernetes en producción con prácticas estandarizadas."
      ],
      en: [
        "SLO-driven operations and actionable alerting tied to service health.",
        "Incident response, RCA, and postmortems converted into durable fixes.",
        "Resilience/DR practice through failover drills and backup/restore validation.",
        "Production Kubernetes operations with repeatable standards."
      ]
    },
    sectionOrder: {
      es: [
        { id: "summary", title: "Resumen" },
        { id: "impact", title: "Impacto" },
        { id: "focus", title: "Fiabilidad y Observabilidad" },
        { id: "experience", title: "Experiencia" },
        { id: "skills", title: "Competencias clave" },
        { id: "education", title: "Estudios y docencia" },
        { id: "certs", title: "Certificaciones e idiomas" },
        { id: "contact", title: "Contacto" }
      ],
      en: [
        { id: "summary", title: "Summary" },
        { id: "impact", title: "Impact" },
        { id: "focus", title: "Reliability and Observability" },
        { id: "experience", title: "Experience" },
        { id: "skills", title: "Core Competencies" },
        { id: "education", title: "Education and teaching" },
        { id: "certs", title: "Certifications and languages" },
        { id: "contact", title: "Contact" }
      ]
    },
    competencyOrder: [1, 0, 2, 17, 18, 20, 21, 19, 6, 8, 7, 9, 10, 3, 4, 12, 11, 13, 14, 15, 16, 5]
  },
  devops: {
    summary: {
      es: [
        "10+ años elevando estándares de entrega, fiabilidad y excelencia operativa en producción.",
        "En KRAM.PRO integro Claude y la API de OpenAI en aplicaciones y despliego LLM en Kubernetes con GPU.",
        "Disponibilidad para guardias on-call con foco en estabilidad operativa.",
        "Opera entornos Cloud y Kubernetes con automatización y procesos repetibles de day-2.",
        "Liderazgo hands-on de alcance transversal para coordinar equipos y eliminar bloqueos técnicos críticos."
      ],
      en: [
        "10+ years raising delivery standards, reliability, and operational excellence in production.",
        "At KRAM.PRO, I integrate Claude and the OpenAI API into applications and deploy LLMs on Kubernetes with GPUs.",
        "Available for on-call rotations with a reliability-first operating mindset.",
        "Runs cloud and Kubernetes platforms with day-2 automation and repeatable workflows.",
        "Hands-on cross-functional lead aligning teams and removing critical technical blockers."
      ]
    },
    focusTitle: {
      es: "Entrega, IaC y CI/CD",
      en: "Delivery, IaC and CI/CD"
    },
    focusBullets: {
      es: [
        "Estandarización de cambios de infraestructura con IaC, drift detection y policy checks.",
        "Pipelines y estrategias de release con readiness de rollback y menor riesgo de despliegue.",
        "Guardrails de plataforma para múltiples equipos y prácticas de entrega consistentes.",
        "Hardening de imágenes y bases de seguridad para aprovisionamiento repetible."
      ],
      en: [
        "Infrastructure changes standardized with IaC, drift detection, and policy checks.",
        "Pipeline and release patterns focused on rollback readiness and safer deployments.",
        "Platform guardrails scaled across multiple teams with consistent delivery standards.",
        "Image hardening and security baselines for repeatable provisioning."
      ]
    },
    sectionOrder: {
      es: [
        { id: "summary", title: "Resumen" },
        { id: "impact", title: "Impacto" },
        { id: "focus", title: "Entrega, IaC y CI/CD" },
        { id: "experience", title: "Experiencia" },
        { id: "skills", title: "Competencias clave" },
        { id: "education", title: "Estudios y docencia" },
        { id: "certs", title: "Certificaciones e idiomas" },
        { id: "contact", title: "Contacto" }
      ],
      en: [
        { id: "summary", title: "Summary" },
        { id: "impact", title: "Impact" },
        { id: "focus", title: "Delivery, IaC and CI/CD" },
        { id: "experience", title: "Experience" },
        { id: "skills", title: "Core Competencies" },
        { id: "education", title: "Education and teaching" },
        { id: "certs", title: "Certifications and languages" },
        { id: "contact", title: "Contact" }
      ]
    },
    competencyOrder: [5, 4, 2, 17, 18, 20, 21, 19, 14, 15, 16, 0, 3, 11, 6, 7, 8, 9, 12, 10, 13, 1]
  },
  hybrid: {
    summary: {
      es: [
        "Llevo más de 10 años operando infraestructura de producción. En KRAM.PRO combino la ingeniería de plataformas en AWS y Kubernetes con la IA generativa y MLOps.",
        "Integro Claude y la API de OpenAI en aplicaciones, despliego modelos de lenguaje (LLM) con GPU y monitorizo su rendimiento.",
        "En BB Phone Levante dirigí a 10 arquitectos e ingenieros y en Comunistone migré servicios a Amazon EKS multi-AZ."
      ],
      en: [
        "I have over 10 years of experience running production infrastructure. At KRAM.PRO, I combine AWS and Kubernetes platform engineering with generative AI and MLOps.",
        "I integrate Claude and the OpenAI API into applications, deploy large language models (LLMs) on GPUs and monitor model performance.",
        "I led a team of 10 architects and engineers at BB Phone Levante and migrated services to multi-AZ Amazon EKS at Comunistone."
      ]
    },
    focusTitle: {
      es: "Fiabilidad y entrega",
      en: "Reliability and delivery"
    },
    focusBullets: {
      es: [
        "Infraestructura como código con Terraform y Ansible.",
        "Despliegues progresivos y planes de reversión en Kubernetes.",
        "Alertas basadas en objetivos de servicio y pruebas de recuperación."
      ],
      en: [
        "Infrastructure as code with Terraform and Ansible.",
        "Progressive deployments and rollback plans on Kubernetes.",
        "Alerts based on service objectives and regular recovery tests."
      ]
    },
    sectionOrder: {
      es: [
        { id: "summary", title: "Resumen" },
        { id: "impact", title: "Impacto" },
        { id: "focus", title: "Fiabilidad y entrega" },
        { id: "experience", title: "Experiencia" },
        { id: "skills", title: "Competencias clave" },
        { id: "education", title: "Estudios y docencia" },
        { id: "certs", title: "Certificaciones e idiomas" },
        { id: "contact", title: "Contacto" }
      ],
      en: [
        { id: "summary", title: "Summary" },
        { id: "impact", title: "Impact" },
        { id: "focus", title: "Reliability and delivery" },
        { id: "experience", title: "Experience" },
        { id: "skills", title: "Core Competencies" },
        { id: "education", title: "Education and teaching" },
        { id: "certs", title: "Certifications and languages" },
        { id: "contact", title: "Contact" }
      ]
    },
    competencyOrder: [0, 1, 3, 2, 17, 18, 4, 5, 15, 19, 6, 7, 8, 9, 11, 10, 12, 13, 14, 16, 20, 21]
  }
};

export interface Week {
  id: string
  num: number
  title: string
  bloc: string
  learn: string
  tools: string
}

export const BLOCS: Record<string, string> = {
  pre: 'Prérequis',
  d1: 'D1 · Comprendre',
  d2: 'D2 · Sécuriser la chaîne de livraison',
  d3: 'D3 · Protéger la production',
  d4: 'D4 · Mesurer et généraliser',
}

export const WEEKS: Week[] = [
  { id: 's01', num: 1, title: 'Docker', bloc: 'pre', learn: 'Images, Dockerfile, multi-stage, non-root', tools: 'Docker' },
  { id: 's02', num: 2, title: 'Kubernetes avec kind', bloc: 'pre', learn: 'Pod, Deployment, Service, rollback', tools: 'kind, kubectl' },
  { id: 's03', num: 3, title: 'Culture, livraison et menaces', bloc: 'd1', learn: 'CI/CD, déploiements, GitOps, STRIDE', tools: 'GitHub Actions' },
  { id: 's04', num: 4, title: 'Code et dépendances', bloc: 'd2', learn: 'SAST, secrets, SCA, priorisation des CVE', tools: 'Semgrep, Gitleaks, OSV-Scanner' },
  { id: 's05', num: 5, title: 'Secrets et identités machine', bloc: 'd2', learn: 'Cycle de vie des secrets, secret zéro, OIDC', tools: 'OIDC GitHub' },
  { id: 's06', num: 6, title: 'Durcir GitHub Actions', bloc: 'd2', learn: 'Attaques de pipeline, permissions, épinglage', tools: 'zizmor, rulesets' },
  { id: 's07', num: 7, title: 'Build, conteneurs et IaC', bloc: 'd2', learn: "Scan d'image et d'IaC, durcissement", tools: 'Trivy, Checkov' },
  { id: 's08', num: 8, title: 'Software supply chain', bloc: 'd2', learn: 'SBOM, signature, provenance, SLSA', tools: 'Syft, Cosign' },
  { id: 's09', num: 9, title: 'Déploiement contrôlé', bloc: 'd3', learn: "Secrets chiffrés dans Git, policies d'admission", tools: 'SOPS, Kyverno' },
  { id: 's10', num: 10, title: 'Runtime et vulnérabilités', bloc: 'd3', learn: 'Pod Security, segmentation réseau, détection', tools: 'NetworkPolicy, Falco' },
  { id: 's11', num: 11, title: 'Observer et répondre', bloc: 'd3', learn: 'SLI/SLO, error budget, incidents', tools: 'Prometheus, Grafana' },
  { id: 's12', num: 12, title: 'Mesurer et faire le bilan', bloc: 'd4', learn: 'DORA, maturité, golden paths, portfolio', tools: 'OWASP DSOMM' },
]

export const weekLink = (w: Week) => `/semaines/${w.id}`

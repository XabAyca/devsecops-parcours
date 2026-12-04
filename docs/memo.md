---
title: Mémo des outils
prev: false
next: false
---

# Mémo des outils

<p class="lead">Tous les outils du parcours sur une page, rangés dans l'ordre de la chaîne de livraison : du code jusqu'à la production. Garde cet onglet ouvert pendant les labs.</p>

## Code et dépendances

| Outil | Sert à | Commande clé | Semaine |
| --- | --- | --- | --- |
| Semgrep | SAST : motifs dangereux dans ton code | `semgrep scan --config p/python --error` | [S4](/semaines/s04) |
| Gitleaks | Secrets dans le code et l'historique git | `gitleaks git . -v` | [S4](/semaines/s04) |
| OSV-Scanner | CVE connues dans les dépendances | `osv-scanner scan source -r .` | [S4](/semaines/s04) |
| Dependabot | PR automatiques de mise à jour | fichier `.github/dependabot.yml` | [S4](/semaines/s04) |

## CI/CD

| Outil | Sert à | Commande clé | Semaine |
| --- | --- | --- | --- |
| zizmor | Audit de sécurité des workflows GitHub Actions | `uvx zizmor .github/workflows/` | [S6](/semaines/s06) |
| pinact | Épingler les actions par SHA | `pinact run` | [S6](/semaines/s06) |
| OIDC GitHub | Identité du workflow, sans secret stocké | `permissions: id-token: write` | [S5](/semaines/s05) |

## Images et IaC

| Outil | Sert à | Commande clé | Semaine |
| --- | --- | --- | --- |
| Docker | Construire et lancer des conteneurs | `docker build -t app:v1 .` | [S1](/semaines/s01) |
| Trivy | Vulnérabilités des images, IaC, secrets | `trivy image --severity HIGH,CRITICAL --ignore-unfixed app:v1` | [S7](/semaines/s07) |
| Checkov | Règles de sécurité sur l'IaC (K8s, Terraform, Dockerfile) | `checkov -d . --framework kubernetes` | [S7](/semaines/s07) |

## Supply chain

| Outil | Sert à | Commande clé | Semaine |
| --- | --- | --- | --- |
| Syft | Générer un SBOM | `syft app:v1 -o cyclonedx-json` | [S8](/semaines/s08) |
| Cosign | Signer et vérifier une image | `cosign verify IMG --certificate-identity … --certificate-oidc-issuer …` | [S8](/semaines/s08) |
| GitHub attestations | Provenance SLSA signée | `gh attestation verify oci://IMG --owner toi` | [S8](/semaines/s08) |

## Cluster et production

| Outil | Sert à | Commande clé | Semaine |
| --- | --- | --- | --- |
| kind | Cluster Kubernetes local dans Docker | `kind create cluster --name lab` | [S2](/semaines/s02) |
| kubectl | Piloter le cluster | `kubectl describe pod <nom>` | [S2](/semaines/s02) |
| Helm | Installer des applications packagées | `helm install <nom> <repo>/<chart> -n <ns> --create-namespace` | [S9](/semaines/s09) |
| SOPS + age | Secrets chiffrés dans Git | `sops -e -i fichier.secret.yaml` | [S9](/semaines/s09) |
| Kyverno | Policies d'admission (refuser, corriger, vérifier les signatures) | `kubectl get policyreport -A` | [S9](/semaines/s09) |
| Pod Security Admission | Profils baseline et restricted par namespace | `kubectl label ns X pod-security.kubernetes.io/enforce=restricted` | [S10](/semaines/s10) |
| NetworkPolicy | Segmentation réseau entre Pods | *default deny*, puis ouvertures explicites | [S10](/semaines/s10) |
| Falco | Détection de comportements suspects au runtime | `kubectl logs -n falco -l app.kubernetes.io/name=falco` | [S10](/semaines/s10) |
| Prometheus + Grafana | Métriques, SLI, tableaux de bord | `kubectl port-forward -n monitoring svc/mon-grafana 3000:80` | [S11](/semaines/s11) |

## Repères à connaître par cœur

- **Priorité des CVE** : catalogue KEV, puis EPSS élevé, puis CVSS critique atteignable.
- **Secret fuité** : révoquer, puis vérifier l'usage, puis nettoyer, puis postmortem.
- **Moindre privilège en CI** : `permissions: {}`, actions épinglées par SHA, `persist-credentials: false`.
- **Conteneur durci** : non-root, FS en lecture seule, `drop: [ALL]`, pas d'escalade, seccomp `RuntimeDefault`.
- **Error budget** : 99,9 % sur 30 jours, soit environ 43 minutes.
- **DORA** : fréquence de déploiement, lead time, taux d'échec, temps de restauration.

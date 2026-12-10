# Despliegue

El despliegue sigue el modelo GitOps: este repositorio contiene el código y
[`idp-gitops`](https://github.com/unir-idp-tfm/idp-gitops)
el estado deseado. Argo CD reconcilia el clúster con este último.

```text
push a main ──► CI: lint, tipos, build
                └─► imagen ghcr.io/unir-idp-tfm/svc-test-december-9-9pm:sha-<commit>
                    └─► commit en idp-gitops: apps/test-december-9-9pm/kustomization.yaml
                        └─► Argo CD sincroniza el namespace svc-test-december-9-9pm
```

## Dónde está cada cosa

| Recurso | Ubicación |
|---|---|
| Manifiestos | `apps/test-december-9-9pm/` en `idp-gitops` |
| Application de Argo CD | `argocd/applications/test-december-9-9pm.yaml` en `idp-gitops` |
| Namespace | `svc-test-december-9-9pm` |
| Réplicas iniciales | 1 |

## Volver a una versión anterior

Revierte el commit de despliegue en `idp-gitops` (`git revert`).
Argo CD aplicará la etiqueta de imagen anterior en la siguiente sincronización.

## Secretos necesarios

El trabajo `deploy` del flujo de CI se autentica con la GitHub App de la plataforma
(`unir-idp-tfm-gitops`), que solo puede escribir en `idp-gitops`. Usa la
variable `GITOPS_APP_ID` y el secreto `GITOPS_APP_PRIVATE_KEY` de este repositorio, que el
portal escribió al crearlo. Si faltan, la imagen se publica igualmente y la CI avisa de que
no ha actualizado `idp-gitops`.

## Documentación

Esta documentación se genera en el trabajo `docs` del flujo de CI con `techdocs-cli` y se
publica en el *bucket* de TechDocs, desde donde la muestra el portal. Necesita la variable de
organización `TECHDOCS_S3_BUCKET` y credenciales de AWS (variable `TECHDOCS_AWS_ROLE_ARN` o
secretos `AWS_*`). Si falla, el despliegue no se ve afectado: es un trabajo independiente.

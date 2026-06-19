# Infra Scaffold — `k8s`

This directory is a **placeholder scaffold**. The Boilerplate ships it empty so a
Consumer has a clear home for Kubernetes deployment manifests.

## Purpose

Holds the Kubernetes manifests that deploy and operate the project's services in
a cluster.

## What a Consumer places here

- Workload manifests (Deployments, StatefulSets), Services, and Ingress.
- ConfigMaps and Secrets references (secret values sourced from a secret store,
  never committed).
- Probes and resource limits aligned with the observability signals (`OBS`) in
  [`../../docs/12-production-readiness.md`](../../docs/12-production-readiness.md).

## Rules to follow

- Production standards (health checks, secrets, resource limits):
  [`../../.ai/rules/production-rules.md`](../../.ai/rules/production-rules.md)

No deployment source files are included by the Boilerplate itself — this is
placeholder scope only.

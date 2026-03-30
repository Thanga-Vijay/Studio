# Mini Library Management (React + Spring Boot + PostgreSQL)

This project has:
- `frontend/` (React)
- `backend/` (Spring Boot)
- `k8s/` raw Kubernetes YAML
- `helm/library-management` Helm chart (optional)

## Use with kind (no apply done by me)

### 1) Create cluster

```bash
kind create cluster --name library-cluster --config k8s/kind-config.yaml
```

### 2) Build images

```bash
docker build -t backend:v1 ./backend
docker build -t frontend:v1 ./frontend
```

### 3) Load images to kind

```bash
kind load docker-image backend:v1 --name library-cluster
kind load docker-image frontend:v1 --name library-cluster
```

### 4) Install ingress-nginx controller for kind

```bash
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/main/deploy/static/provider/kind/deploy.yaml
```

### 5) Pin ingress controller to control-plane node (required for host port mapping)

```bash
kubectl patch deployment ingress-nginx-controller -n ingress-nginx --type='merge' \
  -p '{"spec":{"template":{"spec":{"nodeSelector":{"kubernetes.io/os":"linux","ingress-ready":"true"}}}}}'

kubectl rollout restart deployment ingress-nginx-controller -n ingress-nginx
kubectl rollout status deployment ingress-nginx-controller -n ingress-nginx --timeout=180s
```

Reason: in kind, host `127.0.0.1:80` maps to the control-plane node (`k8s/kind-config.yaml`), so ingress-nginx must run there.

### 6) Deploy Kubernetes manifests (raw YAML, no Helm)

```bash
kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml
# kubectl apply -f k8s/metrics-server.yaml
kubectl apply -f k8s/secrets.yaml
kubectl apply -f k8s/database/pvc.yaml
kubectl apply -f k8s/database/statefulset.yaml
kubectl apply -f k8s/database/service.yaml
kubectl apply -f k8s/backend/deployment.yaml
kubectl apply -f k8s/backend/service.yaml
kubectl apply -f k8s/backend/hpa.yaml
kubectl apply -f k8s/frontend/deployment.yaml
kubectl apply -f k8s/frontend/service.yaml
kubectl apply -f k8s/frontend/hpa.yaml
kubectl apply -f k8s/frontend/ingress.yaml
```

Metrics Server note: `k8s/metrics-server.yaml` already includes the KIND patch (`--kubelet-insecure-tls`) required for local clusters.

Verify metrics and autoscaling:

```bash
kubectl top nodes
kubectl top pods
kubectl get hpa
```

### 7) Apply namespace and RBAC manifests

```bash
kubectl apply -f k8s/namespace/namespace.yml
kubectl apply -f k8s/rbac/
```

RBAC created:
- `frontend-sa`: read `services`
- `backend-sa`: read `pods`, `configmaps`, `services`
- `database-sa`: read `secrets`

Quick verification:

```bash
kubectl auth can-i list services --as=system:serviceaccount:library-management:frontend-sa -n library-management
kubectl auth can-i list pods --as=system:serviceaccount:library-management:backend-sa -n library-management
kubectl auth can-i list secrets --as=system:serviceaccount:library-management:database-sa -n library-management
```

Note: current app manifests in `k8s/` are deployed in `default` namespace unless you add `metadata.namespace`.

### 8) Test ingress from local machine

```bash
curl -v -H "Host: library.local" http://127.0.0.1/
```

Expected result: `HTTP/1.1 200 OK` and frontend HTML.

### 9) Optional: Helm workflow

If you want to use Helm later:

```bash
helm lint ./helm/library-management
helm template library-app ./helm/library-management -f helm/library-management/values-kind.yaml
helm install library-app ./helm/library-management -f helm/library-management/values-kind.yaml
```

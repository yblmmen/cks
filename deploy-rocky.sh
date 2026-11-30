#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
ns=cks-study-rocky
owner=cks-atlas-rocky136
context=$(kubectl config current-context)
if [[ $# != 1 || "$1" != "$context" ]]; then
  printf '현재 컨텍스트: %s\n배포 대상을 확인하고 bash deploy-rocky.sh 컨텍스트이름 으로 실행하세요.\n' "$context" >&2
  exit 2
fi
k=(kubectl --context "$context")
files=(index.html atlas.css atlas.js domain-{1..6}.js practice.js recovery.html)
args=()
for file in "${files[@]}"; do
  [[ -s "$file" ]] || { echo "누락된 웹 파일: $file" >&2; exit 1; }
  args+=("--from-file=$file")
done
existing=$("${k[@]}" get ns "$ns" --ignore-not-found -o name)
if [[ -z "$existing" ]]; then
  printf '{"apiVersion":"v1","kind":"Namespace","metadata":{"name":"%s","labels":{"app.kubernetes.io/managed-by":"%s"}}}\n' "$ns" "$owner" | "${k[@]}" create -f -
else
  label=$("${k[@]}" get ns "$ns" -o 'jsonpath={.metadata.labels.app\.kubernetes\.io/managed-by}')
  [[ "$label" == "$owner" ]] || { echo "같은 이름의 기존 네임스페이스입니다. 소유 표시가 달라 배포를 중단합니다." >&2; exit 1; }
fi
"${k[@]}" -n "$ns" create configmap atlas-site "${args[@]}" --dry-run=client -o yaml | "${k[@]}" -n "$ns" apply -f -
"${k[@]}" -n "$ns" apply -f rocky-lab.yaml
"${k[@]}" -n "$ns" rollout status deployment/atlas --timeout=180s
"${k[@]}" -n "$ns" get pod,svc -o wide

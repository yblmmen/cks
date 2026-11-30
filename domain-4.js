registerDomain(4, [
  {
    "domain": 4,
    "id": "pod-security",
    "title": "Pod Security Admission (PSA)",
    "desc": "Namespace 라벨로 baseline/restricted 정책을 적용합니다.",
    "goal": "enforce·warn·audit 제어 동작 비교",
    "cmd": "kubectl create ns secure-app --dry-run=client -o yaml | kubectl apply -f -\nkubectl label ns secure-app \\\n  pod-security.kubernetes.io/enforce=restricted \\\n  pod-security.kubernetes.io/audit=restricted \\\n  pod-security.kubernetes.io/warn=restricted --overwrite\nkubectl describe ns secure-app",
    "check": "kubectl get ns secure-app --show-labels\nkubectl -n secure-app run test --image=nginx:stable --dry-run=server -o yaml",
    "tip": "restricted 수준에서는 seccomp/capabilities/runAsNonRoot 등 요구조건을 모두 충족해야 합니다.",
    "docs": "https://kubernetes.io/docs/concepts/security/pod-security-admission/",
    "tags": "psa pss restricted"
  },
  {
    "domain": 4,
    "id": "securitycontext",
    "title": "Pod / Container SecurityContext",
    "desc": "Pod 수준 UID/GID와 Container 수준의 권한 상승 방지를 함께 설정합니다.",
    "goal": "실행 사용자와 프로세스 권한 최소화",
    "cmd": "apiVersion: v1\nkind: Pod\nmetadata:\n  name: hardened-app\n  namespace: cks-lab\nspec:\n  securityContext:\n    runAsNonRoot: true\n    runAsUser: 10001\n    seccompProfile:\n      type: RuntimeDefault\n  containers:\n  - name: app\n    image: nginxinc/nginx-unprivileged:stable\n    securityContext:\n      allowPrivilegeEscalation: false\n      capabilities:\n        drop: [\"ALL\"]",
    "check": "kubectl -n cks-lab describe pod hardened-app\nkubectl -n cks-lab exec hardened-app -- id",
    "tip": "이미지가 지정 UID 실행과 필요한 포트·디렉터리 권한을 지원해야 합니다.",
    "docs": "https://kubernetes.io/docs/tasks/configure-pod-container/security-context/",
    "tags": "runAsNonRoot privilege"
  },
  {
    "domain": 4,
    "id": "readonly-root",
    "title": "읽기 전용 루트 파일시스템",
    "desc": "애플리케이션의 파일 변조를 줄이고 쓰기가 필요한 위치만 별도 볼륨으로 제공합니다.",
    "goal": "readOnlyRootFilesystem과 emptyDir 구분",
    "cmd": "spec:\n  containers:\n  - name: app\n    image: busybox:1.36\n    command: [\"sh\", \"-c\", \"echo ok > /work/health && sleep 3600\"]\n    securityContext:\n      readOnlyRootFilesystem: true\n      allowPrivilegeEscalation: false\n    volumeMounts:\n    - name: work\n      mountPath: /work\n  volumes:\n  - name: work\n    emptyDir: {}",
    "check": "kubectl exec POD_NAME -- sh -c 'touch /forbidden || true; touch /work/allowed'",
    "tip": "위 YAML은 Pod spec 일부 예제입니다. 자체 앱이 쓰는 /tmp, 캐시 경로 등을 확인해야 합니다.",
    "docs": "https://kubernetes.io/docs/tasks/configure-pod-container/security-context/",
    "tags": "readOnlyRootFilesystem immutable"
  },
  {
    "domain": 4,
    "id": "secrets",
    "title": "Secrets / Projected Volume",
    "desc": "Secret을 컨테이너 환경변수보다 볼륨으로 제공하는 방법을 검토합니다.",
    "goal": "Secret 권한 및 마운트 범위 최소화",
    "cmd": "kubectl -n cks-lab create secret generic app-cred \\\n  --from-literal=username=demo --from-literal=password=replace-me\n# 권장 사용법: Pod spec 중 volume 일부\nvolumes:\n- name: creds\n  secret:\n    secretName: app-cred\n    defaultMode: 0400",
    "check": "kubectl -n cks-lab get secret app-cred\nkubectl auth can-i get secrets -n cks-lab --as=system:serviceaccount:cks-lab:reader",
    "tip": "실습에 사용하는 암호는 반드시 가짜 값으로 설정하십시오. Secret Base64는 암호화가 아닙니다.",
    "docs": "https://kubernetes.io/docs/concepts/configuration/secret/",
    "tags": "secret projected volume"
  },
  {
    "domain": 4,
    "id": "encryption-at-rest",
    "title": "etcd 암호화 설정 개념",
    "desc": "Secret 리소스가 etcd에 저장될 때 EncryptionConfiguration으로 암호화할 수 있습니다.",
    "goal": "암호화 프로바이더 구성 및 재암호화 절차 이해",
    "cmd": "# Control Plane에서 활성 인자를 확인\nsudo grep -n 'encryption-provider-config' /etc/kubernetes/manifests/kube-apiserver.yaml\n# 설정 파일을 적용했다면 복호화 가능 상태를 유지하고\n# API Server 상태와 리소스 접근 테스트를 반드시 수행\nkubectl -n cks-lab get secrets",
    "check": "kubectl get --raw /readyz\nkubectl -n cks-lab get secret app-cred",
    "tip": "실제 키 및 EncryptionConfiguration을 임의 변경하면 기존 Secret을 읽지 못할 수 있습니다. 이 항목은 개념·검증 중심입니다.",
    "docs": "https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/",
    "tags": "encryption at rest"
  },
  {
    "domain": 4,
    "id": "runtimeclass",
    "title": "RuntimeClass / Sandbox",
    "desc": "런타임 샌드박스가 설치된 클러스터에서 RuntimeClass를 선택합니다.",
    "goal": "gVisor/Kata와 기본 runc 격리 차이 이해",
    "cmd": "kubectl get runtimeclass\n# 설치되어 있는 핸들러를 확인한 뒤에만 사용\napiVersion: node.k8s.io/v1\nkind: RuntimeClass\nmetadata:\n  name: sandboxed\nhandler: runsc",
    "check": "kubectl get runtimeclass -o yaml\nkubectl describe runtimeclass sandboxed",
    "tip": "런타임 핸들러 runsc 설치가 없으면 이 RuntimeClass로 파드를 실행할 수 없습니다.",
    "docs": "https://kubernetes.io/docs/concepts/containers/runtime-class/",
    "tags": "gvisor kata runtimeclass"
  },
  {
    "domain": 4,
    "id": "admission",
    "title": "Admission Policy / Webhook",
    "desc": "API 객체 저장 전에 유효성 검증 정책을 적용하는 방법을 학습합니다.",
    "goal": "ValidatingAdmissionPolicy와 Webhook의 역할 비교",
    "cmd": "kubectl get validatingadmissionpolicies\nkubectl get validatingwebhookconfigurations\nkubectl get mutatingwebhookconfigurations\nkubectl api-resources | grep -i admission",
    "check": "kubectl explain validatingadmissionpolicy\nkubectl get events -A --sort-by=.metadata.creationTimestamp | tail",
    "tip": "Webhook failurePolicy=Fail은 장애 시 배포를 차단할 수 있으므로 가용성·인증서·타임아웃도 설계해야 합니다.",
    "docs": "https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/",
    "tags": "admission CEL webhook"
  }
]);

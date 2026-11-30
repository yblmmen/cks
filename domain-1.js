registerDomain(1, [
  {
    "domain": 1,
    "id": "lab-setup",
    "title": "실습 환경과 컨텍스트 점검",
    "desc": "Control Plane/Worker 노드 상태와 권한을 먼저 확인합니다.",
    "goal": "안전한 실습 네임스페이스와 현재 컨텍스트 확인",
    "cmd": "kubectl config current-context\nkubectl cluster-info\nkubectl get nodes -o wide\nkubectl create namespace cks-lab --dry-run=client -o yaml | kubectl apply -f -\nkubectl version --client",
    "check": "kubectl get ns cks-lab\nkubectl get componentstatuses  # 구형 API: 환경에 따라 사용 불가",
    "tip": "운영 클러스터에서는 kubeadm init, taint 제거 등의 설치 명령을 무심코 실행하지 않습니다.",
    "docs": "https://kubernetes.io/docs/tasks/tools/",
    "tags": "context kubeadm"
  },
  {
    "domain": 1,
    "id": "cis-benchmark",
    "title": "CIS Benchmark / kube-bench",
    "desc": "보안 점검 도구가 보고한 항목을 이해하고 변경 전후를 검증합니다.",
    "goal": "점검 결과에서 FAIL/WARN 구분, 변경 영향 분석",
    "cmd": "# 설치된 kube-bench 환경에서 실행\nkube-bench run\n# 출력 중 FAIL, WARN 항목과 해당 CIS control ID 기록\nkubectl get pod -n kube-system -o wide",
    "check": "kube-bench run --help\n# 변경 후 동일 control 항목 재평가",
    "tip": "kube-bench 권고는 클러스터 유형·Kubernetes 버전에 따라 달라질 수 있습니다.",
    "docs": "https://github.com/aquasecurity/kube-bench",
    "tags": "benchmark kube-bench"
  },
  {
    "domain": 1,
    "id": "networkpolicy",
    "title": "NetworkPolicy 기본 차단",
    "desc": "기본 거부 정책으로 네임스페이스 내 파드의 인바운드·아웃바운드 접근을 제한합니다.",
    "goal": "Default Deny → 필요한 DNS/서비스 트래픽만 허용",
    "cmd": "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny\n  namespace: cks-lab\nspec:\n  podSelector: {}\n  policyTypes:\n  - Ingress\n  - Egress",
    "check": "kubectl get networkpolicy -n cks-lab\nkubectl describe networkpolicy default-deny -n cks-lab",
    "tip": "CNI가 NetworkPolicy를 구현해야 실제 패킷이 차단됩니다. 기본 Egress 차단은 DNS도 차단합니다.",
    "docs": "https://kubernetes.io/docs/concepts/services-networking/network-policies/",
    "tags": "netpol deny ingress egress"
  },
  {
    "domain": 1,
    "id": "dns-egress",
    "title": "DNS Egress만 허용",
    "desc": "DNS를 유지하면서 다른 외부 통신은 차단하는 정책을 실습합니다.",
    "goal": "kube-system의 CoreDNS에 대한 UDP/TCP 53만 허용",
    "cmd": "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: allow-dns\n  namespace: cks-lab\nspec:\n  podSelector: {}\n  policyTypes: [Egress]\n  egress:\n  - to:\n    - namespaceSelector:\n        matchLabels:\n          kubernetes.io/metadata.name: kube-system\n      podSelector:\n        matchLabels:\n          k8s-app: kube-dns\n    ports:\n    - protocol: UDP\n      port: 53\n    - protocol: TCP\n      port: 53",
    "check": "kubectl -n kube-system get pods --show-labels\nkubectl -n cks-lab get networkpolicy",
    "tip": "CoreDNS의 파드 라벨은 배포판마다 다를 수 있으므로 먼저 확인하십시오.",
    "docs": "https://kubernetes.io/docs/concepts/services-networking/network-policies/",
    "tags": "dns coredns egress"
  },
  {
    "domain": 1,
    "id": "ingress-tls",
    "title": "Ingress HTTPS / TLS Secret",
    "desc": "인증서 Secret을 생성하고 Ingress에 TLS 설정을 적용합니다.",
    "goal": "IngressClass와 TLS Secret 네임스페이스 일치 확인",
    "cmd": "kubectl -n cks-lab create secret tls ingress-tls \\\n  --cert=server.crt --key=server.key\n# ingress.yaml (컨트롤러와 Service 사전 구성)\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: secure-ingress\n  namespace: cks-lab\nspec:\n  ingressClassName: nginx\n  tls:\n  - hosts: [secure.example.com]\n    secretName: ingress-tls\n  rules:\n  - host: secure.example.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: app-svc\n            port:\n              number: 80",
    "check": "kubectl -n cks-lab describe ingress secure-ingress\nkubectl -n cks-lab get secret ingress-tls",
    "tip": "예제에서 Shell 명령과 YAML 문서는 별도로 실행·저장하십시오. 컨트롤러 설치가 선행되어야 합니다.",
    "docs": "https://kubernetes.io/docs/concepts/services-networking/ingress/",
    "tags": "ingress tls secret"
  },
  {
    "domain": 1,
    "id": "apiserver-ports",
    "title": "Control Plane 포트와 노출 점검",
    "desc": "API Server, etcd, kubelet 등 핵심 포트의 리스닝 현황을 확인합니다.",
    "goal": "내부 관리망에 필요한 포트만 허용",
    "cmd": "sudo ss -lntup\nsudo ss -lntup | grep -E '(:6443|:2379|:2380|:10250|:10257|:10259)'\nsudo nft list ruleset 2>/dev/null | head -100\nkubectl get --raw /readyz?verbose",
    "check": "kubectl get nodes\nsudo ss -lntup | grep ':6443'",
    "tip": "보안그룹·노드 방화벽을 변경하기 전에 반드시 API 접근과 장애 복구 경로를 확보합니다.",
    "docs": "https://kubernetes.io/docs/reference/networking/ports-and-protocols/",
    "tags": "firewall ports API etcd"
  },
  {
    "domain": 1,
    "id": "cilium",
    "title": "Cilium 네트워크 정책",
    "desc": "Cilium이 배포된 환경에 한해 L3/L4 및 FQDN 정책을 다룹니다.",
    "goal": "선택한 파드에서 지정된 서비스와 도메인만 허용",
    "cmd": "apiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: allow-approved-api\n  namespace: cks-lab\nspec:\n  endpointSelector:\n    matchLabels:\n      app: web\n  egress:\n  - toFQDNs:\n    - matchName: api.example.com\n    toPorts:\n    - ports:\n      - port: \"443\"\n        protocol: TCP",
    "check": "kubectl get ciliumendpoints -n cks-lab\nkubectl get ciliumnetworkpolicy -n cks-lab",
    "tip": "Cilium CRD가 없는 CNI 환경에서는 적용할 수 없습니다. 도메인 기반 통제는 DNS 동작과 정책을 함께 검증합니다.",
    "docs": "https://docs.cilium.io/en/stable/security/policy/",
    "tags": "cilium fqdn l3 l4"
  }
]);

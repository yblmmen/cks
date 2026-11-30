registerDomain(2, [
  {
    "domain": 2,
    "id": "rbac-role",
    "title": "RBAC 최소 권한 Role",
    "desc": "Role은 네임스페이스 범위의 리소스 권한을 정의합니다.",
    "goal": "읽기 전용 Pod 권한 구성 및 검증",
    "cmd": "apiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  name: pod-reader\n  namespace: cks-lab\nrules:\n- apiGroups: [\"\"]\n  resources: [\"pods\"]\n  verbs: [\"get\", \"list\", \"watch\"]",
    "check": "kubectl auth can-i list pods -n cks-lab --as=system:serviceaccount:cks-lab:reader\nkubectl -n cks-lab get roles",
    "tip": "Role만 생성하면 권한이 부여되지 않습니다. RoleBinding을 추가해야 합니다.",
    "docs": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/",
    "tags": "rbac role authorization"
  },
  {
    "domain": 2,
    "id": "rbac-binding",
    "title": "RoleBinding / 권한 검증",
    "desc": "ServiceAccount에 네임스페이스 범위 권한을 연결합니다.",
    "goal": "의도한 동작만 허용하는지 can-i로 검사",
    "cmd": "kubectl -n cks-lab create serviceaccount reader\nkubectl -n cks-lab create rolebinding read-pods \\\n  --role=pod-reader --serviceaccount=cks-lab:reader\nkubectl auth can-i get pods -n cks-lab \\\n  --as=system:serviceaccount:cks-lab:reader\nkubectl auth can-i delete pods -n cks-lab \\\n  --as=system:serviceaccount:cks-lab:reader",
    "check": "kubectl -n cks-lab describe rolebinding read-pods",
    "tip": "권한 검증은 자신에게 impersonate 권한이 있어야 수행할 수 있습니다.",
    "docs": "https://kubernetes.io/docs/reference/access-authn-authz/authorization/",
    "tags": "rbac binding can-i"
  },
  {
    "domain": 2,
    "id": "serviceaccount",
    "title": "ServiceAccount 토큰 자동 마운트 통제",
    "desc": "API 토큰이 필요하지 않은 워크로드에 자동 마운트를 비활성화합니다.",
    "goal": "서비스 계정과 Pod 양쪽의 자동 마운트 설정 이해",
    "cmd": "apiVersion: v1\nkind: ServiceAccount\nmetadata:\n  name: restricted-sa\n  namespace: cks-lab\nautomountServiceAccountToken: false\n---\napiVersion: v1\nkind: Pod\nmetadata:\n  name: no-api-token\n  namespace: cks-lab\nspec:\n  serviceAccountName: restricted-sa\n  automountServiceAccountToken: false\n  containers:\n  - name: main\n    image: busybox:1.36\n    command: [\"sleep\", \"3600\"]",
    "check": "kubectl -n cks-lab get pod no-api-token -o yaml\nkubectl -n cks-lab exec no-api-token -- ls /var/run/secrets/kubernetes.io/serviceaccount",
    "tip": "토큰이 필요한 서비스라면 단순 차단 대신 짧은 만료 기간의 TokenRequest/Projected Token을 사용하십시오.",
    "docs": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/",
    "tags": "sa token automount"
  },
  {
    "domain": 2,
    "id": "tokenrequest",
    "title": "단기 ServiceAccount 토큰",
    "desc": "장기 Secret 토큰 대신 만료 시간이 있는 토큰을 발급합니다.",
    "goal": "TokenRequest 기반 인증 흐름 이해",
    "cmd": "kubectl create token reader -n cks-lab --duration=10m\nkubectl -n cks-lab get sa reader -o yaml\nkubectl -n cks-lab get secrets",
    "check": "kubectl -n cks-lab create token reader --duration=5m | wc -c",
    "tip": "토큰은 자격 증명이므로 로그·화면 캡처·Git 저장소 등에 노출하지 마십시오.",
    "docs": "https://kubernetes.io/docs/concepts/configuration/secret/",
    "tags": "short-lived tokens"
  },
  {
    "domain": 2,
    "id": "kubelet-hardening",
    "title": "kubelet 인증·인가",
    "desc": "kubelet의 익명 접근 및 Webhook 인증 구성을 점검합니다.",
    "goal": "kubelet 설정을 확인하고 위험한 익명 접근을 식별",
    "cmd": "sudo grep -nE 'authentication:|authorization:|anonymous:|mode:' /var/lib/kubelet/config.yaml\nsudo ss -lntup | grep -E '(:10250|:10255)'\nsudo systemctl status kubelet --no-pager",
    "check": "kubectl get nodes\nsudo journalctl -u kubelet -n 50 --no-pager",
    "tip": "설정 변경은 노드 통신에 영향을 줄 수 있으므로 백업·점검 창을 확보합니다.",
    "docs": "https://kubernetes.io/docs/reference/access-authn-authz/kubelet-authn-authz/",
    "tags": "kubelet webhook anonymous"
  },
  {
    "domain": 2,
    "id": "upgrade",
    "title": "kubeadm 업그레이드 계획",
    "desc": "kubeadm upgrade plan과 노드별 drain 절차를 학습합니다.",
    "goal": "버전 호환성 확인 후 Control Plane·Worker 순차 변경",
    "cmd": "kubectl version\nkubectl get nodes -o wide\nsudo kubeadm upgrade plan\n# 버전 선택 및 패키지 설치는 OS 저장소/클러스터 버전에 맞추어 수행\nkubectl drain WORKER_NODE --ignore-daemonsets --delete-emptydir-data\n# 노드 업그레이드 후\nkubectl uncordon WORKER_NODE",
    "check": "kubectl get nodes -o wide\nkubectl get pods -A | grep -v Running",
    "tip": "실제 업그레이드는 지원 버전 스큐와 PDB, 클러스터 백업 계획을 우선 검토합니다. 예제 버전을 무조건 지정하지 않습니다.",
    "docs": "https://kubernetes.io/docs/tasks/administer-cluster/kubeadm/kubeadm-upgrade/",
    "tags": "kubeadm version upgrade drain"
  },
  {
    "domain": 2,
    "id": "etcd-snapshot",
    "title": "etcd 스냅샷 백업",
    "desc": "kubeadm 기반 stacked etcd의 데이터를 안전하게 백업합니다.",
    "goal": "인증서 경로 점검 → 스냅샷 생성 → 상태 검증",
    "cmd": "sudo ETCDCTL_API=3 etcdctl \\\n  --endpoints=https://127.0.0.1:2379 \\\n  --cacert=/etc/kubernetes/pki/etcd/ca.crt \\\n  --cert=/etc/kubernetes/pki/etcd/healthcheck-client.crt \\\n  --key=/etc/kubernetes/pki/etcd/healthcheck-client.key \\\n  snapshot save /opt/cks-etcd-snapshot.db\nsudo etcdutl snapshot status /opt/cks-etcd-snapshot.db -w table",
    "check": "sudo ls -lh /opt/cks-etcd-snapshot.db\nsudo etcdutl snapshot status /opt/cks-etcd-snapshot.db -w table",
    "tip": "외부 etcd 환경이나 인증서 파일 배치가 다른 환경에서는 실제 etcd 매니페스트를 먼저 확인하십시오.",
    "docs": "https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/",
    "tags": "etcdctl etcdutl backup"
  },
  {
    "domain": 2,
    "id": "etcd-restore",
    "title": "etcd 장애 복구 실습",
    "desc": "스냅샷을 새 데이터 디렉터리로 복원한 뒤 etcd 마운트 경로를 전환하는 흐름입니다.",
    "goal": "실습 전 백업과 Control Plane 장애 시나리오 준비",
    "cmd": "# 실습 전용 노드에서만 실행\nsudo etcdutl snapshot restore /opt/cks-etcd-snapshot.db \\\n  --data-dir=/var/lib/etcd-restore\n# /etc/kubernetes/manifests/etcd.yaml의 etcd-data hostPath.path를\n# 복원 경로로 바꾸고 kubelet이 static Pod를 재생성하도록 함",
    "check": "sudo grep -A5 'name: etcd-data' /etc/kubernetes/manifests/etcd.yaml\nkubectl get nodes",
    "tip": "운영 클러스터 또는 다중 etcd 멤버에서 무작정 복원하지 마십시오. API 중단·정합성 손실 위험이 있습니다.",
    "docs": "https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/",
    "tags": "etcd restore recovery"
  }
]);

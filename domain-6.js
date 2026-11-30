registerDomain(6, [
  {
    "domain": 6,
    "id": "audit-policy",
    "title": "API Server Audit Policy",
    "desc": "관리자 요청의 감사 수준과 수집 범위를 설정합니다.",
    "goal": "Metadata 중심 감사 로그 설계",
    "cmd": "apiVersion: audit.k8s.io/v1\nkind: Policy\nrules:\n- level: Metadata\n  resources:\n  - group: \"\"\n    resources: [\"secrets\"]\n- level: Request\n  verbs: [\"create\", \"patch\", \"update\", \"delete\"]\n- level: Metadata",
    "check": "sudo grep -E 'audit-policy-file|audit-log-path' /etc/kubernetes/manifests/kube-apiserver.yaml",
    "tip": "Secret의 RequestResponse 감사는 민감 데이터 유출을 일으킬 수 있습니다. 정책 파일과 로그 마운트 설정이 필요합니다.",
    "docs": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/",
    "tags": "audit policy apiserver"
  },
  {
    "domain": 6,
    "id": "audit-manifest",
    "title": "API Server 감사 로그 활성화 검증",
    "desc": "static Pod 구성에서 감사 정책 파일·로그 경로가 올바르게 마운트됐는지 확인합니다.",
    "goal": "감사 인자, hostPath, 로그 작성 여부 확인",
    "cmd": "sudo grep -n -E 'audit-policy-file|audit-log-path|volumeMounts:|hostPath:' \\\n  /etc/kubernetes/manifests/kube-apiserver.yaml\nsudo ls -lh /var/log/kubernetes/ 2>/dev/null || true\nkubectl get --raw /readyz",
    "check": "kubectl -n kube-system get pod -l component=kube-apiserver",
    "tip": "새 옵션을 추가할 경우 파일 경로가 컨테이너 내부 경로와 정확히 일치해야 합니다.",
    "docs": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/",
    "tags": "audit logs staticpod"
  },
  {
    "domain": 6,
    "id": "falco",
    "title": "Falco 런타임 위협 탐지",
    "desc": "프로세스 실행·민감 파일 접근 등 런타임 행동을 모니터링합니다.",
    "goal": "Falco 설치 상태 확인과 규칙 로딩 검증",
    "cmd": "sudo systemctl status falco --no-pager\nsudo journalctl -u falco -n 80 --no-pager\n# 설치 방식에 따라 falcoctl 및 Helm 로그도 함께 확인\nkubectl get pods -A | grep -i falco",
    "check": "sudo journalctl -u falco -f",
    "tip": "Falco 이벤트 필드와 매크로는 버전에 따라 달라질 수 있습니다. 기존 규칙과 충돌 여부를 점검하십시오.",
    "docs": "https://falco.org/docs/",
    "tags": "falco runtime detection"
  },
  {
    "domain": 6,
    "id": "falco-rule",
    "title": "Falco 사용자 탐지 규칙",
    "desc": "컨테이너 내 셸 실행을 감시하는 학습용 규칙 예시입니다.",
    "goal": "탐지 로직 테스트·오탐 튜닝",
    "cmd": "- rule: Shell spawned in container - Lab\n  desc: Detect a shell process started within a container\n  condition: >\n    spawned_process and container and proc.name in (bash, sh, zsh)\n  output: >\n    Shell in container (user=%user.name command=%proc.cmdline\n    container=%container.name)\n  priority: WARNING\n  tags: [container, process, cks]",
    "check": "# 설치 환경에 맞는 falco 경로 확인 후 검증\nfalco --version\nfalco --help | head -45",
    "tip": "위 규칙은 개념 예시입니다. 설치 버전의 macro/field 정의를 확인해야 하며 정상 유지보수 셸도 탐지됩니다.",
    "docs": "https://falco.org/docs/concepts/rules/",
    "tags": "falco rules"
  },
  {
    "domain": 6,
    "id": "container-investigation",
    "title": "crictl 컨테이너 포렌식",
    "desc": "노드 관점에서 컨테이너와 파드의 상태를 조사합니다.",
    "goal": "컨테이너 ID, 이미지 ID, 로그 확보",
    "cmd": "sudo crictl ps -a\nsudo crictl pods\nsudo crictl inspect CONTAINER_ID\nsudo crictl logs --tail=100 CONTAINER_ID",
    "check": "kubectl get pods -A -o wide\nsudo journalctl -u kubelet -n 100 --no-pager",
    "tip": "실제 침해 의심 시 증거 보존을 우선하고 불필요한 컨테이너 재시작을 피합니다.",
    "docs": "https://kubernetes.io/docs/tasks/debug/debug-cluster/crictl/",
    "tags": "forensic crictl container"
  },
  {
    "domain": 6,
    "id": "events",
    "title": "이벤트·로그 수집",
    "desc": "이상 징후를 클러스터 이벤트·파드 로그·노드 로그로 교차 확인합니다.",
    "goal": "사건 시각과 리소스 식별정보를 연계",
    "cmd": "kubectl get events -A --sort-by=.metadata.creationTimestamp\nkubectl -n cks-lab logs POD_NAME --timestamps --tail=150\nkubectl -n cks-lab describe pod POD_NAME\nsudo journalctl -u kubelet --since '1 hour ago' --no-pager",
    "check": "kubectl get pods -A --field-selector=status.phase!=Running",
    "tip": "이벤트·로그에는 인증정보나 개인정보가 포함될 수 있어 외부 반출 전 검토가 필요합니다.",
    "docs": "https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/",
    "tags": "journalctl events logging"
  },
  {
    "domain": 6,
    "id": "incident-response",
    "title": "침해 의심 시 1차 대응",
    "desc": "증거 보존을 고려한 관찰·격리·복구 순서를 정리합니다.",
    "goal": "읽기 중심 1차 진단 절차",
    "cmd": "kubectl get nodes -o wide\nkubectl get pods -A -o wide\nkubectl get events -A --sort-by=.lastTimestamp\nkubectl get networkpolicy -A\nkubectl get rolebindings,clusterrolebindings -A",
    "check": "kubectl get --raw /readyz\nkubectl -n kube-system get pods -o wide",
    "tip": "네트워크 격리·Pod 삭제·키 폐기 등 변경 조치는 영향을 검토하고 승인 절차에 따라 시행합니다.",
    "docs": "https://kubernetes.io/docs/concepts/security/overview/",
    "tags": "response containment"
  },
  {
    "domain": 6,
    "id": "runtime-immutability",
    "title": "런타임 무결성 / 불변성",
    "desc": "실행 컨테이너의 파일 변경 가능 범위를 줄이고 로그를 별도로 수집합니다.",
    "goal": "읽기 전용 루트·최소 권한·외부 로그 보관 결합",
    "cmd": "# 읽기전용 파일시스템 사용 여부 조회\nkubectl get pod POD_NAME -n cks-lab -o jsonpath='{range .spec.containers[*]}{.name}{\"=\"}{.securityContext.readOnlyRootFilesystem}{\"\\n\"}{end}'\n# 이상 파일 변경은 전용 EDR/Falco/감사 로그로 조사",
    "check": "kubectl get pod POD_NAME -n cks-lab -o yaml | grep -A8 securityContext",
    "tip": "readOnlyRootFilesystem은 로그 감지·파일 무결성 검증·격리와 다른 보안 계층입니다.",
    "docs": "https://kubernetes.io/docs/tasks/configure-pod-container/security-context/",
    "tags": "immutable forensic"
  }
]);

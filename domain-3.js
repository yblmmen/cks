registerDomain(3, [
  {
    "domain": 3,
    "id": "host-inventory",
    "title": "호스트 OS 공격 표면 진단",
    "desc": "노드 서비스·열린 포트·설치 패키지를 조사합니다.",
    "goal": "실행 중 서비스와 불필요한 노출을 기록",
    "cmd": "sudo ss -lntup\nsudo systemctl --type=service --state=running\nsudo systemctl list-unit-files --state=enabled\nuname -r\ncat /etc/os-release",
    "check": "sudo journalctl -p warning -n 50 --no-pager",
    "tip": "서비스 종료는 컨테이너 런타임, kubelet, CNI 의존 관계를 확인한 뒤 수행합니다.",
    "docs": "https://kubernetes.io/docs/concepts/security/overview/",
    "tags": "host os services"
  },
  {
    "domain": 3,
    "id": "sysctl",
    "title": "커널·sysctl 기준선",
    "desc": "노드와 Pod 네트워크 관련 커널 설정을 검토합니다.",
    "goal": "필수 커널 설정과 허용 가능한 sysctl 범위 확인",
    "cmd": "sysctl net.ipv4.ip_forward\nsysctl net.bridge.bridge-nf-call-iptables\nsysctl kernel.unprivileged_bpf_disabled 2>/dev/null || true\nkubectl get pod -A -o wide",
    "check": "sudo sysctl --system  # 설정을 변경한 경우 신중하게 반영",
    "tip": "잘못된 sysctl 설정은 네트워크 연결을 중단시킬 수 있습니다. 보안 기준을 운영환경·CNI에 맞춰 검증합니다.",
    "docs": "https://kubernetes.io/docs/tasks/administer-cluster/sysctl-cluster/",
    "tags": "sysctl kernel"
  },
  {
    "domain": 3,
    "id": "apparmor",
    "title": "AppArmor 프로파일 적용",
    "desc": "Kubernetes 1.30+에서 지원하는 securityContext 기반 프로파일 지정 방식입니다.",
    "goal": "노드 프로파일 로드 여부 확인과 Pod에 적용",
    "cmd": "sudo aa-status\n# 아래 설정을 Pod spec.securityContext에 추가\nsecurityContext:\n  appArmorProfile:\n    type: RuntimeDefault\n# 사용자 프로파일이 노드에 미리 로드된 경우\n# securityContext:\n#   appArmorProfile:\n#     type: Localhost\n#     localhostProfile: my-profile",
    "check": "sudo cat /sys/kernel/security/apparmor/profiles | head\nkubectl describe pod POD_NAME -n cks-lab",
    "tip": "구형 AppArmor 어노테이션 대신 새 securityContext 필드를 사용합니다. 노드 OS/런타임에 따라 지원이 달라집니다.",
    "docs": "https://kubernetes.io/docs/tutorials/security/apparmor/",
    "tags": "apparmor profile"
  },
  {
    "domain": 3,
    "id": "seccomp",
    "title": "Seccomp 시스템 콜 제한",
    "desc": "RuntimeDefault 또는 노드에 사전 배치된 Localhost 프로파일을 적용합니다.",
    "goal": "컨테이너 syscall 공격 표면 축소",
    "cmd": "apiVersion: v1\nkind: Pod\nmetadata:\n  name: seccomp-demo\n  namespace: cks-lab\nspec:\n  securityContext:\n    seccompProfile:\n      type: RuntimeDefault\n  containers:\n  - name: main\n    image: nginx:stable",
    "check": "kubectl -n cks-lab get pod seccomp-demo -o jsonpath='{.spec.securityContext.seccompProfile.type}'\nkubectl -n cks-lab describe pod seccomp-demo",
    "tip": "RuntimeDefault에서 필요한 시스템 호출이 막히는 애플리케이션이 있다면 별도 분석 후 Localhost 프로파일을 사용합니다.",
    "docs": "https://kubernetes.io/docs/tutorials/security/seccomp/",
    "tags": "seccomp runtime"
  },
  {
    "domain": 3,
    "id": "capabilities",
    "title": "Linux Capabilities 최소화",
    "desc": "root 전체 권한을 주지 않고 Capability를 제거합니다.",
    "goal": "drop ALL, 비특권 컨테이너 구성",
    "cmd": "securityContext:\n  allowPrivilegeEscalation: false\n  capabilities:\n    drop: [\"ALL\"]\n  runAsNonRoot: true\n  runAsUser: 10001",
    "check": "kubectl get pod POD_NAME -o yaml | grep -A8 securityContext",
    "tip": "특정 Capability가 필수인 애플리케이션은 필요한 항목만 제한적으로 추가합니다.",
    "docs": "https://kubernetes.io/docs/tasks/configure-pod-container/security-context/",
    "tags": "capabilities root"
  },
  {
    "domain": 3,
    "id": "runtime-inspect",
    "title": "Container Runtime / CRI 검사",
    "desc": "컨테이너 런타임 및 노드의 보안 구성을 점검합니다.",
    "goal": "containerd, crictl, kubelet 연결 상태 확인",
    "cmd": "sudo crictl info\nsudo crictl pods\nsudo crictl ps -a\nsudo systemctl status containerd --no-pager\nsudo journalctl -u containerd -n 40 --no-pager",
    "check": "sudo crictl images\nkubectl get node -o wide",
    "tip": "crictl의 엔드포인트는 런타임 구성에 따라 지정해야 할 수 있습니다.",
    "docs": "https://kubernetes.io/docs/tasks/debug/debug-cluster/crictl/",
    "tags": "containerd crictl"
  },
  {
    "domain": 3,
    "id": "host-firewall",
    "title": "호스트 방화벽과 파일 권한",
    "desc": "노드의 방화벽 정책 및 Control Plane 보안 파일 권한을 확인합니다.",
    "goal": "기밀 자격증명과 static Pod 경로 보호",
    "cmd": "sudo stat -c '%a %U:%G %n' /etc/kubernetes/admin.conf\nsudo stat -c '%a %U:%G %n' /etc/kubernetes/pki/ca.key\nsudo ls -la /etc/kubernetes/manifests/\nsudo nft list ruleset 2>/dev/null | head -100",
    "check": "sudo find /etc/kubernetes/pki -type f -name '*.key' -exec stat -c '%a %n' {} \\;",
    "tip": "개인 키와 admin.conf는 민감합니다. 파일 내용이나 키를 로그·외부 저장소에 게시하지 마십시오.",
    "docs": "https://kubernetes.io/docs/tasks/administer-cluster/securing-a-cluster/",
    "tags": "file permissions host firewall"
  }
]);

const PRACTICE_LABS = [
  {
    "n": 1,
    "folder": "Question-01 Kubeconfig-Certificate",
    "level": "A",
    "title": "연습용 kubeconfig 읽기",
    "task": "테스트 파일에 있는 컨텍스트 목록과 연습용 인증서 데이터를 구분합니다.",
    "check": "실제 kubeconfig를 바꾸지 않고 연습용 출력 파일 두 개를 확인합니다."
  },
  {
    "n": 2,
    "folder": "Question-02 Falco-Incident",
    "level": "B",
    "title": "Falco 이벤트 분류",
    "task": "Falco와 연습용 nginx·httpd 이벤트가 필요합니다. 이벤트를 워크로드별로 분류합니다.",
    "check": "시간과 컨테이너 정보를 기록하고 대응한 Deployment의 상태를 확인합니다."
  },
  {
    "n": 3,
    "folder": "Question-03 API-Server-Service",
    "level": "A",
    "title": "Service 노출 축소",
    "task": "api-review의 API 프록시를 클러스터 내부에서만 접근하도록 변경합니다.",
    "check": "selector와 포트가 보존되고 NodePort 할당이 사라졌는지 확인합니다."
  },
  {
    "n": 4,
    "folder": "Question-04 Pod-Security-Baseline",
    "level": "A",
    "title": "Baseline 정책 적용",
    "task": "team-red의 기존 Pod와 새 Pod를 정책이 어떻게 다르게 처리하는지 비교합니다.",
    "check": "ReplicaSet 이벤트에서 재생성이 거부된 사유를 찾아 파일에 기록합니다."
  },
  {
    "n": 5,
    "folder": "Question-05 CIS-Kube-Bench",
    "level": "C",
    "title": "CIS 구성 개선",
    "task": "전용 kubeadm 노드와 kube-bench를 준비하고 제어 구성요소와 kubelet의 설정을 점검합니다.",
    "check": "변경 전후 동일한 검사 번호와 결과를 비교합니다."
  },
  {
    "n": 6,
    "folder": "Question-06 Binary-Verification",
    "level": "A",
    "title": "SHA-512로 파일 검증",
    "task": "연습용 파일 네 개를 기준 해시 목록과 비교해 신뢰할 수 있는 파일을 식별합니다.",
    "check": "두 파일만 남고 기준 목록의 두 항목 모두 OK인지 확인합니다."
  },
  {
    "n": 7,
    "folder": "Question-07 Gatekeeper-Registry",
    "level": "B",
    "title": "이미지 레지스트리 정책",
    "task": "Gatekeeper와 기존 constraint, 검사할 워크로드를 준비합니다.",
    "check": "신규 요청의 거부와 기존 리소스의 정책 위반 보고를 각각 확인합니다."
  },
  {
    "n": 8,
    "folder": "Question-08 Dashboard-Hardening",
    "level": "B",
    "title": "Dashboard 접근 보호",
    "task": "테스트 Dashboard의 버전과 인증 방식을 먼저 확인합니다.",
    "check": "내부 서비스 노출, HTTPS, 인증 요구 여부를 각각 검증합니다."
  },
  {
    "n": 9,
    "folder": "Question-09 AppArmor",
    "level": "C",
    "title": "AppArmor 프로파일 연결",
    "task": "AppArmor를 지원하는 노드와 연습용 프로파일을 준비합니다.",
    "check": "지정 노드에서 프로파일을 적용한 Pod가 실행되는지 확인합니다."
  },
  {
    "n": 10,
    "folder": "Question-10 GVisor-RuntimeClass",
    "level": "C",
    "title": "gVisor 런타임 선택",
    "task": "runsc가 등록된 워커와 대상 네임스페이스를 준비합니다.",
    "check": "RuntimeClass의 handler, Pod 배치 노드, 런타임 출력이 일치하는지 확인합니다."
  },
  {
    "n": 11,
    "folder": "Question-11 ETCD-Secret",
    "level": "C",
    "title": "etcd 보안 점검",
    "task": "방어형 연습입니다. 전용 제어 노드에서 etcd 접근에 필요한 인증서 경로와 파일 권한을 점검합니다.",
    "check": "설정과 권한만 기록하고 인증서 키와 Secret 값은 기록하지 않습니다."
  },
  {
    "n": 12,
    "folder": "Question-12 RBAC-Permission-Escape",
    "level": "A",
    "title": "ServiceAccount 최소 권한",
    "task": "방어형 연습입니다. 실습 계정에 부여한 Role과 RoleBinding을 대조합니다.",
    "check": "Secret 읽기 및 불필요한 Pod 생성 권한이 허용되지 않는지 권한 질의로 확인합니다."
  },
  {
    "n": 13,
    "folder": "Question-13 Metadata-NetworkPolicy",
    "level": "A",
    "title": "메타데이터 통신 정책",
    "task": "NetworkPolicy를 집행하는 CNI에서 허용된 Pod와 일반 Pod의 접근 범위를 구분합니다.",
    "check": "동일한 대상에 대한 두 Pod의 연결 결과와 다른 목적지로의 송신을 비교합니다."
  },
  {
    "n": 14,
    "folder": "Question-14 Falco-Syscall",
    "level": "B",
    "title": "Falco 시스템 호출 조사",
    "task": "Falco 이벤트와 team-yellow 연습 워크로드를 준비합니다.",
    "check": "이벤트가 가리키는 Pod의 소유 관계를 확인하고 관련 없는 워크로드가 유지되는지 확인합니다."
  },
  {
    "n": 15,
    "folder": "Question-15 Ingress-TLS",
    "level": "B",
    "title": "Ingress 인증서 적용",
    "task": "Ingress 컨트롤러, 테스트 호스트명, 인증서·키와 기존 경로 두 개를 준비합니다.",
    "check": "HTTPS 인증서와 두 URL 경로의 응답을 확인합니다."
  },
  {
    "n": 16,
    "folder": "Question-16 Dockerfile-Hardening",
    "level": "A",
    "title": "Dockerfile 최소 권한",
    "task": "제공된 연습용 Dockerfile의 사용자와 설치 패키지를 점검합니다.",
    "check": "요구된 사용자와 패키지 조건을 확인합니다. 역사적 이미지 버전은 연습 목적으로만 사용합니다."
  },
  {
    "n": 17,
    "folder": "Question-17 Audit-Policy",
    "level": "C",
    "title": "API 감사 정책",
    "task": "감사 로그가 켜진 테스트 제어 노드에서 정책의 순서와 백업 수를 검토합니다.",
    "check": "새 로그에서 이벤트 유형별 기록 수준을 대조합니다."
  },
  {
    "n": 18,
    "folder": "Question-18 Audit-Investigation",
    "level": "A",
    "title": "감사 로그 기반 대응",
    "task": "샘플 로그에서 지정된 계정이 접근한 리소스만 추려 냅니다.",
    "check": "조치 대상과 그대로 둔 대상을 구분해 기록합니다."
  },
  {
    "n": 19,
    "folder": "Question-19 Immutable-Container",
    "level": "A",
    "title": "읽기 전용 컨테이너",
    "task": "루트 파일시스템은 읽기 전용으로 두고 임시 기록 공간을 별도로 구성합니다.",
    "check": "같은 컨테이너에서 임시 경로 쓰기는 성공하고 루트 파일시스템 쓰기는 거부되는지 확인합니다."
  },
  {
    "n": 20,
    "folder": "Question-20 Kubernetes-Upgrade",
    "level": "C",
    "title": "kubeadm 업그레이드",
    "task": "복구 가능한 전용 제어 노드·워커와 대상 버전의 apt 저장소를 준비합니다.",
    "check": "노드별 버전, Ready 상태와 워크로드 가용성을 확인합니다."
  },
  {
    "n": 21,
    "folder": "Question-21 Trivy-Scan",
    "level": "B",
    "title": "Trivy 이미지 비교",
    "task": "Trivy, 최신 검사 DB, 연습 이미지에 접근 가능한 레지스트리를 준비합니다.",
    "check": "검사 실패와 취약점 미검출을 구분해 이미지별 결과를 기록합니다."
  },
  {
    "n": 22,
    "folder": "Question-22 Static-Analysis",
    "level": "A",
    "title": "정적 파일의 자격 증명 점검",
    "task": "제공된 YAML과 이미지 빌드 파일을 검토해 자격 증명이 직접 기록된 파일을 분류합니다.",
    "check": "값을 복사하지 않고 해당 파일명만 결과로 남깁니다."
  },
  {
    "n": 23,
    "folder": "Question-23 CIS-Controller-Manager",
    "level": "C",
    "title": "컨트롤러 매니저 CIS 점검",
    "task": "kube-bench가 설치된 테스트 제어 노드에서 해당 구성요소를 점검합니다.",
    "check": "수정 후 구성요소의 복구와 같은 검사 항목의 결과를 확인합니다."
  },
  {
    "n": 24,
    "folder": "Question-24 PSA-Restricted",
    "level": "A",
    "title": "Restricted 정책 충족",
    "task": "restricted-workloads의 이벤트를 보고 Deployment의 보안 설정을 수정합니다.",
    "check": "정책 수준을 유지하면서 Deployment가 Available이 되는지 확인합니다."
  },
  {
    "n": 25,
    "folder": "Question-25 Falco-Dev-Mem",
    "level": "B",
    "title": "Falco 장치 접근 경보",
    "task": "테스트 이벤트 또는 제공된 기록을 사용해 지정 네임스페이스의 장치 접근 탐지 규칙을 점검합니다.",
    "check": "관찰 대상 이벤트와 일반 파일 접근을 비교해 오탐 여부를 확인합니다."
  },
  {
    "n": 26,
    "folder": "Question-26 Secure-Kube-API",
    "level": "C",
    "title": "API 서버 보안 설정",
    "task": "복구 가능한 kubeadm 제어 노드에서 익명 인증, 인가, admission 설정을 검토합니다.",
    "check": "API 준비 상태와 기존 관리자 접근이 정상인지 확인합니다."
  },
  {
    "n": 27,
    "folder": "Question-27 Cilium-Ingress-HTTPS",
    "level": "B",
    "title": "Cilium HTTPS Ingress",
    "task": "Cilium Ingress, 테스트 DNS, 인증서, 백엔드 서비스를 먼저 준비합니다.",
    "check": "인증서, HTTPS 응답, HTTP 리디렉션을 각각 검증합니다."
  }
];
const recoveryPlans = {
  "2": [
    "조건부",
    "Falco 설치·규칙·출력 설정을 바꿀 때",
    "기존 Falco 설치 방식, 릴리스 리비전, 설정과 탐지 샘플을 기록합니다.",
    "이전 릴리스·규칙·출력을 복원하고 기존 경보 수집을 확인합니다. 기존 로그 조회와 실습 Deployment만 조정하면 전체 백업은 생략합니다."
  ],
  "3": [
    "노출 경로",
    "실습 NodePort 생성",
    "api-review가 이미 존재하면 원본 준비를 중단합니다. 기존 Service와 할당 포트를 기록합니다.",
    "이번에 생성한 서비스·Deployment 또는 신규 실습 전용 NS만 정리하고 할당한 NodePort가 사라졌는지 확인합니다. 같은 이름의 기존 리소스를 삭제하지 마세요."
  ],
  "5": [
    "전체",
    "CIS 조치로 노드 파일 변경",
    "대상 노드의 kubelet 설정, etcd 경로 소유권·모드, controller-manager 매니페스트를 별도 보관합니다.",
    "변경한 파일과 권한을 기존 값으로 되돌리고 노드 Ready, etcd 상태와 같은 CIS 항목을 확인합니다."
  ],
  "7": [
    "전체",
    "공용 Gatekeeper 정책 변경",
    "기존 Constraint의 spec, 적용 대상, 정상 요청 사례와 위반 목록을 기록합니다.",
    "이전 spec으로 되돌리고 기존 정상 요청의 server-side dry-run과 위반 상태를 비교합니다."
  ],
  "8": [
    "전체",
    "공용 Dashboard 수정",
    "설치 리비전, 서비스 포트·노출 방식, 인증 설정과 Deployment를 보관합니다.",
    "동일 설치 도구로 원래 릴리스·Service 설정을 복원하고 기존 로그인 및 접근 경로를 확인합니다."
  ],
  "9": [
    "전체",
    "노드 AppArmor 프로파일·라벨 변경",
    "해당 워커의 기존 프로파일·모드와 security 라벨의 값 또는 부재를 기록합니다.",
    "테스트 Pod를 제거한 뒤 기존 프로파일 및 라벨을 원복하고 이전 워크로드의 상태를 확인합니다."
  ],
  "10": [
    "전체",
    "RuntimeClass 또는 워커 런타임 변경",
    "대상 워커의 containerd 설정·패키지와 기존 RuntimeClass 유무를 기록합니다.",
    "테스트 Pod를 정리한 뒤 이번에 만든 RuntimeClass만 제거하고 변경한 워커 설정을 복구합니다. 기존 Pod와 CRI 상태를 확인합니다."
  ],
  "14": [
    "조건부",
    "Falco 공용 설정을 변경할 때",
    "기존 탐지 규칙·출력과 실습 Deployment의 replicas를 기록합니다.",
    "공용 설정을 원복하고 실습 Deployment replicas를 되돌립니다. 기존 로그 조회만 할 때는 전체 백업이 필요하지 않습니다."
  ],
  "15": [
    "노출 경로",
    "공유 Ingress의 인증서와 경로",
    "실습 호스트 충돌 여부, 기존 Ingress spec과 인증서 지문, Secret 존재 여부를 기록합니다. 기존 Secret을 바꾸면 보안 저장소에 백업합니다.",
    "기존 경로·TLS 참조·인증서를 복원하거나 새 실습 리소스만 정리한 뒤 기존 호스트의 응답과 인증서 지문을 비교합니다."
  ],
  "17": [
    "전체",
    "API 감사 정책 및 로그 변경",
    "감사 정책·API static Pod 설정을 보관하고 현재 감사 로그를 외부에 먼저 보존합니다.",
    "기존 정책·API 설정을 복원하고 API readyz, 새 감사 이벤트 및 보관한 로그를 확인합니다. 감사 로그 보존본은 복구 세트와 별도로 유지합니다."
  ],
  "20": [
    "전체",
    "마스터·워커 Kubernetes 업그레이드",
    "5대의 패키지·노드 버전·cordon 상태·PVC를 기록하고 전체 이미지 복원 가능 여부를 확인합니다. Rocky에서는 원본 apt 절차를 실행하지 않습니다.",
    "실습 후 5개 노드와 관련 저장소를 동일 기준 시점으로 복원합니다. 패키지 다운그레이드나 etcd 파일 하나로 대체하지 않습니다."
  ],
  "23": [
    "전체",
    "controller-manager static Pod 변경",
    "해당 매니페스트를 감시 디렉터리 밖에 복사하고 기존 실행 상태와 CIS 결과를 보관합니다.",
    "원본 매니페스트 복구 후 controller-manager의 정상 실행, 리더 선출, API 응답을 확인합니다."
  ],
  "25": [
    "전체",
    "공용 Falco 규칙·서비스 변경",
    "이전 규칙 파일·차트 리비전과 정상 이벤트 한 건을 기록합니다.",
    "기존 규칙 세트를 복원해 다시 로드하고 기존 경보가 정상 수집되는지 확인합니다."
  ],
  "26": [
    "전체",
    "kube-apiserver static Pod 변경",
    "제어 노드 콘솔에 접속하고 원본 매니페스트를 /etc/kubernetes/manifests 밖에 보관합니다.",
    "API가 내려갔으면 노드 콘솔에서 기존 매니페스트를 복원합니다. kubelet·컨테이너 로그, API readyz와 기존 관리자 접근을 확인합니다."
  ],
  "27": [
    "노출 경로",
    "Cilium Ingress HTTPS·리디렉션",
    "기존 Ingress spec, TLS 참조, 응답 코드와 Location을 기록합니다. Cilium 공용 설정까지 변경하면 전체 복구 세트를 먼저 만듭니다.",
    "실습 경로와 Secret을 원복한 뒤 기존 호스트와 테스트 호스트의 HTTP·HTTPS 동작을 비교합니다. Cilium 자체를 변경했다면 기존 설치 리비전도 복원합니다."
  ]
};
const practiceCommit = 'ea837aacd179c5c993d97f839dd0ec0f1bdd5d09';
const practiceRepo = 'https://github.com/BradleyDavel/CKS-PREP-2026';
const setupLabs = new Set([1,3,4,6,12,13,16,18,19,22,24]);
const levels = {
  A:'기본 환경 · 로컬 파일 또는 kubectl',
  B:'확장 환경 · 도구와 테스트 대상 필요',
  C:'노드 환경 · 전용 VM 및 관리자 접근'
};
function practiceHome(){
  const groups = Object.entries(levels).map(([level,label])=>{
    const labs=PRACTICE_LABS.filter(l=>l.level===level);
    const links=labs.map(l=>`<a class="course-row" href="#/practice/${l.n}"><strong>Q${String(l.n).padStart(2,'0')} · ${l.title}</strong><small>${recoveryPlans[l.n]?'백업·원복 ('+recoveryPlans[l.n][0]+') · ':''}${l.task}</small></a>`).join('');
    return `<details class="content-card" ${level==='A'?'open':''}><summary><b>${level} · ${label} (${labs.length})</b></summary>${links}</details>`;
  }).join('');
  return `${crumb(['개인 클러스터 실습'])}<div class="page-head"><div><h1>개인 클러스터 실습</h1><p>BradleyDavel / CKS-PREP-2026 · 27개 시나리오</p></div><a class="btn teal" href="#/practice/6">첫 실습 · Q06 시작</a></div>
  <section class="content-card"><h2>내 Rocky Linux 클러스터 · Kubernetes 1.36</h2>
  <p>제어 노드 1대와 워커 4대를 사용하는 구성입니다. 전용 네임스페이스에 이 웹과 최소 권한 실습을 배포합니다. 웹 Pod는 명령을 실행하지 않습니다. 실습은 kubeconfig가 있는 터미널에서 수행하세요.</p>
  <h3>배포 상태 확인</h3>
  ${codeBox('kubectl -n cks-study-rocky get deploy,pod,svc -o wide\nkubectl -n cks-study-rocky get endpointslices -l kubernetes.io/service-name=atlas','Ready 1/1, 워커 배치, 서비스 엔드포인트 확인')}
  <h3>첫 클러스터 실습 · RBAC 허용과 거부</h3><p>cks-reader에는 이 네임스페이스의 Pod 조회 권한만 부여했습니다. 아래 순서의 예상 출력은 yes, no, no입니다. --as 사용에는 계정 가장 권한이 필요합니다. 예상 밖의 yes가 나오면 기존 ClusterRoleBinding을 함께 확인하세요.</p>
  ${codeBox('lab=cks-study-rocky\nsa="system:serviceaccount:$lab:cks-reader"\nkubectl auth can-i list pods --as="$sa" -n "$lab"\nkubectl auth can-i create pods --as="$sa" -n "$lab"\nkubectl auth can-i get secrets --as="$sa" -n "$lab"','권한 확인')}
  <details><summary>기존 클러스터에서 문제 선택하기</summary><p>Q06은 파일만 사용합니다. Q03은 원본이 api-review에 NodePort를 생성하므로 같은 이름의 네임스페이스가 있는지 먼저 확인하세요. Q04·Q12·Q13·Q24의 원본 준비 스크립트는 정해진 이름의 네임스페이스를 삭제하고 다시 만듭니다. 아래 전용 네임스페이스가 원본 스크립트의 범위를 제한하지 않습니다.</p><p>Q13은 정책을 집행하는 CNI가 필요합니다. Q09는 AppArmor 프로파일, Q10은 runsc 워커가 필요합니다. Rocky 버전만으로 설치 여부를 판단할 수 없습니다. 공용 설정을 바꾸는 문제는 카드에 표시된 백업·원복 단계를 따르세요. Q11은 파일 권한 조회 과제입니다.</p></details></section>
  <section class="content-card"><h2>리눅스 서버에서 시작하기</h2>
  <p>웹은 교재로 열고 명령은 연습용 리눅스 서버의 Bash 터미널에서 실행하세요. 웹 서버에 클러스터 자격 증명을 등록할 필요가 없습니다.</p>
  <h3>1. 실습 저장소 준비</h3><p>Git과 Bash가 있는 사용자의 홈 디렉터리에서 최초 한 번 실행합니다. 웹 자료와 동일한 커밋으로 맞춥니다.</p>
  ${codeBox('mkdir -p ~/cks-study\ncd ~/cks-study\ngit clone '+practiceRepo+'.git\ncd CKS-PREP-2026\ngit checkout --detach '+practiceCommit+'\nbash scripts/run-question.sh list','최초 준비')}
  <h3>2. 첫 연습과 클러스터 선택</h3><p>Q06은 로컬 파일만 사용합니다. 다음은 Q03으로 Service 노출 범위를 연습하세요. Q03부터는 실습용 kubeconfig와 클러스터가 필요합니다. 노드 설정 변경 전 해당 문제의 전체 복구 세트를 준비하세요. Q13은 NetworkPolicy를 집행하는 CNI가 필요합니다.</p>
  ${codeBox('kubectl config current-context\nkubectl cluster-info\nkubectl get nodes -o wide','클러스터 실습 전 · 실습 대상 및 Ready 확인')}
  <p>문제별 스크립트는 현재 컨텍스트를 사용하며 일부 네임스페이스를 재생성합니다. 고정된 이름의 기존 네임스페이스가 있는 경우 원본 초기화를 실행하지 마세요. 전용 kubeadm 환경 설치는 <a href="https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/create-cluster-kubeadm/" target="_blank" rel="noopener">클러스터 생성 가이드 ↗</a>에서 확인할 수 있습니다.</p>
  <h3>3. 결과 확인과 반복</h3><p>각 문제에서 준비 명령, 완료 기준, 풀이를 순서대로 확인하세요. 풀이를 여는 명령은 설명을 출력합니다. 결과 파일을 보관하려면 재실행하기 전에 /tmp/cks-prep 아래의 필요한 파일을 개인 학습 폴더에 복사하세요.</p>
  <details><summary>리눅스에서 이 웹을 직접 띄우기</summary><p>ZIP을 내려받은 위치에서 아래 명령을 실행합니다. 로컬 테스트 웹은 루프백에 바인딩합니다.</p>
  ${codeBox('mkdir -p ~/cks-web\nunzip -o cks-atlas-rocky136-recovery.zip -d ~/cks-web\npython3 -m http.server 8080 --bind 127.0.0.1 --directory ~/cks-web','웹 서버 터미널')}
  ${codeBox('ssh -L 18080:127.0.0.1:8080 사용자명@서버주소','내 PC 터미널 · 계정과 주소 변경')}
  <p>내 PC의 브라우저에서 http://127.0.0.1:18080/ 을 엽니다. 실습 명령은 별도 SSH 터미널에서 실행합니다.</p></details></section>
  <h2>환경별 문제 목록</h2>${groups}`;
}
function recoveryStep(number, after){
  const plan=recoveryPlans[number];
  if(!plan)return '';
  const [mode,scope,before,restore]=plan;
  return `<div class="content-card"><h2>${after?'실습 후 · 원복 및 확인':'실습 전 · 백업'} (${mode})</h2><p>${scope}</p><p>${after?restore:before}</p>
  <p>${mode==='전체'?(after?'외부에 실습 결과를 저장한 뒤 5대 노드 전체 세트를 복원하고 위 항목을 대조하세요.':'5대 노드 전체 복구 세트를 먼저 확보하세요.'):mode==='조건부'?'공용 도구 설정을 바꿀 때 전체 절차를 적용합니다.':'대상 리소스와 경로를 기록하세요. 공용 컨트롤러를 변경하면 전체 절차를 적용합니다.'}</p>
  <a href="./recovery.html" target="_blank" rel="noopener">전체 백업·복원 순서</a> · <a href="./recovery.html#q${number}" download="cks-recovery.html">외부 PC에 복구 문서 저장</a></div>`;
}
function practiceDetail(l){
  const local=setupLabs.has(l.n);
  const defensive=l.n===11||l.n===12;
  const cd='cd ~/cks-study/CKS-PREP-2026';
  const folder='"'+l.folder;
  let instructions;
  if(defensive){
    const review=l.n===12?'kubectl -n restricted get role,rolebinding\nkubectl auth can-i get secrets --as=system:serviceaccount:restricted:restricted -n restricted\nkubectl auth can-i create pods --as=system:serviceaccount:restricted:restricted -n restricted':'sudo stat /etc/kubernetes/pki/etcd/server.key\nsudo stat /etc/kubernetes/pki/apiserver-etcd-client.key';
    instructions='<p>이 항목은 포털에서 권한 점검 과제로 구성했습니다. Q12는 실습 계정과 바인딩을 먼저 준비하고, impersonation이 허용된 실습 관리자 계정에서 확인하세요. Q11은 kubeadm 제어 노드에서 확인하세요.</p>'+codeBox(review,'방어 점검');
  }else{
    const commands=local?'bash scripts/run-question.sh '+l.n:'bash '+folder+'/Questions.bash"';
    instructions=codeBox(cd+'\n'+commands,local?'시나리오 준비 후 문제 표시':'사전 구성 완료 후 문제 확인')+
      '<details><summary>풀이 및 원본 검증 방법 보기</summary>'+codeBox(cd+'\nbash '+folder+'/SolutionNotes.bash"','풀이 출력')+'</details>';
  }
  if(l.n===6){
    instructions+='<details><summary>첫 실습 따라 하기 · 파일을 비교하고 정리하기</summary><p>실습용 바이너리 디렉터리에서 전체 파일명과 신뢰 목록의 파일명을 대조합니다. 아래 두 파일이 목록에 없는지 확인한 뒤 실습 디렉터리에서만 정리하세요.</p>'+
      codeBox('cd /tmp/cks-prep/q06/binaries && ls -1 && cat ../verified.sha512','파일 목록 비교')+
      codeBox('cd /tmp/cks-prep/q06/binaries && rm -i -- kube-controller-manager kubelet','실습용 파일 두 개 각각 확인 후 제거')+'</details>';
  }
  const verify=l.n===6?codeBox('cd /tmp/cks-prep/q06/binaries\nsha512sum -c ../verified.sha512\nls -1','완료 확인 · OK 두 줄, 남은 파일 두 개'):l.n===3?codeBox("kubectl -n api-review get svc kubernetes-api -o yaml",'Service의 type, ports, selector 확인'):'';
  return `${crumb(['개인 클러스터 실습','Q'+l.n])}<div class="page-head"><div><span class="pill">Level ${l.level} · Q${String(l.n).padStart(2,'0')}</span><h1>${l.title}</h1><p>${l.task}</p></div><a class="btn" href="#/practice/start">실습 목록</a></div>
  <section class="content-card"><h2>실습 환경</h2><p>${levels[l.level]} · ${defensive?'포털의 방어 점검 과제':local?'준비 스크립트가 실습 파일 또는 리소스를 생성합니다.':'원본 준비 스크립트는 안내만 출력합니다. 도구와 테스트 리소스를 직접 준비해야 합니다.'}</p>
  ${[4,13,24].includes(l.n)?'<p>동일한 연습 네임스페이스가 있으면 준비 과정에서 삭제 후 다시 생성합니다. 재시도 시 기존 네임스페이스 삭제가 끝났는지 확인하세요.</p>':''}
  ${recoveryStep(l.n,false)}<h2>서버에서 연습</h2>${instructions}<h2>완료 기준</h2><p>${l.check}</p>${verify}${recoveryStep(l.n,true)}
  <a href="${practiceRepo}/blob/${practiceCommit}/ENVIRONMENTS.md" target="_blank" rel="noopener">원본 환경 안내 ↗</a></section>`;
}
window.renderPractice = key => key==='start'?practiceHome():practiceDetail(PRACTICE_LABS.find(l=>String(l.n)===key));

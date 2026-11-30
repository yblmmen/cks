const LESSONS=[
  {
    "id": "lab-setup",
    "domain": 1,
    "title": "실습 환경과 컨텍스트 점검",
    "desc": "Control Plane/Worker 노드 상태와 권한을 먼저 확인합니다.",
    "tags": "context kubeadm"
  },
  {
    "id": "cis-benchmark",
    "domain": 1,
    "title": "CIS Benchmark / kube-bench",
    "desc": "보안 점검 도구가 보고한 항목을 이해하고 변경 전후를 검증합니다.",
    "tags": "benchmark kube-bench"
  },
  {
    "id": "networkpolicy",
    "domain": 1,
    "title": "NetworkPolicy 기본 차단",
    "desc": "기본 거부 정책으로 네임스페이스 내 파드의 인바운드·아웃바운드 접근을 제한합니다.",
    "tags": "netpol deny ingress egress"
  },
  {
    "id": "dns-egress",
    "domain": 1,
    "title": "DNS Egress만 허용",
    "desc": "DNS를 유지하면서 다른 외부 통신은 차단하는 정책을 실습합니다.",
    "tags": "dns coredns egress"
  },
  {
    "id": "ingress-tls",
    "domain": 1,
    "title": "Ingress HTTPS / TLS Secret",
    "desc": "인증서 Secret을 생성하고 Ingress에 TLS 설정을 적용합니다.",
    "tags": "ingress tls secret"
  },
  {
    "id": "apiserver-ports",
    "domain": 1,
    "title": "Control Plane 포트와 노출 점검",
    "desc": "API Server, etcd, kubelet 등 핵심 포트의 리스닝 현황을 확인합니다.",
    "tags": "firewall ports API etcd"
  },
  {
    "id": "cilium",
    "domain": 1,
    "title": "Cilium 네트워크 정책",
    "desc": "Cilium이 배포된 환경에 한해 L3/L4 및 FQDN 정책을 다룹니다.",
    "tags": "cilium fqdn l3 l4"
  },
  {
    "id": "rbac-role",
    "domain": 2,
    "title": "RBAC 최소 권한 Role",
    "desc": "Role은 네임스페이스 범위의 리소스 권한을 정의합니다.",
    "tags": "rbac role authorization"
  },
  {
    "id": "rbac-binding",
    "domain": 2,
    "title": "RoleBinding / 권한 검증",
    "desc": "ServiceAccount에 네임스페이스 범위 권한을 연결합니다.",
    "tags": "rbac binding can-i"
  },
  {
    "id": "serviceaccount",
    "domain": 2,
    "title": "ServiceAccount 토큰 자동 마운트 통제",
    "desc": "API 토큰이 필요하지 않은 워크로드에 자동 마운트를 비활성화합니다.",
    "tags": "sa token automount"
  },
  {
    "id": "tokenrequest",
    "domain": 2,
    "title": "단기 ServiceAccount 토큰",
    "desc": "장기 Secret 토큰 대신 만료 시간이 있는 토큰을 발급합니다.",
    "tags": "short-lived tokens"
  },
  {
    "id": "kubelet-hardening",
    "domain": 2,
    "title": "kubelet 인증·인가",
    "desc": "kubelet의 익명 접근 및 Webhook 인증 구성을 점검합니다.",
    "tags": "kubelet webhook anonymous"
  },
  {
    "id": "upgrade",
    "domain": 2,
    "title": "kubeadm 업그레이드 계획",
    "desc": "kubeadm upgrade plan과 노드별 drain 절차를 학습합니다.",
    "tags": "kubeadm version upgrade drain"
  },
  {
    "id": "etcd-snapshot",
    "domain": 2,
    "title": "etcd 스냅샷 백업",
    "desc": "kubeadm 기반 stacked etcd의 데이터를 안전하게 백업합니다.",
    "tags": "etcdctl etcdutl backup"
  },
  {
    "id": "etcd-restore",
    "domain": 2,
    "title": "etcd 장애 복구 실습",
    "desc": "스냅샷을 새 데이터 디렉터리로 복원한 뒤 etcd 마운트 경로를 전환하는 흐름입니다.",
    "tags": "etcd restore recovery"
  },
  {
    "id": "host-inventory",
    "domain": 3,
    "title": "호스트 OS 공격 표면 진단",
    "desc": "노드 서비스·열린 포트·설치 패키지를 조사합니다.",
    "tags": "host os services"
  },
  {
    "id": "sysctl",
    "domain": 3,
    "title": "커널·sysctl 기준선",
    "desc": "노드와 Pod 네트워크 관련 커널 설정을 검토합니다.",
    "tags": "sysctl kernel"
  },
  {
    "id": "apparmor",
    "domain": 3,
    "title": "AppArmor 프로파일 적용",
    "desc": "Kubernetes 1.30+에서 지원하는 securityContext 기반 프로파일 지정 방식입니다.",
    "tags": "apparmor profile"
  },
  {
    "id": "seccomp",
    "domain": 3,
    "title": "Seccomp 시스템 콜 제한",
    "desc": "RuntimeDefault 또는 노드에 사전 배치된 Localhost 프로파일을 적용합니다.",
    "tags": "seccomp runtime"
  },
  {
    "id": "capabilities",
    "domain": 3,
    "title": "Linux Capabilities 최소화",
    "desc": "root 전체 권한을 주지 않고 Capability를 제거합니다.",
    "tags": "capabilities root"
  },
  {
    "id": "runtime-inspect",
    "domain": 3,
    "title": "Container Runtime / CRI 검사",
    "desc": "컨테이너 런타임 및 노드의 보안 구성을 점검합니다.",
    "tags": "containerd crictl"
  },
  {
    "id": "host-firewall",
    "domain": 3,
    "title": "호스트 방화벽과 파일 권한",
    "desc": "노드의 방화벽 정책 및 Control Plane 보안 파일 권한을 확인합니다.",
    "tags": "file permissions host firewall"
  },
  {
    "id": "pod-security",
    "domain": 4,
    "title": "Pod Security Admission (PSA)",
    "desc": "Namespace 라벨로 baseline/restricted 정책을 적용합니다.",
    "tags": "psa pss restricted"
  },
  {
    "id": "securitycontext",
    "domain": 4,
    "title": "Pod / Container SecurityContext",
    "desc": "Pod 수준 UID/GID와 Container 수준의 권한 상승 방지를 함께 설정합니다.",
    "tags": "runAsNonRoot privilege"
  },
  {
    "id": "readonly-root",
    "domain": 4,
    "title": "읽기 전용 루트 파일시스템",
    "desc": "애플리케이션의 파일 변조를 줄이고 쓰기가 필요한 위치만 별도 볼륨으로 제공합니다.",
    "tags": "readOnlyRootFilesystem immutable"
  },
  {
    "id": "secrets",
    "domain": 4,
    "title": "Secrets / Projected Volume",
    "desc": "Secret을 컨테이너 환경변수보다 볼륨으로 제공하는 방법을 검토합니다.",
    "tags": "secret projected volume"
  },
  {
    "id": "encryption-at-rest",
    "domain": 4,
    "title": "etcd 암호화 설정 개념",
    "desc": "Secret 리소스가 etcd에 저장될 때 EncryptionConfiguration으로 암호화할 수 있습니다.",
    "tags": "encryption at rest"
  },
  {
    "id": "runtimeclass",
    "domain": 4,
    "title": "RuntimeClass / Sandbox",
    "desc": "런타임 샌드박스가 설치된 클러스터에서 RuntimeClass를 선택합니다.",
    "tags": "gvisor kata runtimeclass"
  },
  {
    "id": "admission",
    "domain": 4,
    "title": "Admission Policy / Webhook",
    "desc": "API 객체 저장 전에 유효성 검증 정책을 적용하는 방법을 학습합니다.",
    "tags": "admission CEL webhook"
  },
  {
    "id": "image-inventory",
    "domain": 5,
    "title": "이미지 / 태그 인벤토리",
    "desc": "실행 중인 컨테이너 이미지와 사용 태그를 수집합니다.",
    "tags": "registry tag digest"
  },
  {
    "id": "trivy",
    "domain": 5,
    "title": "Trivy 이미지 취약점 점검",
    "desc": "이미지 내 OS 패키지와 종속성 취약점을 스캔합니다.",
    "tags": "trivy cve scanner"
  },
  {
    "id": "sbom",
    "domain": 5,
    "title": "CycloneDX SBOM 생성",
    "desc": "이미지 소프트웨어 구성 요소를 목록화해 추적합니다.",
    "tags": "sbom cyclonedx"
  },
  {
    "id": "dockerfile",
    "domain": 5,
    "title": "Dockerfile 최소 권한 및 다단계 빌드",
    "desc": "경량 런타임 이미지와 비root 사용자 적용으로 공격 표면을 줄입니다.",
    "tags": "dockerfile multi-stage nonroot"
  },
  {
    "id": "checkov",
    "domain": 5,
    "title": "Checkov IaC 정적 분석",
    "desc": "Kubernetes 매니페스트에 보안 오설정이 있는지 배포 전에 확인합니다.",
    "tags": "checkov misconfiguration IaC"
  },
  {
    "id": "digest",
    "domain": 5,
    "title": "이미지 Digest 고정",
    "desc": "동일 태그의 내용 변경에 따른 공급망 위험을 낮춥니다.",
    "tags": "sha256 digest pinning"
  },
  {
    "id": "cosign",
    "domain": 5,
    "title": "이미지 서명 검증 개념",
    "desc": "서명된 이미지 출처를 확인하는 공급망 통제를 살펴봅니다.",
    "tags": "sigstore cosign signature"
  },
  {
    "id": "audit-policy",
    "domain": 6,
    "title": "API Server Audit Policy",
    "desc": "관리자 요청의 감사 수준과 수집 범위를 설정합니다.",
    "tags": "audit policy apiserver"
  },
  {
    "id": "audit-manifest",
    "domain": 6,
    "title": "API Server 감사 로그 활성화 검증",
    "desc": "static Pod 구성에서 감사 정책 파일·로그 경로가 올바르게 마운트됐는지 확인합니다.",
    "tags": "audit logs staticpod"
  },
  {
    "id": "falco",
    "domain": 6,
    "title": "Falco 런타임 위협 탐지",
    "desc": "프로세스 실행·민감 파일 접근 등 런타임 행동을 모니터링합니다.",
    "tags": "falco runtime detection"
  },
  {
    "id": "falco-rule",
    "domain": 6,
    "title": "Falco 사용자 탐지 규칙",
    "desc": "컨테이너 내 셸 실행을 감시하는 학습용 규칙 예시입니다.",
    "tags": "falco rules"
  },
  {
    "id": "container-investigation",
    "domain": 6,
    "title": "crictl 컨테이너 포렌식",
    "desc": "노드 관점에서 컨테이너와 파드의 상태를 조사합니다.",
    "tags": "forensic crictl container"
  },
  {
    "id": "events",
    "domain": 6,
    "title": "이벤트·로그 수집",
    "desc": "이상 징후를 클러스터 이벤트·파드 로그·노드 로그로 교차 확인합니다.",
    "tags": "journalctl events logging"
  },
  {
    "id": "incident-response",
    "domain": 6,
    "title": "침해 의심 시 1차 대응",
    "desc": "증거 보존을 고려한 관찰·격리·복구 순서를 정리합니다.",
    "tags": "response containment"
  },
  {
    "id": "runtime-immutability",
    "domain": 6,
    "title": "런타임 무결성 / 불변성",
    "desc": "실행 컨테이너의 파일 변경 가능 범위를 줄이고 로그를 별도로 수집합니다.",
    "tags": "immutable forensic"
  }
];
const REPO='zealvora/certified-kubernetes-security-specialist';
const REPO_URL='https://github.com/'+REPO;
const API='https://api.github.com/repos/'+REPO+'/git/trees/main?recursive=1';
const RAW='https://raw.githubusercontent.com/'+REPO+'/main/';
const DOMAINS=[
 {id:1,title:'Cluster Setup',kr:'클러스터 구축 보안',weight:15,dir:'domain-1-cluster-setup',desc:'CIS·네트워크·Ingress·Control Plane 경계 보호'},
 {id:2,title:'Cluster Hardening',kr:'클러스터 강화',weight:15,dir:'domain-2-cluster-hardening',desc:'RBAC·ServiceAccount·kubelet·업그레이드·etcd'},
 {id:3,title:'System Hardening',kr:'시스템 강화',weight:10,dir:'domain-4-system-hardening',desc:'호스트 OS·AppArmor·Seccomp·Capabilities'},
 {id:4,title:'Minimize Microservice Vulnerabilities',kr:'마이크로서비스 취약점 최소화',weight:20,dir:'domain-3-minimize-microservice-vulnerability',desc:'Pod Security·SecurityContext·Secret·격리 정책'},
 {id:5,title:'Supply Chain Security',kr:'공급망 보안',weight:20,dir:'domain-5-supply-chain-security',desc:'이미지·SBOM·취약점 분석·서명·배포 승인'},
 {id:6,title:'Monitoring, Logging & Runtime Security',kr:'모니터링과 런타임 보안',weight:20,dir:'domain-6-monitor-log-runtimesec',desc:'Audit·Falco·로그 조사·사고 대응'}
];
const $=id=>document.getElementById(id);
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const escapeAttr=escapeHtml;
const encodePath=p=>p.split('/').map(encodeURIComponent).join('/');
const sourceUrl=p=>REPO_URL+'/blob/main/'+encodePath(p);
const safeUrl=u=>/^https?:\/\//i.test(u)?u:'#';
function getSaved(){try{return JSON.parse(localStorage.getItem('cks-atlas-progress')||'{}')}catch(e){return {}}}
let completed=getSaved();let tree=[],current='overview',query='',repoState='idle',repoError='',renderRaw=false;
let repoRawCache=new Map(),activeRepoController=null,repoSource='github';
let activeDomain=null; // null: 여섯 도메인만 표시, 숫자: 해당 도메인의 하위 메뉴 표시
const countDone=(d)=>LESSONS.filter(l=>(!d||l.domain===d)&&completed[l.id]).length;
function toast(s){const el=$('toast');el.textContent=s;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2300)}
function copyText(str){if(navigator.clipboard?.writeText){navigator.clipboard.writeText(str).then(()=>toast('클립보드에 복사했습니다')).catch(()=>fallbackCopy(str))}else fallbackCopy(str)}
function fallbackCopy(str){let t=document.createElement('textarea');t.value=str;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');toast('복사했습니다')}catch(e){toast('이 브라우저에서 복사가 지원되지 않습니다')}t.remove()}
function setDone(id){completed[id]=!completed[id];try{localStorage.setItem('cks-atlas-progress',JSON.stringify(completed))}catch(e){}renderMain();renderSidebar()}
function setTheme(){let v=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=v;try{localStorage.setItem('cks-atlas-theme',v)}catch(e){}$('themeBtn').textContent=v==='dark'?'☀':'☾'}
try{document.documentElement.dataset.theme=localStorage.getItem('cks-atlas-theme')||'light'}catch(e){document.documentElement.dataset.theme='light'}
function fileIcon(path){if(/\.md$/i.test(path))return '▤';if(/\.ya?ml$/i.test(path))return '◈';if(/\.sh$/i.test(path))return '⌘';return '◻'}
function matchLesson(l,q){return [l.title,l.desc,l.goal,l.cmd,l.tags,DOMAINS[l.domain-1].title].join(' ').toLowerCase().includes(q)}
function matchingFiles(q){return tree.filter(f=>f.type==='blob'&&f.path.toLowerCase().includes(q))}
function createTreeFromPaths(paths,prefix=''){let root={folders:{},files:[]};for(const path of paths){let rest=prefix?path.slice(prefix.length):path;let parts=rest.split('/').filter(Boolean);let node=root;for(let i=0;i<parts.length-1;i++){node=node.folders[parts[i]]??={folders:{},files:[]}}node.files.push({name:parts.at(-1),path})}return root}
function currentFileInTree(node){const path=current.startsWith('file:')?current.slice(5):'';return !!path&&(node.files.some(f=>f.path===path)||Object.values(node.folders).some(currentFileInTree))}
function createSourceNodes(node){const frag=document.createDocumentFragment();for(const key of Object.keys(node.folders).sort((a,b)=>a.localeCompare(b))){let d=document.createElement('details');d.className='source-domain tree-folder';d.open=current.startsWith('file:')&&currentFileInTree(node.folders[key]);let sm=document.createElement('summary');sm.textContent='📁 '+key;d.appendChild(sm);d.appendChild(createSourceNodes(node.folders[key]));frag.appendChild(d)}for(const item of node.files.sort((a,b)=>a.name.localeCompare(b.name))){let b=document.createElement('button');b.className='source-file'+(current==='file:'+item.path?' selected':'');b.title=item.path;let ico=document.createElement('span');ico.textContent=fileIcon(item.path);let name=document.createElement('span');name.className='file-name';name.textContent=item.name;b.append(ico,name);b.addEventListener('click',()=>go('file:'+item.path));frag.appendChild(b)}return frag}
function renderSidebar(){
 const root=$('sideContent');root.innerHTML='';
 const head=document.createElement('div');
 head.innerHTML=`<p class="side-kicker">NAVIGATION</p><button class="nav-item ${current==='overview'?'selected':''}" type="button"><span>◫</span> 전체 개요 <span style="margin-left:auto;font-size:10px;color:var(--muted)">HOME</span></button><div class="side-separator"></div><p class="side-kicker">CKS DOMAINS · 06</p>`;
 root.appendChild(head);
 const practice=document.createElement('a');
 practice.className='nav-item'+(current.startsWith('practice:')?' selected':'');
 practice.href='#/practice/start';practice.textContent='▤  개인 클러스터 실습';
 head.querySelector('.side-separator').before(practice);
 head.querySelector('button').onclick=()=>go('overview');
 const menu=document.createElement('div');menu.className='domain-accordion';root.appendChild(menu);
 for(const d of DOMAINS){
  const allLessons=LESSONS.filter(l=>l.domain===d.id);
  const items=allLessons.filter(l=>!query||matchLesson(l,query));
  const fs=repoState==='ready' ? tree.filter(f=>f.type==='blob'&&f.path.startsWith(d.dir+'/')&&(!query||f.path.toLowerCase().includes(query))) : [];
  const expanded=activeDomain===d.id;
  const group=document.createElement('div');group.className='domain-group';
  const tab=document.createElement('button');tab.type='button';tab.className='domain-tab';
  tab.setAttribute('aria-expanded',String(expanded));tab.setAttribute('aria-controls','domain-panel-'+d.id);
  tab.setAttribute('aria-label',`Domain ${d.id} ${d.kr} 하위 메뉴 ${expanded?'접기':'펼치기'}`);
  tab.innerHTML=`<span class="domain-tab-arrow" aria-hidden="true">▸</span><span class="domain-tab-badge">0${d.id}</span><span class="domain-tab-label"><strong>Domain ${d.id}</strong><small>${escapeHtml(d.kr)}</small></span><span class="domain-tab-counter">${countDone(d.id)}/${allLessons.length}</span>`;
  tab.onclick=()=>{if(expanded && current==='domain:'+d.id){activeDomain=null;renderSidebar()}else go('domain:'+d.id)};
  group.appendChild(tab);
  const panel=document.createElement('div');panel.id='domain-panel-'+d.id;panel.className='domain-children';panel.hidden=!expanded;
  if(expanded){
   const label=document.createElement('div');label.className='domain-subtitle';label.textContent=`실습 노트 · ${items.length}개`;panel.appendChild(label);
   if(items.length){
    for(const l of items){
     const btn=document.createElement('button');btn.type='button';
     btn.className='nav-item'+(current==='lesson:'+l.id?' selected':'');
     btn.innerHTML=`<span class="num">${completed[l.id]?'✓':String(allLessons.indexOf(l)+1).padStart(2,'0')}</span><span>${escapeHtml(l.title)}</span>`;
     btn.onclick=()=>go('lesson:'+l.id);panel.appendChild(btn);
    }
   }else if(query){const no=document.createElement('div');no.className='empty';no.textContent='일치하는 실습이 없습니다.';panel.appendChild(no)}
   const courses=document.createElement('div');
   courses.className='domain-subtitle'; courses.textContent='스쿨오브웹 강의'; panel.appendChild(courses);
   for(const c of coursesFor(d.id)){
     const link=document.createElement('a'); link.className='nav-item'; link.href='#/course/'+c.n;
     link.textContent=c.n+'강 · '+c.name; panel.appendChild(link);
   }
   const sources=document.createElement('details');sources.className='domain-source';
   sources.open=current.startsWith('file:'+d.dir+'/');
   const summary=document.createElement('summary');
   summary.textContent=repoState==='ready'?`GitHub 원본 파일 · ${fs.length}개`:repoState==='loading'?'GitHub 원본 파일 · 불러오는 중':'GitHub 원본 파일 · 연결 확인';
   sources.appendChild(summary);
   if(repoState==='ready'){
    if(fs.length)sources.appendChild(createSourceNodes(createTreeFromPaths(fs.map(f=>f.path),d.dir+'/')));
    else {const no=document.createElement('div');no.className='empty';no.textContent=query?'일치하는 원본 파일이 없습니다.':'이 도메인의 원본 파일이 없습니다.';sources.appendChild(no)}
   }else{const no=document.createElement('div');no.className='empty';no.textContent=repoState==='loading'?'동기화가 끝나면 파일 목록이 표시됩니다.':'상단 GitHub 동기화 또는 로컬 폴더를 이용해 주세요.';sources.appendChild(no)}
   panel.appendChild(sources);
  }
  group.appendChild(panel);menu.appendChild(group);
 }
 const status=document.createElement('div');status.className='sidebar-foot sidebar-hint';
 if(repoState==='ready'){
  const total=tree.filter(f=>f.type==='blob').length;
  status.innerHTML=`<span class="status-dot ok"></span> ${repoSource==='local'?'로컬':'GitHub'} 원본 ${total}개 파일 색인 완료<br><span class="small">도메인 탭을 열면 실습 목록과 원본 파일을 탐색할 수 있습니다.</span>`;
 }else if(repoState==='loading'){
  status.innerHTML='<span class="status-dot"></span> GitHub 원본 목록을 불러오는 중…';
 }else if(repoState==='idle'){
  status.textContent='원본 파일은 상단 GitHub 동기화에서 불러옵니다.';
 }else{
  status.innerHTML='<span class="status-dot bad"></span> GitHub 연결 실패 · 오프라인 실습은 계속 사용 가능';
 }
 root.appendChild(status);
 const foot=document.createElement('div');foot.className='sidebar-foot';
 foot.textContent='💡 Domain 1~6에서 원하는 탭을 클릭하세요. Ctrl + K 검색 · 학습 완료 기록은 브라우저에 저장됩니다.';
 root.appendChild(foot);
}
function crumb(parts){return `<div class="crumb"><button data-go="overview">홈</button>${parts.map(p=>' <span>›</span> <span>'+escapeHtml(p)+'</span>').join('')}</div>`}
function codeBox(s,title='실습 명령 / 설정 예시'){if(!s)return '';const id='code'+Math.random().toString(36).slice(2);window.__codes??={};window.__codes[id]=s;return `<div class="code-head"><span>⌘ &nbsp;${escapeHtml(title)}</span><button class="copy-btn" data-copy="${id}">복사</button></div><pre class="code-box"><code>${escapeHtml(s)}</code></pre>`}
function renderOverview(){let total=countDone();let fileCount=tree.filter(x=>x.type==='blob').length;let stats=`<div class="metrics"><div class="metric"><p class="label">CKS 시험 도메인</p><div class="value">06</div><div class="sub">CNCF 공식 커리큘럼</div></div><div class="metric"><p class="label">오프라인 한국어 학습</p><div class="value">${LESSONS.length}</div><div class="sub">실습·검증·주의사항</div></div><div class="metric"><p class="label">GitHub 원본 파일</p><div class="value">${repoState==='ready'?fileCount:'—'}</div><div class="sub">${repoState==='ready'?(repoSource==='local'?'로컬 폴더 선택 완료':'실시간 목록 동기화'):repoState==='loading'?'연결 중':'네트워크 연결 필요'}</div></div><div class="metric"><p class="label">완료한 실습</p><div class="value">${total}<span style="font-size:12px;color:var(--muted)"> / ${LESSONS.length}</span></div><div class="sub">${Math.round(total/LESSONS.length*100)}% 진행</div></div></div>`;
 const cards=DOMAINS.map(d=>{let labs=LESSONS.filter(l=>l.domain===d.id);let n=countDone(d.id);return `<div class="domain-card" data-domain="${d.id}" role="button" tabindex="0"><div class="top"><span class="index">0${d.id}</span><span class="weight">출제 비중 ${d.weight}%</span></div><h3>${escapeHtml(d.title)}</h3><p>${escapeHtml(d.desc)}</p><div class="progress-line"><span style="width:${n/labs.length*100}%"></span></div><div class="bottom"><span>${n}/${labs.length} 완료</span><span>${escapeHtml(d.kr)} →</span></div></div>`}).join('');
 return `${crumb(['전체 개요'])}<div class="hero"><div class="hero-content"><p class="eyebrow">CERTIFIED KUBERNETES SECURITY SPECIALIST</p><h1>보안을 이해하고,<br>직접 검증하는 실습 가이드</h1><p>도메인을 선택하면 기존 실습 노트와 스쿨오브웹 강의를 함께 볼 수 있습니다. 실습 명령과 검증 결과는 각 노트에서 확인하세요.</p><div class="hero-buttons"><button class="btn teal" data-go="lesson:${LESSONS[0].id}">실습 시작하기 ↗</button><button class="btn outline-light" data-import>▣ 로컬 원본 불러오기</button><button class="btn outline-light" data-scroll="domains">도메인 살펴보기 ↓</button></div></div><div class="hero-graphic" aria-hidden="true">⬡</div></div>${stats}<div id="domains" class="section-title"><div><h2>6개 시험 도메인</h2><p>기존 실습 노트 44개 · 스쿨오브웹 연계 강의 20개</p></div><span class="pill">공식 비중 합계 100%</span></div><div class="domain-grid">${cards}</div><div class="notice"><span class="emoji">ⓘ</span><div><b>원본 콘텐츠와 학습 노트를 구분했습니다.</b> 이 포털의 한국어 해설·예제는 별도 제작된 학습 내용이며, GitHub 원문은 온라인에서 개별 요청 시 표시하며, 저장소를 내려받은 뒤 「로컬 원본 불러오기」로 폴더를 선택하면 원문도 오프라인에서 열람할 수 있습니다. 「GitHub 동기화」는 온라인 목록을 갱신합니다.</div></div><div class="overview-bottom"><div class="info-card"><h3>📚 최신 가이드에서 달라진 부분</h3><p>Domain 3은 System Hardening(10%), Domain 4는 Microservice Vulnerabilities(20%)입니다. 원 저장소의 물리 폴더는 <code>domain-3-minimize-...</code>와 <code>domain-4-system-...</code> 순서이므로 사이드바의 학습 범주와 파일 폴더를 정확하게 대응시켰습니다.</p><p>AppArmor는 <code>securityContext.appArmorProfile</code>을, etcd 복원은 <code>etcdutl</code>을 우선 안내합니다.</p></div><div class="info-card"><h3>🎓 강의 자료</h3><p>CKS 시험 준비에 활용할 수 있는 외부 강의와 영상 자료입니다.</p><ul class="lecture-list"><li><a href="https://learn.kodekloud.com/learn/courses/certified-kubernetes-security-specialist-cks?refererPath=%2Flearning-paths%2Fkubestronaut&amp;refererTitle=Kubestronaut" target="_blank" rel="noopener noreferrer">KodeKloud · Certified Kubernetes Security Specialist (CKS) ↗</a><span class="lecture-desc">온라인 CKS 강의 과정</span></li><li><a href="https://www.youtube.com/watch?v=d9xfB5qaOfg&amp;t=6" target="_blank" rel="noopener noreferrer">YouTube · CKS 강의 영상 ↗</a><span class="lecture-desc">개별 영상 보기 · 6초 지점부터</span></li><li><a href="https://www.youtube.com/playlist?list=PLdyzeqlOPPmDSamNwyzWqY1ELgNVhCQXu" target="_blank" rel="noopener noreferrer">YouTube · CKS 강의 재생목록 ↗</a><span class="lecture-desc">연속 강의 영상 목록</span></li></ul></div><div class="info-card"><h3>🌐 참고 자료</h3><p><a href="${REPO_URL}" target="_blank" rel="noopener">Zeal Vora CKS 원본 저장소 ↗</a></p><p><a href="https://github.com/cncf/curriculum/blob/master/cks/README.md" target="_blank" rel="noopener">CNCF CKS 커리큘럼 ↗</a></p><p><a href="https://kubernetes.io/docs/concepts/security/overview/" target="_blank" rel="noopener">Kubernetes 보안 공식 문서 ↗</a></p></div></div>`}
function renderLesson(l){const d=DOMAINS[l.domain-1];const labs=LESSONS.filter(x=>x.domain===l.domain),index=labs.indexOf(l);return `${crumb(['Domain '+d.id,d.title,l.title])}<div class="page-head"><div><span class="pill">Domain ${d.id} · ${d.weight}%</span><h1>${escapeHtml(l.title)}</h1><p>${escapeHtml(l.desc)}</p></div><div class="page-actions"><button class="btn ${completed[l.id]?'teal':''}" data-done="${escapeAttr(l.id)}">${completed[l.id]?'✓ 학습 완료':'□ 완료 표시'}</button><button class="btn" data-print>⎙ 인쇄</button></div></div><div class="lesson-layout"><div class="reading"><div class="content-card"><h2>01 · 실습 목표</h2><p>${escapeHtml(l.goal)}</p><div class="callout">운영환경이 아닌 별도 Kubernetes 테스트 클러스터에서 수행하십시오. 모든 예시는 클러스터 버전·CNI·OS·런타임 환경에 따라 조정이 필요합니다.</div></div><div class="content-card"><h2>02 · 명령어 및 매니페스트</h2><p>설명용 예시입니다. 일부 예시는 CLI 명령과 YAML 구문을 같이 포함하므로 파일을 구분하여 실행해야 합니다.</p>${codeBox(l.cmd)}</div><div class="content-card"><h2>03 · 검증 및 결과 확인</h2><p>명령 실행 후 리소스 상태와 권한·접근 동작을 비교합니다.</p>${codeBox(l.check,'검증 명령')}</div><div class="content-card"><h2>04 · 유의사항 / 장애 예방</h2><div class="callout warning">${escapeHtml(l.tip)}</div><h3>참고 문서</h3><a class="small-link" href="${escapeAttr(safeUrl(l.docs))}" target="_blank" rel="noopener noreferrer">공식 문서·도구 프로젝트 열기 ↗</a><a class="small-link" href="${REPO_URL}/tree/main/${encodePath(d.dir)}" target="_blank" rel="noopener noreferrer">GitHub 원본 Domain ${d.id} 폴더 ↗</a></div><div class="page-actions" style="justify-content:space-between;margin-top:18px"><button class="btn" ${index===0?'disabled':''} data-go="lesson:${labs[Math.max(0,index-1)].id}">← 이전 실습</button><button class="btn teal" data-go="lesson:${labs[Math.min(labs.length-1,index+1)].id}">${index===labs.length-1?'마지막 실습':'다음 실습 →'}</button></div></div><div class="side-info"><div class="content-card"><h3>학습 진행</h3><p>Domain ${d.id} · ${index+1}/${labs.length}</p><div class="progress-line"><span style="width:${countDone(d.id)/labs.length*100}%"></span></div><p style="margin-top:10px">${countDone(d.id)}개 완료</p></div><div class="content-card"><h3>학습 순서</h3><ol>${labs.map(x=>`<li style="${x.id===l.id?'color:var(--teal);font-weight:800':''}"><a href="#/lesson/${encodeURIComponent(x.id)}" style="text-decoration:none">${escapeHtml(x.title)}</a> ${completed[x.id]?'✓':''}</li>`).join('')}</ol></div><div class="content-card"><h3>연관 키워드</h3><p>${escapeHtml(l.tags)}</p><h3>원문 저장소</h3><a class="small-link" target="_blank" rel="noopener" href="${REPO_URL}/tree/main/${encodePath(d.dir)}">원본 파일 목록 ↗</a></div></div></div>`}
function renderSearch(){let q=query.toLowerCase(),found=LESSONS.filter(l=>matchLesson(l,q)),files=matchingFiles(q);return `${crumb(['검색'])}<div class="page-head"><div><span class="pill">통합 검색</span><h1>“${escapeHtml(query)}” 검색 결과</h1><p>한국어 실습 노트 내용과 온라인으로 불러온 GitHub 파일 경로를 함께 탐색합니다.</p></div><button class="btn" data-clear>검색 지우기</button></div><div class="section-title"><div><h2>한국어 실습 노트 <span class="muted">${found.length}</span></h2></div></div>${found.length?found.map(l=>`<button class="result-card" data-go="lesson:${l.id}"><small>Domain ${l.domain} · 실습</small><strong>${escapeHtml(l.title)}</strong><small>${escapeHtml(l.desc)}</small></button>`).join(''):'<div class="empty-state">해당 키워드의 학습 노트가 없습니다.</div>'}<div class="section-title"><div><h2>GitHub 원본 파일 <span class="muted">${files.length}</span></h2><p>${repoState==='ready'?'현재 동기화된 파일 이름을 검색합니다.':'온라인 연결 후 원본 파일명도 검색할 수 있습니다.'}</p></div></div>${files.length?files.slice(0,180).map(f=>`<button class="result-card" data-go="file:${escapeAttr(f.path)}"><small>GitHub 원본 파일</small><strong>${fileIcon(f.path)} ${escapeHtml(f.path.split('/').at(-1))}</strong><small>${escapeHtml(f.path)}</small></button>`).join(''):'<div class="empty-state">일치하는 원본 파일이 없거나 GitHub 동기화가 필요합니다.</div>'}`}
function inlineMd(s){let x=escapeHtml(s);x=x.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,(m,a,u)=>`<em>[이미지: ${escapeHtml(a)}] <a href="${escapeAttr(resolveMdUrl(u))}" target="_blank" rel="noopener">원본 열기</a></em>`);x=x.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(m,a,u)=>`<a href="${escapeAttr(resolveMdUrl(u))}" target="_blank" rel="noopener noreferrer">${a}</a>`);x=x.replace(/`([^`]+)`/g,'<code>$1</code>');x=x.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');x=x.replace(/\*([^*]+)\*/g,'<em>$1</em>');return x}
let currentMdPath='';function resolveMdUrl(u){u=u.replace(/&amp;/g,'&');if(/^https?:\/\//i.test(u))return u;if(u.startsWith('#'))return u;let base=currentMdPath.split('/').slice(0,-1).join('/');let parts=(base+'/'+u).split('/'),stack=[];for(const p of parts){if(p==='..')stack.pop();else if(p&&p!=='.')stack.push(p)}return sourceUrl(stack.join('/'))}
function renderMarkdown(md,path){currentMdPath=path;const lines=md.replace(/\r\n?/g,'\n').split('\n');const out=[];let code=[],fence=false,lang='',listType='',paragraph=[],table=[];const flushP=()=>{if(paragraph.length){out.push('<p>'+inlineMd(paragraph.join(' '))+'</p>');paragraph=[]}};const closeList=()=>{if(listType){out.push(`</${listType}>`);listType=''}};const flushTable=()=>{if(table.length){out.push('<div style="overflow-x:auto"><table>'+table.map((r,i)=>'<tr>'+r.map(c=>`<${i===0?'th':'td'}>${inlineMd(c.trim())}</${i===0?'th':'td'}>`).join('')+'</tr>').join('')+'</table></div>');table=[]}};
 for(let i=0;i<lines.length;i++){let ln=lines[i],fm=ln.match(/^\s*(```+|~~~+)(\w*)/);if(fm){flushP();closeList();flushTable();if(!fence){fence=true;lang=fm[2]||'';code=[]}else{out.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);fence=false}continue}if(fence){code.push(ln);continue}if(/^\s*$/.test(ln)){flushP();closeList();flushTable();continue}if(/^\|/.test(ln)&&ln.endsWith('|')){flushP();closeList();let cs=ln.split('|').slice(1,-1);if(cs.every(c=>/^\s*:?-+:?\s*$/.test(c)))continue;table.push(cs);continue}else flushTable();const h=ln.match(/^(#{1,6})\s+(.+)$/);if(h){flushP();closeList();let n=Math.min(h[1].length+1,6);out.push(`<h${n}>${inlineMd(h[2])}</h${n}>`);continue}if(/^\s*---+\s*$/.test(ln)){flushP();closeList();out.push('<hr>');continue}if(/^\s*>\s?/.test(ln)){flushP();closeList();out.push(`<blockquote>${inlineMd(ln.replace(/^\s*>\s?/,''))}</blockquote>`);continue}let bullet=ln.match(/^\s*([-*+]\s+|\d+\.\s+)(.+)$/);if(bullet){flushP();let t=/\d/.test(bullet[1][0])?'ol':'ul';if(listType!==t){closeList();out.push('<'+t+'>');listType=t}out.push('<li>'+inlineMd(bullet[2])+'</li>');continue}closeList();paragraph.push(ln.trim())}flushP();closeList();flushTable();if(fence)out.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);return out.join('\n')}
async function showFile(path){const host=$('fileBody');if(!host)return;host.innerHTML='<div class="empty-state"><span>◌</span><b>원본 파일을 불러오는 중...</b><span>GitHub Raw 문서 요청</span></div>';
 if(repoRawCache.has(path)){fillFile(path,repoRawCache.get(path));return}if(repoSource==='local'){host.innerHTML='<div class="empty-state"><b>선택한 폴더에 해당 파일 내용이 없습니다.</b><p>로컬 원본 폴더를 다시 불러오십시오.</p></div>';return}if(activeRepoController)activeRepoController.abort();let controller=new AbortController();activeRepoController=controller;try{let res=await fetch(RAW+encodePath(path),{signal:controller.signal});if(!res.ok)throw new Error('HTTP '+res.status);if(res.headers.get('content-length')&&Number(res.headers.get('content-length'))>2500000)throw new Error('2.5MB 초과 파일');let data=await res.text();if(data.length>2500000)throw new Error('2.5MB 초과 파일');repoRawCache.set(path,data);if(current==='file:'+path)fillFile(path,data)}catch(e){if(e.name==='AbortError')return;if(current==='file:'+path)host.innerHTML=`<div class="empty-state"><b>파일 내용을 불러올 수 없습니다.</b><p>${escapeHtml(e.message)} · 네트워크 / CORS / GitHub 접근 설정을 확인하십시오.</p><a href="${sourceUrl(path)}" target="_blank" rel="noopener" class="btn">GitHub에서 직접 열기 ↗</a></div>`}}
function fillFile(path,data){const host=$('fileBody');if(!host)return;const isMd=/\.md$/i.test(path);host.innerHTML=renderRaw||!isMd?codeBox(data,'원본 '+path.split('/').at(-1)):`<article class="markdown-body">${renderMarkdown(data,path)}</article>`;wireActions(host)}
function renderFile(path){const isMd=/\.md$/i.test(path),filename=path.split('/').at(-1);return `${crumb(['GitHub 원본',filename])}<div class="page-head"><div><span class="pill">${repoSource==='local'?'로컬 저장소 원문':'GitHub 원문 · main 브랜치'}</span><h1>${escapeHtml(filename)}</h1><p class="file-meta">${escapeHtml(path)}</p></div><div class="page-actions"><a class="btn" target="_blank" rel="noopener noreferrer" href="${sourceUrl(path)}">GitHub에서 열기 ↗</a><button class="btn" data-filecopy>전체 복사</button></div></div><div class="source-view"><div class="source-summary">원본 저작자: Zeal Vora / Contributors · ${repoSource==='local'?'사용자가 선택한 로컬 저장소 파일을 읽고 있습니다.':'GitHub 저장소에서 실시간으로 가져오는 내용입니다.'} 이 포털의 한국어 학습 노트와 별개입니다.</div><div class="source-code-toggle"><button class="tab ${!renderRaw?'active':''}" data-mode="render">문서 보기</button><button class="tab ${renderRaw?'active':''}" data-mode="source">원본 텍스트</button></div><div class="file-breadcrumb">${path.split('/').map(x=>`<span>${escapeHtml(x)}</span>`).join(' › ')}</div><div id="fileBody"></div></div>`}
function renderMain(){window.__codes={};let p;if(query){p=renderSearch()+courseResults()}else if(current.startsWith('practice:')){p=practicePage()}else if(current.startsWith('course:')){p=coursePage(Number(current.slice(7)))}else if(current.startsWith('domain:')){p=domainPage(Number(current.slice(7)))}else if(current.startsWith('lesson:')){let l=LESSONS.find(x=>x.id===current.slice(7));p=l?(l.cmd!==undefined?renderLesson(l):pendingPage(l.domain)):renderOverview()}else if(current.startsWith('file:')){p=renderFile(current.slice(5))}else p=renderOverview();$('mainContent').innerHTML=p;wireActions($('mainContent'));$('mainContent').querySelector('[data-retry]')?.addEventListener('click',()=>loadDomain(activeDomain));if(!query&&current.startsWith('file:'))showFile(current.slice(5))}
function wireActions(root){root.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>go(el.dataset.go));root.querySelectorAll('[data-domain]').forEach(el=>{el.onclick=()=>{go('domain:'+el.dataset.domain)};el.onkeydown=e=>{if(e.key==='Enter')el.click()}});root.querySelectorAll('[data-done]').forEach(el=>el.onclick=()=>setDone(el.dataset.done));root.querySelectorAll('[data-copy]').forEach(el=>el.onclick=()=>copyText(window.__codes[el.dataset.copy]));root.querySelectorAll('[data-print]').forEach(el=>el.onclick=()=>window.print());root.querySelectorAll('[data-clear]').forEach(el=>el.onclick=()=>{query='';$('globalSearch').value='';go('overview')});root.querySelectorAll('[data-mode]').forEach(el=>el.onclick=()=>{renderRaw=el.dataset.mode==='source';renderMain()});root.querySelectorAll('[data-filecopy]').forEach(el=>el.onclick=()=>{let s=repoRawCache.get(current.slice(5));if(s)copyText(s);else toast('원문 로딩을 먼저 완료하십시오')});root.querySelectorAll('[data-import]').forEach(el=>el.onclick=()=>$('folderInput').click());root.querySelectorAll('[data-scroll]').forEach(el=>el.onclick=()=>document.getElementById(el.dataset.scroll)?.scrollIntoView({behavior:'smooth'}))}
function domainForView(view){if(view.startsWith('course:'))return COURSES.find(c=>c.n===Number(view.slice(7)))?.domain || null;if(view.startsWith('domain:'))return Number(view.slice(7));if(view.startsWith('lesson:'))return LESSONS.find(l=>l.id===view.slice(7))?.domain??null;if(view.startsWith('file:'))return DOMAINS.find(d=>view.slice(5).startsWith(d.dir+'/'))?.id??null;return null}
function go(view){query='';$('globalSearch').value='';current=view;activeDomain=domainForView(view);renderRaw=false;if(activeDomain && !current.startsWith('course:'))loadDomain(activeDomain);renderMain();renderSidebar();$('sidebar').classList.remove('open');window.scrollTo({top:0,behavior:'instant'});const h=view==='overview'?'#/':'#/'+view.split(':',1)[0]+'/'+encodeURIComponent(view.slice(view.indexOf(':')+1));
if(location.hash!==h)history.pushState(null,'',h)}
async function syncGithub(manual=false){repoState='loading';repoError='';renderSidebar();if(!query&&current==='overview')renderMain();try{const c=new AbortController(),timer=setTimeout(()=>c.abort(),18000);let res=await fetch(API,{signal:c.signal,headers:{Accept:'application/vnd.github+json'}});clearTimeout(timer);if(!res.ok)throw new Error('GitHub API HTTP '+res.status);let data=await res.json();if(!Array.isArray(data.tree))throw new Error('Git tree 구조 오류');if(data.truncated)throw new Error('GitHub 응답 일부만 수신됨');tree=data.tree.filter(x=>x.type==='blob'&&typeof x.path==='string').map(x=>({path:x.path,type:x.type,size:x.size}));repoState='ready';repoSource='github';if(manual)toast(`GitHub 원본 파일 ${tree.length}개 동기화 완료`)}catch(e){repoState='failed';repoError=e.message;if(manual)toast('GitHub 접근 실패: '+e.message)}renderSidebar();if(query||current==='overview')renderMain()}
async function importLocalFolder(files){const arr=Array.from(files||[]);if(!arr.length)return;repoRawCache=new Map();let index=[];for(const file of arr){let rel=(file.webkitRelativePath||file.name).replace(/\\/g,'/').split('/').slice(1).join('/');if(!rel)rel=file.name;if(rel.split('/').includes('.git'))continue;index.push({path:rel,type:'blob',size:file.size});if(file.size<2000000&&(/\.(md|markdown|ya?ml|txt|sh|json|xml|conf|ini|toml|js|py|tf|Dockerfile|properties|rules)$/i.test(rel)||/Dockerfile$|Makefile$|\.gitignore$/.test(rel))){try{repoRawCache.set(rel,await file.text())}catch(e){}}}if(!index.length){toast('선택한 폴더에서 파일을 찾지 못했습니다');return}tree=index;repoSource='local';repoState='ready';query='';$('globalSearch').value='';toast('로컬 저장소 '+tree.length+'개 파일 불러오기 완료');renderSidebar();renderMain()}

const COURSES=[
  {
    "n": 1,
    "domain": 0,
    "name": "실기 환경과 작업 시간",
    "memo": "실습에 들어가기 전에 컨텍스트와 노드 접속 위치를 구별하고 작업 시간을 나눠 보세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-1/"
  },
  {
    "n": 2,
    "domain": 1,
    "name": "NetworkPolicy와 통신 경계",
    "memo": "송신과 수신을 따로 그린 뒤 허용할 Pod와 DNS 경로를 표시해 보세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-2/"
  },
  {
    "n": 3,
    "domain": 1,
    "name": "클러스터 구성 점검과 TLS",
    "memo": "점검 도구의 결과, Ingress 인증서, 실행 파일의 출처를 각각 어떤 증거로 확인할지 정리하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-3/"
  },
  {
    "n": 4,
    "domain": 2,
    "name": "RBAC 권한 설계",
    "memo": "읽기 전용 계정에 필요한 리소스와 동작을 적고 허용·거부 결과를 비교하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-4/"
  },
  {
    "n": 5,
    "domain": 2,
    "name": "서비스 계정과 API 접근",
    "memo": "토큰을 사용하는 워크로드를 식별하고 노드 업데이트 전후의 점검 항목을 작성하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-5/"
  },
  {
    "n": 6,
    "domain": 3,
    "name": "AppArmor 적용",
    "memo": "노드에 등록한 프로파일 이름과 Pod가 요청하는 이름이 일치하는지 살펴보세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-6/"
  },
  {
    "n": 7,
    "domain": 3,
    "name": "seccomp 적용",
    "memo": "워크로드가 선택한 시스템 호출 제한 프로파일을 확인하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-7/"
  },
  {
    "n": 8,
    "domain": 3,
    "name": "커널 설정과 컨테이너 권한",
    "memo": "호스트 설정과 컨테이너 capability의 적용 범위를 나누어 정리하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-8/"
  },
  {
    "n": 9,
    "domain": 4,
    "name": "Pod 보안 수준",
    "memo": "정책 위반 워크로드를 배포할 때 경고와 거부가 각각 언제 발생하는지 살펴보세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-9/"
  },
  {
    "n": 10,
    "domain": 4,
    "name": "Secret 저장과 암호화",
    "memo": "워크로드에 전달되는 값과 저장소에 기록되는 값의 보호 방식을 구분하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-10/"
  },
  {
    "n": 11,
    "domain": 4,
    "name": "런타임 격리",
    "memo": "RuntimeClass와 노드 런타임 핸들러가 어떻게 연결되는지 확인하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-11/"
  },
  {
    "n": 12,
    "domain": 4,
    "name": "Cilium과 워크로드 간 인증",
    "memo": "두 워크로드 사이의 통신 허용과 상호 인증 요구를 구분해 보세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-12/"
  },
  {
    "n": 13,
    "domain": 5,
    "name": "최소 구성 이미지",
    "memo": "실행에 필요한 파일을 목록으로 만들고 빌드 도구가 최종 이미지에 남는지 점검하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-13/"
  },
  {
    "n": 14,
    "domain": 5,
    "name": "이미지와 매니페스트 검사",
    "memo": "이미지 패키지 검사 결과와 YAML 구성 검사 결과를 각각 분류하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-14/"
  },
  {
    "n": 15,
    "domain": 5,
    "name": "서명 확인과 SBOM",
    "memo": "누가 서명했는지와 이미지에 어떤 구성요소가 포함됐는지를 별도로 확인하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-15/"
  },
  {
    "n": 16,
    "domain": 5,
    "name": "배포 시점의 정책 검사",
    "memo": "승인할 이미지 조건을 정하고 허용·거부될 배포 요청을 한 가지씩 만들어 보세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-16/"
  },
  {
    "n": 17,
    "domain": 6,
    "name": "Falco 이벤트와 감사 로그",
    "memo": "런타임 이벤트와 API 요청 기록에서 각각 확인할 수 있는 정보를 비교하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-17/"
  },
  {
    "n": 18,
    "domain": 6,
    "name": "불변 컨테이너와 증거 수집",
    "memo": "쓰기 가능한 경로를 식별하고 컨테이너 교체 전에 남길 조사 기록을 정리하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-18/"
  },
  {
    "n": 19,
    "domain": 0,
    "name": "실기 시간 배분과 오답 점검",
    "memo": "완료한 작업에 검증 시간을 배정하고 다시 볼 문제를 표시하는 기준을 정하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-19/"
  },
  {
    "n": 20,
    "domain": 0,
    "name": "16개 작업 실기 모의고사",
    "memo": "먼저 제한 시간을 두고 풀고, 해설을 열어 설정·검증·시간 부족으로 오답 원인을 분류하세요.",
    "url": "https://schoolofweb.net/ko/posts/cks-20/"
  }
];
const domainStates = new Map();
function registerDomain(id, notes) {
  for (const note of notes) {
    const entry = LESSONS.find(item => item.id === note.id);
    Object.assign(entry, note);
  }
  domainStates.set(id, 'ready');
}
function loadDomain(id) {
  if (!DOMAINS.some(domain => domain.id === id)) return;
  if (['ready', 'loading'].includes(domainStates.get(id))) return;
  domainStates.set(id, 'loading');
  const script = document.createElement('script');
  script.src = './domain-' + id + '.js';
  script.onload = () => {
    if (activeDomain === id || query) { renderMain(); renderSidebar(); }
  };
  script.onerror = () => {
    domainStates.set(id, 'failed');
    if (activeDomain === id || query) renderMain();
  };
  document.head.appendChild(script);
}
function pendingPage(id) {
  return domainStates.get(id) === 'failed'
    ? '<section class="content-card" role="alert">도메인 파일을 열 수 없습니다. domain-' + id + '.js의 업로드 위치를 확인하세요. <button class="btn" data-retry>다시 불러오기</button></section>'
    : '<p role="status">실습 노트를 불러오는 중입니다.</p>';
}
function coursesFor(id) { return COURSES.filter(c => c.domain === id || c.domain === 0); }
function courseLink(c) {
  return `<a class="course-row" href="#/course/${c.n}"><strong>${c.n}강 · ${escapeHtml(c.name)}</strong><small>${escapeHtml(c.memo)}</small></a>`;
}
function courseResults() {
  const hits = COURSES.filter(c => (c.n+'강 스쿨오브웹 '+c.name+' '+c.memo).toLowerCase().includes(query));
  return '<section class="content-card publisher"><h2>스쿨오브웹 강의 · '+hits.length+'</h2>'+hits.map(courseLink).join('')+'</section>';
}
function domainPage(id) {
  const d = DOMAINS.find(item => item.id === id);
  if (!d) return renderOverview();
  const notes = LESSONS.filter(item => item.domain === id);
  const courses = COURSES.filter(item => item.domain === id);
  const rows = notes.map(item => `<a class="course-row" href="#/lesson/${item.id}"><strong>${completed[item.id]?'✓ ':''}${escapeHtml(item.title)}</strong><small>${escapeHtml(item.desc)}</small></a>`).join('');
  return `${crumb(['Domain '+id,d.kr])}<div class="page-head"><div><span class="pill">Domain 0${id} · ${d.weight}%</span><h1>${d.kr}</h1><p>${d.title}</p></div></div>
    <div class="collection"><section class="content-card"><h2>기존 실습 노트 · ${notes.length}</h2><p>포털에서 실습하고 완료 여부를 기록합니다.</p>${rows}</section>
    <section class="content-card publisher"><h2>스쿨오브웹 강의 · ${courses.length}</h2><p>강의를 선택해 학습 메모와 원문을 확인하세요.</p>${courses.map(courseLink).join('')}
    <details><summary>공통 강의 · 시험 준비와 모의고사</summary>${COURSES.filter(c => !c.domain).map(courseLink).join('')}</details></section></div>`;
}
function coursePage(number) {
  const c = COURSES.find(course => course.n === number);
  if (!c) return renderOverview();
  const section = c.domain ? DOMAINS[c.domain - 1].kr : '공통 강의';
  const next = COURSES.find(course => course.n === number + 1);
  return `${crumb([section,'스쿨오브웹',number+'강'])}
    <div class="page-head"><div><span class="pill">스쿨오브웹 · ${number} / 20강</span><h1>${escapeHtml(c.name)}</h1><p>학습 메모 · ${escapeHtml(c.memo)}</p></div></div>
    <div class="content-card publisher"><h2>스쿨오브웹 강의 원문</h2>
    <p>아래에 원문이 표시되지 않으면 새 탭에서 열어 주세요.</p>
    <a class="btn teal" href="${c.url}" target="_blank" rel="noopener noreferrer">원문 새 탭에서 열기 ↗</a>
    <iframe class="reader" title="스쿨오브웹 ${number}강 원문" src="${c.url}" sandbox="allow-scripts allow-same-origin allow-popups" referrerpolicy="strict-origin-when-cross-origin"></iframe>
    </div><div class="page-actions">
    ${number>1?`<a class="btn" href="#/course/${number-1}">← 이전 강의</a>`:''}
    ${next?`<a class="btn" href="#/course/${next.n}">다음 강의 →</a>`:''}
    <a class="btn" href="${c.domain?'#/domain/'+c.domain:'#/'}">목록으로</a></div>`;
}
let practiceLoading;
function practicePage(){
  if(window.renderPractice) return window.renderPractice(current.slice(9));
  if(!practiceLoading){
    practiceLoading=document.createElement('script');
    practiceLoading.src='./practice.js';
    practiceLoading.onload=()=>{if(current.startsWith('practice:'))renderMain()};
    practiceLoading.onerror=()=>{
      practiceLoading=null;
      if(current.startsWith('practice:')) $('mainContent').innerHTML='<p role="alert">practice.js를 불러올 수 없습니다. 파일 위치를 확인한 뒤 새로고침하세요.</p>';
    };
    document.head.appendChild(practiceLoading);
  }
  return '<p role="status">개인 클러스터 실습을 불러오는 중입니다.</p>';
}
function readRoute() {
  const path=location.hash.slice(2);
  const slash=path.indexOf('/');
  if (slash < 1) return go('overview');
  const type=path.slice(0,slash);
  let value;
  try { value=decodeURIComponent(path.slice(slash+1)); } catch { return go('overview'); }
  if(type==='practice' && (value==='start'||/^(?:[1-9]|1[0-9]|2[0-7])$/.test(value)) || type==='domain' && /^[1-6]$/.test(value) ||
     type==='course' && COURSES.some(c=>String(c.n)===value) ||
     type==='lesson' && LESSONS.some(l=>l.id===value) ||
     type==='file' && value) return go(type+':'+value);
  go('overview');
}
function init(){$('themeBtn').textContent=document.documentElement.dataset.theme==='dark'?'☀':'☾';$('themeBtn').onclick=setTheme;$('syncBtn').onclick=()=>syncGithub(true);$('importBtn').onclick=()=>$('folderInput').click();$('folderInput').addEventListener('change',e=>importLocalFolder(e.target.files));$('mobileMenu').onclick=()=>$('sidebar').classList.toggle('open');$('globalSearch').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();if(query)DOMAINS.forEach(d=>loadDomain(d.id));renderSidebar();renderMain()});document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('globalSearch').focus()}if(e.key==='Escape'){$('globalSearch').blur();$('sidebar').classList.remove('open')}});window.addEventListener('hashchange',readRoute);readRoute()}
init();

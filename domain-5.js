registerDomain(5, [
  {
    "domain": 5,
    "id": "image-inventory",
    "title": "이미지 / 태그 인벤토리",
    "desc": "실행 중인 컨테이너 이미지와 사용 태그를 수집합니다.",
    "goal": "latest 태그·미승인 레지스트리 식별",
    "cmd": "kubectl get pods -A -o jsonpath='{range .items[*]}{.metadata.namespace}{\" \"}{.metadata.name}{\" \"}{range .spec.containers[*]}{.image}{\" \"}{end}{\"\\n\"}{end}'\nkubectl get pod -A -o wide",
    "check": "kubectl get deployments -A -o yaml | grep -E 'image:' | sort -u",
    "tip": "이미지 태그는 변경될 수 있습니다. 배포 승인 시 digest 고정을 고려하십시오.",
    "docs": "https://kubernetes.io/docs/concepts/containers/images/",
    "tags": "registry tag digest"
  },
  {
    "domain": 5,
    "id": "trivy",
    "title": "Trivy 이미지 취약점 점검",
    "desc": "이미지 내 OS 패키지와 종속성 취약점을 스캔합니다.",
    "goal": "HIGH/CRITICAL 진단 결과 분석",
    "cmd": "trivy image --severity HIGH,CRITICAL nginx:stable\ntrivy image --scanners vuln --format table nginx:stable\ntrivy fs --scanners vuln,misconfig .",
    "check": "trivy --version\ntrivy image --help | head -50",
    "tip": "진단 데이터베이스가 최신인지 확인하고, 실제 위험은 사용 맥락·패치 상태를 함께 판단합니다.",
    "docs": "https://trivy.dev/latest/",
    "tags": "trivy cve scanner"
  },
  {
    "domain": 5,
    "id": "sbom",
    "title": "CycloneDX SBOM 생성",
    "desc": "이미지 소프트웨어 구성 요소를 목록화해 추적합니다.",
    "goal": "SBOM 파일 생성 및 보관",
    "cmd": "trivy image --format cyclonedx --output sbom.cdx.json nginx:stable\npython3 -m json.tool sbom.cdx.json >/dev/null\nls -lh sbom.cdx.json",
    "check": "head -c 250 sbom.cdx.json",
    "tip": "SBOM 생성은 취약점 해결 자체를 의미하지 않습니다. 신뢰 가능한 배포·검증 정책을 결합합니다.",
    "docs": "https://trivy.dev/latest/docs/supply-chain/sbom/",
    "tags": "sbom cyclonedx"
  },
  {
    "domain": 5,
    "id": "dockerfile",
    "title": "Dockerfile 최소 권한 및 다단계 빌드",
    "desc": "경량 런타임 이미지와 비root 사용자 적용으로 공격 표면을 줄입니다.",
    "goal": "빌드 단계와 실행 단계를 분리",
    "cmd": "# 예시: 빌드 아티팩트 app 바이너리가 있다고 가정\nFROM golang:1.24 AS build\nWORKDIR /src\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /out/app ./cmd/app\n\nFROM gcr.io/distroless/static-debian12:nonroot\nCOPY --from=build /out/app /app\nUSER nonroot:nonroot\nENTRYPOINT [\"/app\"]",
    "check": "# 실제 앱 경로와 버전을 환경에 맞게 조정\n# docker build -t local/secure-app:test .",
    "tip": "예시 Go 버전과 distroless 이미지가 사용 시점에 지원되는지 확인하고, 가능하면 digest를 고정하십시오.",
    "docs": "https://docs.docker.com/build/building/best-practices/",
    "tags": "dockerfile multi-stage nonroot"
  },
  {
    "domain": 5,
    "id": "checkov",
    "title": "Checkov IaC 정적 분석",
    "desc": "Kubernetes 매니페스트에 보안 오설정이 있는지 배포 전에 확인합니다.",
    "goal": "오설정 점검 후 수정·재검증",
    "cmd": "checkov -d . --framework kubernetes\ncheckov -f deployment.yaml --framework kubernetes",
    "check": "checkov --version",
    "tip": "Checkov 버전별 규칙이 다릅니다. 모든 FAIL이 곧바로 실행 중 취약점을 뜻하지는 않습니다.",
    "docs": "https://www.checkov.io/",
    "tags": "checkov misconfiguration IaC"
  },
  {
    "domain": 5,
    "id": "digest",
    "title": "이미지 Digest 고정",
    "desc": "동일 태그의 내용 변경에 따른 공급망 위험을 낮춥니다.",
    "goal": "sha256 이미지 digest의 의미와 적용법",
    "cmd": "kubectl get pod -A -o jsonpath='{range .items[*]}{range .status.containerStatuses[*]}{.imageID}{\"\\n\"}{end}{end}'\n# 매니페스트 예시\nimage: registry.example.com/team/app@sha256:REPLACE_WITH_VALID_DIGEST",
    "check": "kubectl describe pod POD_NAME -n cks-lab | grep -E 'Image:|Image ID:'",
    "tip": "digest는 동일 이미지 식별에 도움이 되지만 서명·취약점·출처를 자동으로 보증하지 않습니다.",
    "docs": "https://kubernetes.io/docs/concepts/containers/images/",
    "tags": "sha256 digest pinning"
  },
  {
    "domain": 5,
    "id": "cosign",
    "title": "이미지 서명 검증 개념",
    "desc": "서명된 이미지 출처를 확인하는 공급망 통제를 살펴봅니다.",
    "goal": "서명 정책·키 관리와 검증 동작 이해",
    "cmd": "cosign version\n# 예시: 신뢰하는 공개 키로 이미지 서명 검증\ncosign verify --key cosign.pub registry.example.com/team/app@sha256:VALID_DIGEST",
    "check": "cosign verify --help | head -45",
    "tip": "유효한 이미지·서명·공개키가 필요합니다. 예시는 형식이며 실제 검증용 이미지를 별도로 준비해야 합니다.",
    "docs": "https://docs.sigstore.dev/cosign/verifying/verify/",
    "tags": "sigstore cosign signature"
  }
]);

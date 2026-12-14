# assets-src — 슬라이드 이미지 원본

`public/media/`에 들어가는 이미지는 용량을 줄이려고 잘라내거나 WebP로 압축한 것입니다. 이 폴더에는 그 원본과 다시 만들 수 있는 소스를 보관합니다. 빌드 대상이 아니라서 `dist/`에는 복사되지 않습니다.

> 이 저장소는 공개 저장소입니다. 고객사명, 실제 프로젝트명, 개인 이름이나 프로필 사진이 보이는 원본은 그대로 올리지 말고, 가린 뒤 보관하세요.

## workspace/ — NOVA Workspace 화면 시안

| 파일 | 내용 |
| --- | --- |
| `screens.html` | 화면 시안 소스. 레이아웃, 문구(KO/EN), 예시 데이터가 모두 여기 있습니다. `?screen=overview\|waves\|alarms\|roles\|schedules&lang=ko\|en` |
| `png/*.png` | 2배 해상도로 렌더링한 무손실 원본 |
| `legacy/*.webp` | 2026-11-23 개편 전에 쓰던 이전 시안 (참고용) |

수정 후 `npm run screens`(특정 화면만: `node scripts/workspace-screens.mjs roles`)를 실행하면 `png/`와 `public/media/workspace/*.webp`가 함께 갱신됩니다. 각 화면의 CSS 해상도는 슬라이드 이미지 칸 비율에 맞춰 `scripts/workspace-screens.mjs`의 `SPECS`에 정해져 있습니다.

| 출력 | CSS 해상도 (×2 렌더링) | 사용 위치 |
| --- | --- | --- |
| `waves-wide-*` | 1920×1011 (1.9:1) | 통합 운영 시나리오 |
| `overview-*` | 1440×1058 (1.36:1) | Workspace 소개 |
| `waves-*`, `alarms-*` | 1600×860 (1.86:1) | Workspace 운영 화면 |
| `roles-*`, `schedules-*` | 1600×860 (1.86:1) | Workspace 관리 화면 |

## studio/ — NOVA Studio 화면 캡처

20·21·25장은 원본 캡처 위에 [공통 화면](../src/partials/studio-screen.html)을 겹쳐 국문·영문 패널과 예시 알람을 표시합니다. 문구는 `src/locales/{ko,en}.json`의 `studioDemo`에서 관리합니다. 캡처 구도가 바뀌면 `src/styles.css`의 패널 위치를 조정하고 확대 화면과 PDF까지 확인하세요.

| 파일 | 내용 |
| --- | --- |
| `alarm-layout-original.png` | Studio 운영 화면(Glass Horizon) 캡처 원본 3690×2172 |
| `operations-light-original.png` | Studio 운영 화면(Glass Horizon, 라이트 테마) 캡처 원본 3690×2172. 고객사 현장명을 `샘플 물류센터 B동`으로 교체 (배경색으로 덮고 같은 폰트로 다시 씀) |
| `layout-alarm-original.png` | Studio 3D 알람 시연 화면 3792×2352. 브라우저 바와 주변 여백을 잘라내고 센터명을 `샘플 물류센터`로 변경한 무손실 이미지 |
| `legacy/alarm-layout-original.png` | 이전에 쓰던 3D 배치도 알람 캡처 (상단 바의 이름·프로필 사진·프로젝트 파일명 가림) |

공개 저장소라서 원본 좌측 상단의 고객사 현장명은 지우고, 같은 폰트(Pretendard Bold 54px, #f5f5f5)로 `샘플 물류센터 A동 3F`를 다시 써 넣었습니다. 지운 자리는 주변 픽셀로 채운 뒤 글자 아래에 옅은 그림자를 깔았고, 나머지는 원본 그대로입니다.

`public/media/studio/alarm-layout.webp`는 위 원본에서 브라우저 창 테두리를 빼고 통합 운영 시나리오의 이미지 칸 비율(1.9:1)로 잘라낸 것입니다.

- 자른 영역(원본 픽셀): x 113–3576, y 167–1990 → 3463×1823
- WebP 품질 86

`public/media/studio/operations-light.webp`는 `operations-light-original.png`에서 창 테두리를 빼고 Studio 소개의 이미지 칸 비율(1.85:1)로 잘라낸 것입니다.

- 자른 영역(원본 픽셀): x 127–3562, y 151–2008 → 3435×1857
- WebP 품질 86

`public/media/studio/layout-alarm.webp`(Studio 알람 위치 확인)는 `layout-alarm-original.png`를 같은 크기로 WebP 변환한 것입니다.

- 첨부 캡처 4020×2848에서 x 114, y 318부터 3792×2352 영역만 보관
- WebP 품질 86

## references/ — 구축 사례 설비 배치 예시

| 파일 | 내용 |
| --- | --- |
| `inspection-sortation-original.png` | C사 계측·검사·분류 설비 배치 예시, 1536×1024. 첨부 배치의 상부 순환 소터·하부 병렬 검사 라인 구성을 기존 A·B사 사례 이미지의 밝은 아이소메트릭 3D 스타일로 재구성한 생성 이미지 |

`public/media/references/inspection-sortation.webp`는 해당 생성 원본을 같은 크기로 WebP 변환한 것입니다(품질 86). 실제 현장의 기술 도면이 아닌 브로슈어용 배치 예시입니다.

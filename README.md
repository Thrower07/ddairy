# 오늘의 기록 - 웹 일기장

MongoDB, Express, Node.js로 만든 CRUD 일기장 프로젝트입니다. Vercel 배포를 지원합니다.

## 주요 기능
- 일기 목록 조회
- 일기 작성
- 일기 수정
- 일기 삭제

## 사용 기술
- Node.js / Express
- MongoDB Atlas / Mongoose
- HTML / CSS / JavaScript
- GitHub / Vercel

## 1. 준비물
- Node.js LTS
- MongoDB Atlas 계정
- GitHub 계정
- Vercel 계정

## 2. 로컬 실행
프로젝트 폴더에서 터미널을 열고 실행합니다.

```bash
npm install
```

`.env.example` 파일을 복사해 `.env` 파일을 만들고, MongoDB Atlas 연결 문자열을 입력합니다.

```env
MONGODB_URI=실제_MongoDB_연결문자열
PORT=3000
```

그다음 실행합니다.

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`에 접속합니다.

## 3. MongoDB Atlas 설정
1. MongoDB Atlas에서 클러스터를 생성합니다.
2. Database Access에서 DB 사용자를 생성합니다.
3. Network Access에서 배포 환경의 접속을 허용하도록 설정합니다. 실습 목적이라도 운영 환경에서는 가능한 범위로 IP 접근을 제한하세요.
4. Connect 메뉴에서 애플리케이션 연결 문자열을 복사합니다.
5. 연결 문자열의 사용자명, 비밀번호, 데이터베이스 이름을 본인 값으로 바꿉니다.
6. 해당 문자열은 `.env` 또는 Vercel 환경변수에만 저장합니다.

## 4. GitHub 업로드
```bash
git init
git add .
git commit -m "Initial diary project"
git branch -M main
git remote add origin https://github.com/본인계정/저장소이름.git
git push -u origin main
```

`.env`는 `.gitignore`에 등록되어 있으므로 커밋하지 마세요. `.env.example`만 저장소에 올리면 됩니다.

## 5. Vercel 배포
1. GitHub 저장소를 Vercel에 Import합니다.
2. 프로젝트 Settings → Environment Variables로 이동합니다.
3. `MONGODB_URI` 이름으로 MongoDB 연결 문자열을 등록합니다.
4. Production, Preview, Development 중 필요한 환경을 선택합니다.
5. Deploy를 실행합니다.

이 프로젝트는 `server.js`를 Vercel Node.js Function으로 실행하도록 설정되어 있습니다. Vercel에서는 `PORT`를 직접 지정할 필요가 없습니다.

## 6. API 주소
| Method | URL | 설명 |
|---|---|---|
| GET | `/api/diaries` | 일기 목록 |
| GET | `/api/diaries/:id` | 일기 한 개 조회 |
| POST | `/api/diaries` | 일기 작성 |
| PUT | `/api/diaries/:id` | 일기 수정 |
| DELETE | `/api/diaries/:id` | 일기 삭제 |
| GET | `/api/health` | 서버 상태 확인 |

## 보안 주의
- 실제 MongoDB URI, 비밀번호, API 키를 코드에 직접 쓰지 마세요.
- `.env`를 GitHub에 업로드하지 마세요.
- 이미 공개된 적이 있는 DB 비밀번호는 교체하세요.
- MongoDB Atlas의 DB 사용자 비밀번호와 웹사이트 사용자 비밀번호는 별개입니다.

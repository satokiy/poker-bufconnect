# poker-bufconnect

Connect-RPCを使用したPokerアプリケーション

## Setup

### direnv

protoc-gen-es へのパスを通すために以下を設定します。

```sh
export PATH=$PATH:$(pwd)/frontend/node_modules/.bin
```

### 依存関係のインストール

```sh
# Frontend
cd frontend
npm install

# Backend
cd backend
go mod download
```

## 動作確認方法

### Backend

バックエンドサーバーを起動します（デフォルトポート: 8080）

```sh
cd backend
go run cmd/server/main.go
```

サーバーが起動すると、Connect-RPCのエンドポイントが利用可能になります。

動作確認例（curlでGreetサービスを呼び出し）:
```sh
curl -X POST http://localhost:8080/greet.v1.GreetService/Greet \
  -H "Content-Type: application/json" \
  -d '{"name": "World"}'
```

### Frontend

フロントエンドの開発サーバーを起動します（デフォルトポート: 3000）

```sh
cd frontend
npm run dev
```

ブラウザで以下のURLにアクセスします:
- `http://localhost:3000`

### Protobuf コード生成

protoファイルを編集した後は、以下のコマンドでコードを再生成します:

```sh
buf generate
```

これにより、以下のファイルが生成されます:
- Backend: `backend/gen/`
- Frontend: `frontend/src/gen/`



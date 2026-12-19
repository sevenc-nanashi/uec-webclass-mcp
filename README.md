# uec-webclass-mcp

電通大のWebClassにアクセスするためのMCP。

## セットアップ

`aube install`で依存関係をインストールし、`aube run browser:install`でLightpandaをダウンロードしてください。

`.env.example`をコピーして`.env`を作成し、必要な環境変数を設定してください。

- `UEC_ID`：電通大のID（アルファベットを含む、`x2500000`）
- `UEC_PASSWORD`：電通大アカウントのパスワード
- `UEC_TOTP_URL`：TOTPのQRコードのURL（例：`otpauth://totp/axiole:xxxx?secret=xxxx&issuer=axiole`)

- `MCP_ALLOWED_HOSTS`（任意）：`Host` で既定の `localhost` などに加えて許可するホスト名（例：`MCP_ALLOWED_HOSTS=mcp,example.com`）
- `MCP_ALLOWED_ORIGINS`（任意）：`Origin` で既定の `localhost` などに加えて許可するホスト名（例：`MCP_ALLOWED_ORIGINS=app.example.com,admin.example.com`）

どちらもスキームやポートを含めず、ホスト名をカンマ区切りで指定します。

## Docker

`main`へのpushで`latest`、`v*`タグへのpushで同名のタグをGHCRに公開します。PRではビルドのみを実行します。

```sh
docker run --rm --init --env-file .env -p 127.0.0.1:3000:3000 ghcr.io/sevenc-nanashi/uec-webclass-mcp:latest
```

MCPエンドポイントは`http://localhost:3000/mcp`です。

ローカルでビルドする場合は`docker build -t uec-webclass-mcp .`を実行してください。

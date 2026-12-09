# iBORK project guide

iBORK is a Go service and React web UI for remote consoles, hardware
management, and telemetry.

| Task | Start here |
| --- | --- |
| Build or test the project | [Development](README.md#development) |
| Change backend services or provider integrations | [Go entry point](main.go) and [internal packages](internal/) |
| Change the browser UI | [Web source](web/src/) and [browser tests](web/tests/) |
| Find setup or operating instructions | [Documentation](docs/README.md) |
| Change packaging or service setup | [Deployment guide](docs/deployment.md) and [deployment files](deploy/) |

## Working rules

Keep changes minimal and maintainable using Ponytail.
Test authored code with language-appropriate lint, Ruff where Python exists,
duplication checks, security checks, and failure/timeout tests.
Never exercise destructive hardware operations without explicit approval.
Keep JetKVM firmware stock. Never commit credentials or local configuration.

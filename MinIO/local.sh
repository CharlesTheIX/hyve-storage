#!/bin/bash
# ----- #!/usr/bin/env bash

set -eo pipefail

install_mc() {
    if command -v mc >/dev/null 2>&1; then
        echo "✅ MinIO Client (mc) is already installed: $(mc --version)"
        return 0
    fi

    echo "⚙️  Installing MinIO Client (mc)..."

    OS=$(uname -s)
    ARCH=$(uname -m)
    INSTALL_PATH="/usr/local/bin/mc"

    case "$OS" in
        Linux*)
            case "$ARCH" in
                x86_64|amd64) ARCH_URL="linux-amd64" ;;
                aarch64|arm64) ARCH_URL="linux-arm64" ;;
                *) echo "❌ Unsupported architecture: $ARCH" && return 1 ;;
            esac
            URL="https://dl.min.io/client/mc/release/${ARCH_URL}/mc"
            ;;
        Darwin*)
            URL="https://dl.min.io/client/mc/release/darwin-amd64/mc"
            ;;
        MINGW*|MSYS*|CYGWIN*)
            echo "Detected Windows (Git Bash or WSL)"
            URL="https://dl.min.io/client/mc/release/windows-amd64/mc.exe"
            INSTALL_PATH="/usr/local/bin/mc.exe"
            ;;
        *)
            echo "❌ Unsupported OS: $OS"
            return 1
            ;;
    esac

    echo "📥 Downloading from: $URL"
    sudo curl -# -L -o "$INSTALL_PATH" "$URL" || { echo "❌ Download failed"; return 1; }
    sudo chmod +x "$INSTALL_PATH"

    if command -v mc >/dev/null 2>&1; then
        echo "✅ Installed successfully: $(mc --version)"
    else
        echo "❌ Installation failed. Please check permissions or PATH."
    fi
}

install_mc

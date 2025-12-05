#!/bin/bash

set -eo pipefail

SCRIPT_NAME="hyve"
MC_ALIAS="hyveminio"
MINIO_PORT="9000"
VERSION="v0.0.1"

# -----------------------------------------------
# COMMANDS
# -----------------------------------------------
help() {
  echo "Usage: $SCRIPT_NAME <command? [args]"
  echo ""
  echo "Commands:"
  echo "-h | --help"
  echo "    Description: Display the current content"
  echo "-v | --version"
  echo "    Description: Display the tool version"
  echo "minio <ACTION> [B]"
  echo "    Description: "
  echo ""
  exit 1
}

minIO() {
  local ACTION="$1"
  local B="$2"

  if [ -z "$ACTION" ]; then
    echo "ERROR: Missing parameter ACTION"
    echo ""
    exit 1
  fi

  case "$ACTION" in 
    setup)
      echo "Setting up MinIO..."
      wget https://dl.min.io/client/mc/release/linux-amd64/mc
      chmod +x mc
      sudo mv mc /usr/local/bin
      source ~/.bashrc
      set_mc_alias

      sudo chown -R hyveadmin:hyveadmin /data
      sudo chmod u+rwx /data
      echo "Starting MinIo instance..."
      minio server --address 0.0.0.0:$MINIO_PORT /data
      echo ""
      exit 1
      ;;
    list-buckets) 
      echo "Listing MinIO Buckets..."
      mc ls "$MC_ALIAS"
      echo ""
      exit 1
      ;;
    *) echo "Unknown MinIO ACTION $ACTION" ;;
  esac

  echo ""
  exit 1
}

set_mc_alias() {
  local MINIO_ROOT_USER="minioadmin"
  local MINIO_ROOT_PASSWORD="minioadmin"
  mc alias set $MC_ALIAS http://127.0.0.1:$MINIO_PORT $MINIO_ROOT_USER $MINIO_ROOT_PASSWORD
}

version() {
  echo "$VERSION"
  echo ""
  exit 1
}

# -----------------------------------------------
# MAIN
# -----------------------------------------------
if [ $# -lt 1 ]; then
  help
fi

COMMAND=$1
shift

case "$COMMAND" in
  -h|--help) help ;;
  -v|--version) version ;;
  minio) minio "$@" ;;
  *) echo "Unknown command: $COMMAND"; echo ""; help ;;
esac

# chmod +x ~/.hyve/setup.sh
# alias hyve='~/.hyve/setup.sh'


# mc alias set myminio http://127.0.0.1:9000 minioadmin minioadmin
# mc admin user add myminio alice alicepassword
# mc admin policy set myminio writeonly-policy user=alice
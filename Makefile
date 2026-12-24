# Albumcito Facilito — Makefile
#
# Loads the project .env file and runs Claude Code with those variables
# available in the environment (e.g. STITCH_KEY for the Stitch MCP server).

# Project root directory
ROOT := $(dir $(abspath $(lastword $(MAKEFILE_LIST))))

# ---------------------------------------------------------------------------
# Load environment variables from .env
# ---------------------------------------------------------------------------
ENV_FILE := $(ROOT).env

ifeq ($(wildcard $(ENV_FILE)),)
$(error .env file not found at $(ENV_FILE))
endif

# Read .env into make, then export every variable so child processes (claude)
# see them. Lines starting with # are comments; blank lines are ignored.
include $(ENV_FILE)
export $(shell sed -n 's/^[[:space:]]*\([A-Za-z_][A-Za-z0-9_]*\)=.*/\1/p' $(ENV_FILE))

# ---------------------------------------------------------------------------
# Targets
# ---------------------------------------------------------------------------
.PHONY: claude help

claude: ## Run Claude Code with the project environment loaded
	claude

help: ## Show available targets
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' Makefile \
		| sort \
		| awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-14s\033[0m %s\n", $$1, $$2}'

.DEFAULT_GOAL := help

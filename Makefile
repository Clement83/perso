SSH_USER := $(shell id -u)
SSH_GROUP := $(shell id -g)
NODE_IMAGE := node:22.5-slim
WORKDIR := /usr/app

# ===============================
# 🚀 Bootstrapping & Dev
# ===============================

vite-create:
	@echo "Scaffolding Vite + React app..."
	@docker run -it --rm --network=host \
		-u $(SSH_USER):$(SSH_GROUP) \
		-v $(shell pwd):$(WORKDIR) \
		-w $(WORKDIR) \
		$(NODE_IMAGE) npm create vite@latest . -- --template react

npm-install:
	@echo "Installing dependencies..."
	@docker run -it --rm --network=host \
		-u $(SSH_USER):$(SSH_GROUP) \
		-v $(shell pwd):$(WORKDIR) \
		-w $(WORKDIR) \
		$(NODE_IMAGE) npm install

dev:
	@echo "Starting Vite dev server..."
	@docker run -it --rm \
		-u $(SSH_USER):$(SSH_GROUP) \
		-v $(shell pwd):$(WORKDIR) \
		-w $(WORKDIR) \
		-p 10000:5173 \
		$(NODE_IMAGE) npm run dev

build:
	@echo "Building the app..."
	@docker run -it --rm --network=host \
		-u $(SSH_USER):$(SSH_GROUP) \
		-v $(shell pwd):$(WORKDIR) \
		-w $(WORKDIR) \
		$(NODE_IMAGE) npm run build

sh:
	@echo "Opening shell inside Node container..."
	@docker run -it --rm --network=host \
		-u $(SSH_USER):$(SSH_GROUP) \
		-v $(shell pwd):$(WORKDIR) \
		-w $(WORKDIR) \
		$(NODE_IMAGE) sh

clean:
	@echo "Cleaning node_modules and dist..."
	rm -rf node_modules dist


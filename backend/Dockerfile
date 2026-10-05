FROM debian:bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    verilog \
    yosys \
    && rm -rf /var/lib/apt/lists/*

# Run as non-root user to limit blast radius of container escapes
RUN useradd --no-create-home --shell /bin/false sandbox
USER sandbox

WORKDIR /sandbox

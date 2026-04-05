#!/bin/bash
set -e

echo "Building Docker image..."
docker build -t api:latest .

echo "Testing container..."
docker run -d --name api-test -p 3009:3009 api:latest
sleep 5

if curl -f http://localhost:3009/api/health; then
    echo "Health check passed!"
    docker stop api-test
    docker rm api-test
else
    echo "Health check failed!"
    docker logs api-test
    docker stop api-test
    docker rm api-test
    exit 1
fi

echo "All checks passed!"
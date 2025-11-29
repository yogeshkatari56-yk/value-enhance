#!/bin/bash

# PropValue GitHub Deployment Script
# Run this script to automatically push your app to GitHub

set -e

echo "🚀 PropValue GitHub Deployment"
echo "================================"

# Read GitHub username and repository name
read -p "Enter your GitHub username: " GITHUB_USER
read -p "Enter repository name (default: propvalue): " REPO_NAME
REPO_NAME=${REPO_NAME:-propvalue}

# Configure git
echo "📝 Configuring Git..."
git config --global user.name "PropValue Developer" 2>/dev/null || git config user.name "PropValue Developer"
git config --global user.email "dev@propvalue.com" 2>/dev/null || git config user.email "dev@propvalue.com"

# Initialize repository
echo "📦 Initializing repository..."
if [ ! -d .git ]; then
    git init
    echo "✓ Git repository initialized"
else
    echo "✓ Git repository already exists"
fi

# Add all files
echo "📝 Adding files..."
git add .
echo "✓ Files staged"

# Create initial commit
echo "💾 Creating commit..."
if git commit -m "Initial commit: PropValue - AI-driven Property Evaluation System" 2>/dev/null || true; then
    echo "✓ Commit created"
else
    echo "⚠ No new files to commit (repository may already have commits)"
fi

# Set main branch
echo "🌿 Setting main branch..."
git branch -M main
echo "✓ Main branch set"

# Add remote
REMOTE_URL="https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
echo "🔗 Adding remote: $REMOTE_URL"

# Remove existing remote if it exists
git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE_URL"
echo "✓ Remote added"

# Push to GitHub
echo "📤 Pushing to GitHub..."
echo "⚠ You will be prompted for your GitHub credentials"
echo "   Use your GitHub username and Personal Access Token (not your password)"
echo ""
git push -u origin main

echo ""
echo "✅ SUCCESS! Your app is now on GitHub!"
echo "📍 Repository URL: https://github.com/${GITHUB_USER}/${REPO_NAME}"
echo ""
echo "Next steps:"
echo "1. Go to https://github.com/${GITHUB_USER}/${REPO_NAME}"
echo "2. Verify all files are there"
echo "3. Add a description in the repository settings"

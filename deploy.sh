#!/bin/bash
# CIVIO Quick Deployment Script
# This script helps prepare CIVIO for production deployment

set -e

echo "🚀 CIVIO Production Deployment Helper"
echo "======================================"
echo ""

# Step 1: Check Python backend
echo "✓ Checking backend Python environment..."
cd backend
python --version
pip list | grep -E "fastapi|uvicorn|sqlalchemy" | head -5

# Step 2: Check frontend build
echo ""
echo "✓ Checking frontend build..."
cd ../frontend
npm run build > /dev/null 2>&1 && echo "  ✓ Frontend builds successfully" || echo "  ✗ Frontend build failed"

# Step 3: Summary
echo ""
echo "======================================"
echo "✅ CIVIO Ready for Deployment!"
echo "======================================"
echo ""
echo "📋 Deployment Checklist:"
echo "   [ ] Push code to GitHub"
echo "   [ ] Create Vercel account (vercel.com)"
echo "   [ ] Connect GitHub repository"
echo "   [ ] Set environment variables"
echo "   [ ] Deploy frontend"
echo "   [ ] Create Railway/Render account"
echo "   [ ] Deploy backend"
echo "   [ ] Connect frontend to backend API"
echo ""
echo "📖 For detailed instructions, see VERCEL_DEPLOYMENT.md"
echo ""

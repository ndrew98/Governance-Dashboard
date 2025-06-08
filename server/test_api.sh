#!/bin/bash

# Base URL of the API
BASE_URL="http://localhost:1337"

# Sample user credentials
EMAIL="testuser@example.com"
PASSWORD="TestPassword123!"

echo "=== Register User ==="
curl -X POST "$BASE_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"'"$EMAIL"'","password":"'"$PASSWORD"'"}'
echo -e "\n"

echo "=== Login User ==="
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"'"$EMAIL"'","password":"'"$PASSWORD"'"}')
echo "$LOGIN_RESPONSE"
TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"token":"[^"]*' | grep -o '[^"]*$')

if [ -z "$TOKEN" ]; then
  echo "Login failed, cannot proceed with protected routes."
  exit 1
fi

echo "JWT Token: $TOKEN"
AUTH_HEADER="Authorization: Bearer $TOKEN"
echo -e "\n"

echo "=== Forgot Password ==="
curl -X POST "$BASE_URL/api/auth/forgot-password" \
  -H "Content-Type: application/json" \
  -d '{"email":"'"$EMAIL"'"}'
echo -e "\n"

echo "=== Reset Password (simulate) ==="
curl -X POST "$BASE_URL/api/auth/reset-password" \
  -H "Content-Type: application/json" \
  -d '{"token":"SAMPLETOKEN","newPassword":"NewPassword123!"}'
echo -e "\n"

echo "=== Change Password (protected) ==="
curl -X POST "$BASE_URL/api/auth/change-password" \
  -H "Content-Type: application/json" \
  -H "$AUTH_HEADER" \
  -d '{"oldPassword":"'"$PASSWORD"'","newPassword":"NewPassword123!"}'
echo -e "\n"

echo "=== Protected Test Route ==="
curl -X GET "$BASE_URL/api/auth/protected" \
  -H "$AUTH_HEADER"
echo -e "\n"

echo "=== Get All Policies (protected) ==="
curl -X GET "$BASE_URL/api/policies/" \
  -H "$AUTH_HEADER"
echo -e "\n"

echo "=== Create Policy (protected) ==="
curl -X POST "$BASE_URL/api/policies/" \
  -H "Content-Type: application/json" \
  -H "$AUTH_HEADER" \
  -d '{"title":"Sample Policy","description":"Policy description"}'
echo -e "\n"

echo "=== Update Policy (protected) ==="
curl -X PUT "$BASE_URL/api/policies/1" \
  -H "Content-Type: application/json" \
  -H "$AUTH_HEADER" \
  -d '{"title":"Updated Policy","description":"Updated description"}'
echo -e "\n"

echo "=== Delete Policy (protected) ==="
curl -X DELETE "$BASE_URL/api/policies/1" \
  -H "$AUTH_HEADER"
echo -e "\n"

echo "=== Get All Risks (protected) ==="
curl -X GET "$BASE_URL/api/risks/" \
  -H "$AUTH_HEADER"
echo -e "\n"

echo "=== Create Risk (protected) ==="
curl -X POST "$BASE_URL/api/risks/" \
  -H "Content-Type: application/json" \
  -H "$AUTH_HEADER" \
  -d '{"name":"Sample Risk","description":"Risk description"}'
echo -e "\n"

echo "=== Update Risk (protected) ==="
curl -X PUT "$BASE_URL/api/risks/1" \
  -H "Content-Type: application/json" \
  -H "$AUTH_HEADER" \
  -d '{"name":"Updated Risk","description":"Updated description"}'
echo -e "\n"

echo "=== Delete Risk (protected) ==="
curl -X DELETE "$BASE_URL/api/risks/1" \
  -H "$AUTH_HEADER"
echo -e "\n"

echo "=== Dashboard Metrics (protected) ==="
curl -X GET "$BASE_URL/api/dashboard/metrics" \
  -H "$AUTH_HEADER"
echo -e "\n"

echo "=== Health Check ==="
curl -X GET "$BASE_URL/"
echo -e "\n"

echo "=== All tests completed ==="

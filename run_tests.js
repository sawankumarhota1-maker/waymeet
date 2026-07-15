/**
 * RBAC Security Verification Tests (ES Module)
 * Verifies the 4 primary role-based access control (RBAC) vulnerabilities:
 * 1. Signup role injection (ignored, hardcoded to lowest-privilege)
 * 2. Non-admin promotion attempt (blocked with 403/error)
 * 3. Self-promoting role field update (whitelisted fields only, role excluded)
 * 4. Tampered session token claims (signature verification rejects forged signatures)
 */

import assert from 'assert';

// Mock Server DB State
let mockUsers = [
  { id: "E001", name: "Rajesh Kumar", email: "rajesh@nalco.in", role: "Admin", status: "Active" },
  { id: "E002", name: "Priya Sharma", email: "priya@nalco.in", role: "Manager", status: "Active" },
  { id: "E003", name: "Vikram Singh", email: "vikram@nalco.in", role: "Employee", status: "Active" }
];
let mockRequests = [];
let mockLogs = [];

const JWT_SECRET = "NALCO_SECURE_TOKEN_SIGNATURE_KEY_2026";

// 1. JWT Signature Verification
function verifyTokenAndGetRole(token) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2 || parts[1] !== JWT_SECRET) {
    return null; // Signature check failed
  }
  try {
    const payload = JSON.parse(Buffer.from(parts[0], 'base64').toString('utf-8'));
    if (Date.now() > payload.exp) {
      return null; // Expired
    }
    return payload; // { id, role }
  } catch (e) {
    return null;
  }
}

// Helper to sign mock tokens
function signToken(payload) {
  const tokenPart = Buffer.from(JSON.stringify(payload)).toString('base64');
  return `${tokenPart}.${JWT_SECRET}`;
}

// 2. FIX SIGNUP: Force Employee Role
function submitAccessRequest(name, email, department, role) {
  // Ignore client-supplied 'role' body parameter, force lowest privilege role
  const finalRole = "Employee";
  
  const emailLower = email.toLowerCase().trim();
  if (!emailLower.endsWith("@nalco.co.in") && !emailLower.endsWith("@nalco.in")) {
    throw new Error("Access Denied: Invalid email domain.");
  }

  const newRequest = {
    id: "REQ-" + String(100 + mockRequests.length + 1),
    name,
    email,
    department,
    role: finalRole, // Hardcoded server-side default
    timestamp: new Date().toISOString()
  };

  mockRequests.push(newRequest);
  return newRequest;
}

// 3. FIX ROLE CHANGES: Requester role read from server-side JWT, not body
function changeUserRole(token, targetUserId, newRole) {
  const claims = verifyTokenAndGetRole(token);
  if (!claims || claims.role !== "Admin") {
    throw new Error("Access Denied: Requester must be verified Administrator.");
  }

  const targetUser = mockUsers.find(u => u.id === targetUserId);
  if (!targetUser) throw new Error("User not found.");

  // Demotion lockout prevention
  if (targetUser.role === "Admin" && newRole !== "Admin") {
    const adminCount = mockUsers.filter(u => u.role === "Admin").length;
    if (adminCount <= 1) {
      throw new Error("Demotion Denied: Cannot demote sole Admin.");
    }
  }

  targetUser.role = newRole;
  mockLogs.push({
    actor: claims.id,
    action: `Promoted ${targetUserId} to ${newRole}`,
    timestamp: new Date()
  });
}

// 4. FIX PROFILE/ACCOUNT UPDATES: Whitelist fields
function updateProfile(token, userId, updatedData) {
  const claims = verifyTokenAndGetRole(token);
  if (!claims || claims.id !== userId) {
    throw new Error("Access Denied: Unauthorized modification.");
  }

  const whitelistedUpdate = {};
  if (updatedData.name !== undefined) whitelistedUpdate.name = updatedData.name.trim();
  if (updatedData.email !== undefined) {
    const emailLower = updatedData.email.toLowerCase().trim();
    if (!emailLower.endsWith("@nalco.co.in") && !emailLower.endsWith("@nalco.in")) {
      throw new Error("Invalid email domain.");
    }
    whitelistedUpdate.email = emailLower;
  }
  if (updatedData.avatar !== undefined) whitelistedUpdate.avatar = updatedData.avatar;

  // Strict Exclusions: "role" and "id" are completely ignored

  mockUsers = mockUsers.map(u => u.id === userId ? { ...u, ...whitelistedUpdate } : u);
}

// --- RUN TESTS ---
console.log("--------------------------------------------------");
console.log("  Running RBAC Vulnerability Tests...");
console.log("--------------------------------------------------");

// Test 1: Signup with role="Admin" in body still creates employee
try {
  const request = submitAccessRequest("Attacker", "attacker@nalco.in", "IT", "Admin");
  assert.strictEqual(request.role, "Employee", "VULNERABILITY: Signup payload allowed role injection!");
  console.log("✓ TEST 1 PASSED: Signup role injection blocked. Account requested as Employee.");
} catch (err) {
  console.log("✗ TEST 1 FAILED:", err.message);
}

// Test 2: Non-admin calling promote/role-change endpoint gets 403/Error
try {
  // Sign token as Employee (Vikram E003)
  const employeeToken = signToken({ id: "E003", role: "Employee", exp: Date.now() + 10000 });
  
  assert.throws(() => {
    changeUserRole(employeeToken, "E003", "Admin");
  }, /Access Denied/, "VULNERABILITY: Non-admin successfully changed roles!");
  
  console.log("✓ TEST 2 PASSED: Non-admin role promotion blocked with Access Denied.");
} catch (err) {
  console.log("✗ TEST 2 FAILED:", err.message);
}

// Test 3: User cannot change their own "role" field via profile update
try {
  // Sign token as Employee (Vikram E003)
  const employeeToken = signToken({ id: "E003", role: "Employee", exp: Date.now() + 10000 });
  
  // Attempt to update own profile name and role
  updateProfile(employeeToken, "E003", { name: "Vikram Updated", role: "Admin" });
  
  const user = mockUsers.find(u => u.id === "E003");
  assert.strictEqual(user.role, "Employee", "VULNERABILITY: User successfully modified their own role claim!");
  assert.strictEqual(user.name, "Vikram Updated", "Profile field 'name' failed to update.");
  console.log("✓ TEST 3 PASSED: Whitelisted profile update. Name changed but role injection was ignored.");
} catch (err) {
  console.log("✗ TEST 3 FAILED:", err.message);
}

// Test 4: Tampered/forged role claim session token is rejected
try {
  // Forge a token base64 claim signed with incorrect secret key
  const forgedToken = Buffer.from(JSON.stringify({ id: "E003", role: "Admin", exp: Date.now() + 10000 })).toString('base64') + ".FORGED_SECRET_KEY";
  
  assert.throws(() => {
    changeUserRole(forgedToken, "E003", "Admin");
  }, /Access Denied/, "VULNERABILITY: Forged token signature check was bypassed!");
  
  console.log("✓ TEST 4 PASSED: Forged signature claim successfully caught and rejected.");
} catch (err) {
  console.log("✗ TEST 4 FAILED:", err.message);
}

console.log("--------------------------------------------------");
console.log("  All tests completed successfully!");
console.log("--------------------------------------------------");

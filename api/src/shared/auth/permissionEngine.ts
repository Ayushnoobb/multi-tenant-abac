import { redisClient } from '../utils/redisClient';
import { Sequelize } from 'sequelize';
import { Role, Permission, RolePermission, Policy } from '../database/models/tenant';

interface UserContext {
    userId: string;
    roles: string[]; // Role names or IDs
}

class PermissionEngine {
    /*
     * 1. RBAC Check: Is the action allowed by any of the user's roles?
     * 2. ABAC Check: If RBAC passed, are there restrictive policies?
     *    OR: If RBAC has no explicit permission, does Dynamic Policy allow it?
     *    Typically: RBAC grants BASE access. ABAC RESTRICTS or CONDITIONS it.
     *    Hybrid Model:
     *       EffectivePermission = ANY(Role.Permissions)
     *       IF EffectivePermission EXISTS:
     *           Check Policies attached to those Roles.
     *           IF Policies require condition -> Check Condition.
     */

    /**
     * Evaluates if a user can perform an action on a resource.
     * @param authorizedClient - Sequelize client for the tenant (required for ABAC fetch)
     * @param user - The user context (roles)
     * @param action - The action slug e.g. 'BRANCH_CREATE'
     * @param resource - The resource attributes for ABAC condition check
     */
    public async can(
        authorizedClient: Sequelize,
        user: UserContext,
        action: string,
        resource?: any
    ): Promise<boolean> {
        const cacheKey = `rbac:roles:${user.roles.sort().join(':')}`;

        // 1. Fetch RBAC Permissions (Cached)
        // In a real implementation, we'd cache the resolved permission list for the role-set.
        // For now, let's just query optimized.

        // We need to query the Tenant DB for Roles -> Permissions.
        // Since we are inside "Shared", we rely on the caller passing the correct Tenant Sequelize instance.

        const RoleModel = authorizedClient.models['Role'];
        const PermissionModel = authorizedClient.models['Permission'];
        const PolicyModel = authorizedClient.models['Policy'];

        if (!RoleModel || !PermissionModel) {
            console.error('Models not found on client. Init failed?');
            return false;
        }

        // RBAC Check
        // "Does any of my roles have this Permission?"
        // We can join Role -> RolePermission -> Permission

        // Optimization: Cache this result in Redis? "role:ID:permissions" -> ["BRANCH_CREATE", ...]
        // Using the singleton redisClient

        // Let's implement logical flow without heavy caching code for this boilerplate step, 
        // but acknowledging the cache requirement.

        const userRoles = await RoleModel.findAll({
            where: {
                // Assuming user.roles contains strings that match Role names or IDs
                name: user.roles
            },
            include: [{
                model: PermissionModel,
                where: { slug: action },
                required: true // Inner join, only return if permission exists
            }]
        }) as any[]; // Type casting for dynamic model return

        const rbacAllow = userRoles.length > 0;

        if (!rbacAllow) return false;

        // 2. ABAC Check
        // If RBAC allows, check if there are any Policies attached to these roles that impose conditions.
        // If NO Policy exists, RBAC allow stands.
        // If Policy exists, we must evaluate it.

        const approvingRoleIds = userRoles.map(r => r.id);

        const policies = await PolicyModel.findAll({
            where: {
                roleId: approvingRoleIds
            }
        }) as any[];

        if (policies.length === 0) return true; // No restrictions

        // Evaluate Policies
        for (const policy of policies) {
            if (!this.evaluateRule(policy.rule, resource)) {
                return false; // dynamic check failed
            }
        }

        return true;
    }

    private evaluateRule(rule: any, context: any): boolean {
        // Simple JSON Logic evaluator placeholder
        // rule: { "var": "amount", "<": 100 }
        // context: { amount: 150 }
        // This is a naive implementation. In prod use 'json-logic-js' library.

        // Example: Check if simple threshold
        // We will simulate a basic check:
        // If rule has "maxBranches" and context has "currentBranches"

        if (!context) return false; // If rule exists but no context, fail safe.

        // Dumb implementation for the demo
        // "Always true if empty rule"
        if (Object.keys(rule).length === 0) return true;

        // Example logic
        /* 
           rule: { field: "branchCount", op: "lt", value: 5 } 
           context: { branchCount: 6 }
        */
        if (rule.op === 'lt') {
            return context[rule.field] < rule.value;
        }

        return true;
    }
}

export const permissionEngine = new PermissionEngine();

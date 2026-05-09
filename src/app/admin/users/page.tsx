import Link from "next/link";
import { getAdminSession } from "@/lib/admin/session";
import { listUsersForAdmin } from "@/lib/admin/users";
import { AdminUsersTable } from "@/components/admin/admin-users-table";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: { q?: string; deleted?: string };
}) {
  const session = await getAdminSession();
  const t = getDictionary(getLocaleFromCookieServer());
  if (!session) return null;
  const users = await listUsersForAdmin({
    search: searchParams.q,
    includeDeleted: searchParams.deleted === "1",
    limit: 80,
  });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{t.admin.pageUsersTitle}</h1>
          <p className="mt-1 text-sm text-black/60 dark:text-white/60">
            {t.admin.usersIntro}
          </p>
        </div>
        <Link
          href={
            searchParams.deleted === "1"
              ? "/admin/users"
              : "/admin/users?deleted=1"
          }
          className="text-sm underline"
        >
          {searchParams.deleted === "1"
            ? t.admin.hideDeleted
            : t.admin.showDeleted}
        </Link>
      </div>

      <form className="mt-6 flex flex-wrap gap-2" method="get">
        <input
          name="q"
          defaultValue={searchParams.q ?? ""}
          placeholder={t.admin.searchPlaceholder}
          className="min-w-[12rem] rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm dark:border-white/20"
        />
        {searchParams.deleted === "1" ? (
          <input type="hidden" name="deleted" value="1" />
        ) : null}
        <button
          type="submit"
          className="rounded-md border border-black/15 px-3 py-2 text-sm dark:border-white/20"
        >
          {t.admin.searchButton}
        </button>
      </form>

      <div className="mt-8">
        <AdminUsersTable
          users={users}
          sessionUserId={session.user.id}
          copy={{
            thEmail: t.admin.thEmail,
            thName: t.admin.thName,
            thRole: t.admin.thRole,
            thStatus: t.admin.thStatus,
            thActions: t.admin.thActions,
            statusActive: t.admin.statusActive,
            statusBanned: t.admin.statusBanned,
            statusDeleted: t.admin.statusDeleted,
            ban: t.admin.ban,
            unban: t.admin.unban,
            softDelete: t.admin.softDelete,
            restore: t.admin.restore,
            youLabel: t.admin.youLabel,
            addUser: t.admin.addUser,
            addUserModalTitle: t.admin.addUserModalTitle,
            addUserNameLabel: t.admin.addUserNameLabel,
            addUserEmailLabel: t.admin.addUserEmailLabel,
            addUserPasswordLabel: t.admin.addUserPasswordLabel,
            addUserRoleLabel: t.admin.addUserRoleLabel,
            addUserSubmit: t.admin.addUserSubmit,
            addUserCreating: t.admin.addUserCreating,
            addUserCancel: t.admin.addUserCancel,
            roleUpdating: t.admin.roleUpdating,
            toastRoleUpdated: t.admin.toastRoleUpdated,
            toastRoleFailed: t.admin.toastRoleFailed,
            toastUserCreated: t.admin.toastUserCreated,
            toastUserCreateFailed: t.admin.toastUserCreateFailed,
            rolesLoading: t.admin.rolesLoading,
          }}
        />
      </div>
    </div>
  );
}






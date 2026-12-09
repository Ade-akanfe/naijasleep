"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface UserProfile {
  id: string;
  full_name: string | null;
  email: string;
  profile_country: string;
}

const PAGE_SIZE = 12;

export default function UsersPage() {
  const supabase = useMemo(() => createClient(), []);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;

    const fetchUsers = async () => {
      setLoading(true);
      try {
        const from = (page - 1) * PAGE_SIZE;
        const to = from + PAGE_SIZE - 1;
        const { data, error, count } = await supabase
          .from("profiles")
          .select("id,full_name,email,profile_country", { count: "exact" })
          .eq("profile_country", "NGN")
          .ilike("full_name", `%${search.trim()}%`)
          .order("full_name", { ascending: true })
          .range(from, to);

        if (error) throw error;
        if (!active) return;

        const userCount = count ?? 0;
        const pageCount = Math.max(1, Math.ceil(userCount / PAGE_SIZE));
        setTotalUsers(userCount);
        setTotalPages(pageCount);

        if (page > pageCount) {
          setUsers([]);
          setPage(pageCount);
          return;
        }
        setUsers(data || []);
      } catch (error) {
        if (!active) return;
        console.error("Failed to fetch NGN profiles:", error);
        toast.error("Could not load Nigerian profiles.");
        setUsers([]);
        setTotalUsers(0);
        setTotalPages(1);
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchUsers();
    return () => {
      active = false;
    };
  }, [page, search, supabase]);

  const firstVisiblePage = Math.max(1, Math.min(page - 2, totalPages - 4));
  const visiblePages = Array.from(
    { length: Math.min(totalPages, 5) },
    (_, index) => firstVisiblePage + index,
  );

  return (
    <div className="space-y-6">
      <header className="rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-700 p-6 text-white shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-100">
          Admin directory
        </p>
        <h1 className="mt-2 text-3xl font-bold">Nigerian profiles</h1>
        <p className="mt-2 max-w-2xl text-sm text-emerald-50">
          Search and manage profiles set to NGN. Use the profile workspace to
          review bookings, payment methods, and submitted forms.
        </p>
      </header>

      <Card className="rounded-2xl border-slate-200 shadow-sm">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-lg">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <Input
              placeholder="Search profiles by name..."
              className="h-11 rounded-xl border-slate-200 pl-10"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </div>
          <p className="text-sm text-slate-500">
            {totalUsers} NGN {totalUsers === 1 ? "profile" : "profiles"}
          </p>
        </CardContent>
      </Card>

      {loading ? (
        <div className="flex min-h-56 items-center justify-center rounded-2xl border border-slate-200 bg-white">
          <Loader className="animate-spin text-emerald-700" />
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <h2 className="font-semibold text-slate-800">
            No NGN profiles found
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Try a different name or clear the search.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {users.map((user) => {
            const name = user.full_name?.trim() || "Unnamed profile";
            const initials =
              name === "Unnamed profile"
                ? "?"
                : name
                    .split(/\s+/)
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();

            return (
              <Link
                href={`/admin/profile/${user.id}`}
                key={user.id}
                className="group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Card className="h-full rounded-2xl border-slate-200 transition-all group-hover:-translate-y-0.5 group-hover:border-emerald-300 group-hover:shadow-md">
                  <CardHeader className="flex flex-row items-center gap-4 pb-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-900">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <CardTitle className="truncate text-lg text-slate-900">
                        {name}
                      </CardTitle>
                      <p className="mt-1 truncate text-sm text-slate-500">
                        {user.email}
                      </p>
                    </div>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                      NGN profile
                    </span>
                    <span className="text-sm font-semibold text-emerald-700 group-hover:text-emerald-900">
                      Open workspace
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}

      {totalUsers > PAGE_SIZE && (
        <nav
          aria-label="Profile pagination"
          className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row"
        >
          <p className="text-sm text-slate-500">
            Showing {(page - 1) * PAGE_SIZE + 1}–
            {Math.min(page * PAGE_SIZE, totalUsers)} of {totalUsers}
          </p>
          <div className="flex items-center gap-1">
            <Button
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              variant="outline"
              size="sm"
            >
              Previous
            </Button>
            {visiblePages.map((pageNumber) => (
              <Button
                key={pageNumber}
                aria-current={pageNumber === page ? "page" : undefined}
                aria-label={`Page ${pageNumber}`}
                onClick={() => setPage(pageNumber)}
                variant={pageNumber === page ? "default" : "outline"}
                size="sm"
              >
                {pageNumber}
              </Button>
            ))}
            <Button
              aria-label="Next page"
              disabled={page >= totalPages}
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              variant="outline"
              size="sm"
            >
              Next
            </Button>
          </div>
        </nav>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
}

export default function UsersPage() {
  const supabase = createClient();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 12; // 12 users per page

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);

      // Count total
      const { count } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true })
        .ilike("full_name", `%${search}%`);

      if (count) setTotalPages(Math.ceil(count / limit));

      // Paginated fetch
      const from = (page - 1) * limit;
      const to = from + limit - 1;

      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, email")
        .ilike("full_name", `%${search}%`)
        .order("full_name", { ascending: true })
        .range(from, to);

      if (error) console.error(error);
      else setUsers(data || []);

      setLoading(false);
    };

    fetchUsers();
  }, [page, search]);

  return (
    <div className="">
      <h1 className="text-2xl font-bold mb-6">All Users</h1>

      {/* Search Bar */}
      <div className="relative w-full max-w-md mb-6">
        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        <Input
          placeholder="Search users..."
          className="pl-10"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {loading ? (
        <div
          className="flex justify-center items-center w-full h-full "
          color="purple"
        >
          <Loader className="animate-spin" />
        </div>
      ) : users.length === 0 ? (
        <p className="text-gray-500">No users found.</p>
      ) : (
        <div className="flex justify-center gap-5 flex-wrap w-full">
          {users.map((user) => {
            const initials = user.full_name
              ? user.full_name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
              : "?";

            return (
              <Link
                href={`/admin/profile/${user.id}`}
                key={user.id}
                className="w-[100%] lg:w-[45%] 2xl:w-[32%]"
              >
                <Card className="hover:shadow-sm transition-shadow duration-200 cursor-pointer  w-full ">
                  <CardHeader className="flex flex-row items-center gap-4">
                    {user.avatar_url ? (
                      <Image
                        fill
                        src={user.avatar_url}
                        alt={user.full_name}
                        className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-emerald-700 text-white font-bold text-lg leading-none flex-shrink-0">
                        {initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <CardTitle className="text-lg truncate">
                        {user.full_name}
                      </CardTitle>
                      <p className="text-sm text-gray-500 truncate">
                        {user.email}
                      </p>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-6 gap-3">
          <Button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            variant="outline"
          >
            Previous
          </Button>

          <span>
            Page {page} of {totalPages}
          </span>

          <Button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            variant="outline"
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}

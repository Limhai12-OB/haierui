"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type ProfileStat = { label: string; value: string };

type ProfileCardProps = {
  name: string;
  /** Job title or short bio line. */
  role: string;
  /** Image URL. Falls back to initials on a gradient. */
  avatarUrl?: string;
  /** Follower count before the viewer follows. */
  followers: number;
  /** Extra numbers shown next to followers. */
  stats?: ProfileStat[];
  defaultFollowing?: boolean;
  onFollowChange?: (following: boolean) => void;
  className?: string;
};

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
// Exact below 10k so a single follow is visible; compact above.
const formatCount = (n: number) => (n < 10_000 ? n.toLocaleString("en") : compact.format(n));

/** A profile card with a follow button that updates the follower count with a rolling number. */
export function ProfileCard({
  name,
  role,
  avatarUrl,
  followers,
  stats = [],
  defaultFollowing = false,
  onFollowChange,
  className = "",
}: ProfileCardProps) {
  const [following, setFollowing] = useState(defaultFollowing);
  const count = followers + (following && !defaultFollowing ? 1 : 0) - (!following && defaultFollowing ? 1 : 0);
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  function toggle() {
    setFollowing(!following);
    onFollowChange?.(!following);
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`group w-72 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-zinc-900 ${className}`}
    >
      <div className="h-20 bg-gradient-to-br from-orange-400 via-pink-500 to-violet-500" />
      <div className="px-5 pb-5">
        <motion.div
          className="-mt-10 size-20 overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-orange-500 to-pink-500 dark:border-zinc-900"
          whileHover={{ scale: 1.06, rotate: -3 }}
        >
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatarUrl} alt="" className="size-full object-cover" />
          ) : (
            <span className="grid size-full place-items-center text-xl font-semibold text-white">{initials}</span>
          )}
        </motion.div>

        <div className="mt-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-zinc-900 dark:text-white">{name}</h3>
            <p className="truncate text-sm text-zinc-500">{role}</p>
          </div>
          <motion.button
            type="button"
            onClick={toggle}
            aria-pressed={following}
            whileTap={{ scale: 0.94 }}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              following
                ? "border border-zinc-200 bg-transparent text-zinc-800 hover:bg-zinc-50 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white/5"
                : "bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            }`}
          >
            {following ? "Following" : "Follow"}
          </motion.button>
        </div>

        <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-zinc-100 pt-4 text-center dark:border-white/5">
          <div>
            <dt className="text-xs text-zinc-500">Followers</dt>
            <dd className="relative h-6 overflow-hidden font-semibold tabular-nums text-zinc-900 dark:text-white">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={count}
                  className="block"
                  initial={{ y: following ? 20 : -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: following ? -20 : 20, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                >
                  {formatCount(count)}
                </motion.span>
              </AnimatePresence>
            </dd>
          </div>
          {stats.slice(0, 2).map((stat) => (
            <div key={stat.label}>
              <dt className="text-xs text-zinc-500">{stat.label}</dt>
              <dd className="h-6 font-semibold tabular-nums text-zinc-900 dark:text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.div>
  );
}

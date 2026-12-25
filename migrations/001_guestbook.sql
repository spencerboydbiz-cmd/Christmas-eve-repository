create table if not exists guestbook_entries (
  id text primary key,
  name text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists premiere_reactions (
  emoji text primary key,
  count integer not null default 0
);

insert into premiere_reactions (emoji, count)
values
  ('heart', 0),
  ('tree', 0),
  ('tear', 0),
  ('cheers', 0)
on conflict (emoji) do nothing;

create index if not exists guestbook_entries_created_at_idx
  on guestbook_entries (created_at desc);

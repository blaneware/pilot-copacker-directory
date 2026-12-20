create table if not exists inquiries (
  id bigserial primary key,
  kind text not null,
  name text not null,
  email text not null,
  company text,
  phone text,
  facility_slug text,
  facility_name text,
  state text,
  website text,
  product_format text,
  target_quantity text,
  message text not null,
  featured_interest boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
create index if not exists inquiries_email_created_idx on inquiries (email, created_at desc);

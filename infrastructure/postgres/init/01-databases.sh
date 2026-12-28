#!/bin/sh
set -eu
# PostgreSQL runs this script only on first initialization of its named volume.
for service in discovery studio brands admin spotlight; do
  user="${service}_user"
  db="${service}_db"
  pass="local_${service}_only"
  psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname postgres --set=db="$db" --set=user="$user" --set=pass="$pass" <<'SQL'
SELECT format('CREATE ROLE %I LOGIN CREATEDB PASSWORD %L', :'user', :'pass') WHERE NOT EXISTS (SELECT FROM pg_roles WHERE rolname = :'user') \gexec
-- Local-only: CREATEDB lets `prisma migrate dev` create its temporary shadow database.
-- Production roles should not have CREATEDB; use `prisma migrate deploy` there.
SELECT format('ALTER ROLE %I LOGIN CREATEDB', :'user') \gexec
SELECT format('CREATE DATABASE %I OWNER %I', :'db', :'user') WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = :'db') \gexec
SQL
  # Database isolation: only the owner (and superusers) may connect.
  psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname postgres --set=db="$db" --set=user="$user" <<'SQL'
SELECT format('REVOKE CONNECT ON DATABASE %I FROM PUBLIC', :'db') \gexec
SELECT format('GRANT CONNECT ON DATABASE %I TO %I', :'db', :'user') \gexec
SQL
done

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname postgres <<'SQL'
SELECT format('CREATE ROLE kc_user LOGIN PASSWORD %L', 'local_identity_only_change_me') WHERE NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'kc_user') \gexec
SELECT format('CREATE DATABASE identity_db OWNER kc_user') WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'identity_db') \gexec
SQL
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname postgres <<'SQL'
REVOKE CONNECT ON DATABASE identity_db FROM PUBLIC;
GRANT CONNECT ON DATABASE identity_db TO kc_user;
SQL

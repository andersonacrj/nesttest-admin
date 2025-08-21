# Supabase Schema & RLS

1. Abra o SQL editor do Supabase e execute `db/schema.sql` (cole o conteúdo).
2. Crie seu usuário, faça login na aplicação e ele aparecerá na tabela `profiles` (se não existir, insira manualmente).
3. Dê o papel:
```sql
insert into public.profiles (id, email, role) values ('<auth_uid>','you@clinic.com','admin')
on conflict (id) do update set role = excluded.role, email = excluded.email;
```
4. (Opcional) Edite políticas conforme seu fluxo.

> **Aviso**: o seed insere 4 shipments de exemplo. Remova em produção.


Database Dev Password: `wr5+3:95$Gj£`
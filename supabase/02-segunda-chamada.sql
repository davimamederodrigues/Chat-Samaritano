-- Rodar uma vez no SQL Editor do Supabase (depois de tabelas.sql).
-- Permite o novo tipo de registro: pedido de segunda chamada de prova.
alter table registros drop constraint if exists registros_tipo_check;
alter table registros add constraint registros_tipo_check
  check (tipo in ('interessado', 'encaminhamento', 'segunda_chamada'));

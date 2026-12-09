-- Tabelas da Samara no Supabase.
-- Como usar: no painel do Supabase, abra "SQL Editor", cole este arquivo inteiro e clique em "Run".
-- Pode rodar mais de uma vez sem problema.

create table if not exists conversas (
  id uuid primary key,
  testador text not null,
  criada_em timestamptz not null default now()
);

create table if not exists mensagens (
  id uuid primary key default gen_random_uuid(),
  conversa_id uuid not null references conversas(id) on delete cascade,
  papel text not null check (papel in ('usuario', 'bia')),
  conteudo text not null,
  modelo text,
  tokens_entrada int,
  tokens_saida int,
  tokens_cache int,
  criada_em timestamptz not null default now()
);
create index if not exists mensagens_conversa_idx on mensagens (conversa_id, criada_em);

create table if not exists avaliacoes (
  id bigint generated always as identity primary key,
  mensagem_id uuid not null references mensagens(id) on delete cascade,
  testador text not null,
  nota smallint not null check (nota in (-1, 1)),
  comentario text,
  criada_em timestamptz not null default now(),
  unique (mensagem_id, testador)
);

create table if not exists registros (
  id bigint generated always as identity primary key,
  conversa_id uuid not null references conversas(id) on delete cascade,
  mensagem_id uuid references mensagens(id) on delete cascade,
  tipo text not null check (tipo in ('interessado', 'encaminhamento', 'segunda_chamada')),
  conteudo text not null,
  criada_em timestamptz not null default now()
);

-- Segurança: ninguém acessa pelo navegador. Só o servidor da Samara, com a chave secreta.
alter table conversas  enable row level security;
alter table mensagens  enable row level security;
alter table avaliacoes enable row level security;
alter table registros  enable row level security;

-- Visão pronta para a revisão: cada avaliação com a pergunta e a resposta da Samara.
create or replace view revisao_avaliacoes with (security_invoker = true) as
select
  a.criada_em,
  a.testador,
  case when a.nota = 1 then '👍' else '👎' end as nota,
  a.comentario,
  (
    select u.conteudo from mensagens u
    where u.conversa_id = m.conversa_id and u.papel = 'usuario' and u.criada_em <= m.criada_em
    order by u.criada_em desc limit 1
  ) as pergunta,
  m.conteudo as resposta_bia,
  m.conversa_id
from avaliacoes a
join mensagens m on m.id = a.mensagem_id
order by a.criada_em desc;

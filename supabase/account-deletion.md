# Pedidos de exclusão do PosOp Monitor

Em **Conta e suporte**, o paciente ou médico escolhe **Solicitar exclusão da conta** e confirma. A tela também está disponível antes de aceitar o TCLE. A conta permanece ativa durante a análise.

## Acompanhar a fila

No projeto RecoveryTrack, a equipe autorizada deve consultar **Table Editor → public → account_deletion_requests**. Cada linha é um pedido em aberto. Ordene por `requested_at` do mais antigo para o mais recente. O registro contém apenas a data e o identificador da conta. O app não envia alertas por e-mail. Verifique também o canal alternativo [posopmonitor@gmail.com](mailto:posopmonitor@gmail.com).

1. Localize a conta pelo `user_id`, que corresponde a `profiles.id` e ao identificador no Supabase Auth. O paciente pode ter um e-mail técnico. Use um contato já validado do titular.
2. Confirme a identidade e a intenção de excluir a conta por um canal independente. O login do paciente por telefone, por si só, não comprova a identidade. Não solicite senhas, CPF, fotos ou informações clínicas por e-mail.
3. Comunique o prazo de conclusão e quais registros precisarão ser preservados, com o motivo. Se o titular desistir ou negar a autoria, confirme isso por canal seguro e encerre apenas o pedido correspondente na fila.
4. Após a validação, o responsável avalia a guarda obrigatória dos registros, os vínculos com outros usuários e a continuidade do acompanhamento. Separe a retirada do consentimento de pesquisa da exclusão da conta. Encaminhe ao responsável técnico a revogação das sessões e a exclusão da conta e dos dados que podem ser apagados, incluindo arquivos do Storage. Remover o acesso, por si só, mantém dados e arquivos no serviço.
5. Verifique a conclusão e informe o titular pelo canal validado. A remoção da conta no Auth retira o pedido da fila automaticamente. Excluir uma linha da fila não exclui a conta.

## Verificação técnica

A migração `20261218192831_create_account_deletion_requests.sql` permite que cada usuário autenticado consulte e insira apenas o próprio pedido. O horário vem do banco e a chave primária impede duplicatas. O teste [account_deletion_requests.sql](tests/account_deletion_requests.sql) usa dados fictícios e faz rollback. Execute-o somente no banco local.

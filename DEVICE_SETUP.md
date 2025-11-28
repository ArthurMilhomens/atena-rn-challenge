# 📱 Configuração para Testar no Celular Físico

Para acessar a API do Docker no celular físico, você precisa usar o **IP local da sua máquina** em vez de `localhost`.

## 🔍 Passo 1: Descobrir o IP da sua máquina

### Windows
```powershell
ipconfig
```
Procure por "Endereço IPv4" na interface de rede que você está usando (geralmente WiFi).

### Mac/Linux
```bash
ifconfig
# ou
ip addr
```

Procure por um IP que comece com `192.168.x.x` ou `10.x.x.x` (rede local).

## ⚙️ Passo 2: Configurar o IP no App

### Opção 1: Variável de Ambiente (Recomendado)

Crie um arquivo `.env` na raiz do projeto:

```env
EXPO_PUBLIC_API_HOST=192.168.31.5
```

Substitua `192.168.31.5` pelo IP da sua máquina.

Depois, reinicie o servidor Expo:
```bash
npm start
```

### Opção 2: Editar o Código Diretamente

Edite o arquivo `services/api.ts` e altere a linha:

```typescript
const defaultLocalIP = '192.168.31.5'; // Altere para seu IP
```

## ✅ Passo 3: Verificar Configurações

1. **Mesma rede WiFi**: Certifique-se de que seu celular e computador estão na mesma rede WiFi
2. **Firewall**: Verifique se o firewall do Windows não está bloqueando a porta 3000
3. **Docker**: Certifique-se de que o Docker está mapeando a porta 3000 corretamente:
   ```bash
   docker ps
   ```
   Deve mostrar algo como `0.0.0.0:3000->3000/tcp`

## 🧪 Testar a Conexão

Antes de testar no app, teste se a API está acessível pelo IP:

```bash
# Substitua pelo seu IP
curl http://192.168.31.5:3000/api/api/transactions
```

Se funcionar, o app também deve funcionar!

## 🔧 Solução de Problemas

### "Network request failed"
- Verifique se o IP está correto
- Certifique-se de que estão na mesma rede WiFi
- Verifique o firewall do Windows

### "Connection refused"
- Verifique se o Docker está rodando
- Verifique se a porta 3000 está mapeada corretamente
- Tente acessar `http://SEU_IP:3000` no navegador do celular

### API não responde
- Verifique os logs do Docker: `docker logs <container-name>`
- Teste localmente primeiro: `http://localhost:3000/api/api/transactions`

## 📝 Notas

- O IP pode mudar se você se conectar a uma rede WiFi diferente
- Em emuladores/simuladores, continue usando `localhost` ou `10.0.2.2`
- Para produção, use uma URL HTTPS real


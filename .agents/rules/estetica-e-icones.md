---
trigger: always_on
---

# Regra de Estética, Ícones e Assets — Dezdodoze (10/12)

1. **Proibido usar emojis do Windows/sistema na interface**:
   - Nunca utilize emojis nativos (ex: `📌`, `💚`, `🎨`, `🎁`, `🔊`, `🎉`, `📐`, `🎲`, `🎆`, etc.) em botões, rótulos, títulos, notas adesivas, barras de tarefa ou avisos da UI.
   - **Única exceção:** quando o usuário pedir explicitamente um emoji específico dentro de uma frase/texto (como nas mensagens de clique do presente).

2. **Ícones próprios e estética coesa**:
   - Sempre criar ou buscar ícones SVG gratuitos e salvá-los na pasta `site/assets/icones/`.
   - Todos os ícones devem seguir a **estética retrô em tons pastéis** harmonizada com a paleta do projeto (verde musgo `#556B2F`, verde escuro `#183426`, creme retrô `#FFF8EC`, rosa leve `#FFD6E2`, verde pastel `#CBE8C5`, azul pastel `#A6D8F5`, amarelo pastel `#FFE89E`).

3. **Organização de Assets**:
   - Fotos: `site/assets/fotos/`
   - Figurinhas: `site/assets/figurinhas/`
   - Ícones de interface: `site/assets/icones/`
   - Papéis de parede: `site/assets/papeis-de-parede/`
   - Sons personalizados: `site/assets/sons/`
   - Fontes: `site/assets/fonts/`

4. **Versionamento no GitHub**:
   - Versão inicial estável: `v0.1`.
   - A cada nova versão estável enviada via push para o GitHub, incrementar sequencialmente a versão (`v0.2`, `v0.3`, `v0.4`...) criando uma tag anotada (`git tag -a v0.X -m "..."`) junto com o push (`git push origin main --tags`).

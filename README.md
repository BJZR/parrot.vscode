# vscode-parrot

Extensión de VS Code para el lenguaje [Parrot](https://github.com/bjzr/parrot) (.pt).

## Características

- Botón ▶️ **Run** en la barra del editor (y menú contextual) — transpila, compila y ejecuta el `.pt` actual
- Atajo de teclado: `Ctrl+Shift+P` (solo en archivos `.pt`)
- Resaltado de sintaxis (keywords, tipos, strings, números, comentarios)
- Snippets para: `func`, `if`, `while`, `for`, `switch`, `struct`, `union`, `enum`, `import`, `prints`, `main`, etc.
- Auto-cierre de llaves y paréntesis

## Requisitos

- [Parrot](https://github.com/bjzr/parrot) instalado y disponible en el `PATH`
- `gcc` instalado para compilar los archivos generados

## Instalación

### Desde el .vsix (recomendado)

```bash
code --install-extension vscode-parrot-0.1.0.vsix
```

### Desde el repo (local)

```bash
cd comunidad/vscode-parrot
code --install-extension .
```

### Desde VS Code (desarrollo)

1. Abrir la carpeta `comunidad/vscode-parrot`
2. Presionar `F5` (Run Extension)
3. Abrir un archivo `.pt` para ver el resaltado

## Snippets

| Prefix | Descripción |
|--------|-------------|
| `imp` | Import stdio |
| `func` | Definir función |
| `if` | If block |
| `ife` | If-elif-else completo |
| `while` | While loop |
| `for` | For loop |
| `switch` | Switch block |
| `struct` | Struct definition |
| `union` | Union definition |
| `enum` | Enum definition |
| `type` | Type alias |
| `macro` | Macro definition |
| `macrop` | Macro con parámetros |
| `prints` | Print string shortcut |
| `ret` | Return statement |
| `main` | Función main |

const vscode = require('vscode');
const path = require('path');

function activate(context) {
    let runCmd = vscode.commands.registerCommand('parrot.runFile', function () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('No hay un editor activo');
            return;
        }
        if (editor.document.languageId !== 'parrot') {
            vscode.window.showErrorMessage('El archivo no es Parrot (.pt)');
            return;
        }

        const filePath = editor.document.fileName;
        const dir = path.dirname(filePath);
        const name = path.basename(filePath, '.pt');
        const cFile = path.join(dir, name + '.c');
        const binFile = path.join(dir, name);

        const terminal = vscode.window.createTerminal('Parrot');
        terminal.show();
        terminal.sendText([
            'clear',
            'echo "=== Parrot: Transpilando ==="',
            `parrot "${filePath}" "${cFile}"`,
            'echo "=== Parrot: Compilando ==="',
            `gcc -o "${binFile}" "${cFile}"`,
            'echo "=== Parrot: Ejecutando ==="',
            `"${binFile}"`
        ].join(' && '));
    });

    context.subscriptions.push(runCmd);
}

exports.activate = activate;

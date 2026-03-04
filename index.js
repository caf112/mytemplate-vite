#!/usr/bin/env node
import inquirer from 'inquirer';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import { execSync } from 'child_process'; // 自動インストール用に追加

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
  console.log(chalk.cyan.bold('\n🚀 独自のReactプロジェクトを作成します\n'));

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'projectName',
      message: 'プロジェクト名を入力してください:',
      default: 'my-react-app',
    },
    {
      type: 'list',
      name: 'template',
      message: '使用するテンプレートを選択してください:',
      choices: [
        { name: 'react-basic(todo)', value: 'react-basic' },
        { name: 'launch', value: 'launch' },
      ],
    },
    // 🔽 npm install を実行するかどうかの選択肢を追加
    {
      type: 'confirm',
      name: 'autoInstall',
      message: '依存関係（npm install）を自動でインストールしますか？',
      default: true,
    }
  ]);

  const targetDir = path.join(process.cwd(), answers.projectName);
  const templateDir = path.resolve(__dirname, 'templates', answers.template);

  // 1. テンプレートが存在するかチェック
  if (!fs.existsSync(templateDir)) {
    console.error(chalk.red(`Error: テンプレート "${answers.template}" が見つかりません。`));
    process.exit(1);
  }

  // 2. コピー実行
  await fs.copy(templateDir, targetDir);

  // 🔽 3. _gitignore を .gitignore にリネームする処理を追加
  const gitignorePath = path.join(targetDir, '_gitignore');
  if (fs.existsSync(gitignorePath)) {
    await fs.rename(gitignorePath, path.join(targetDir, '.gitignore'));
  }

  // 4. package.jsonのプロジェクト名を書き換える（任意）
  const pkgPath = path.join(targetDir, 'package.json');
  if (fs.existsSync(pkgPath)) {
    const pkg = await fs.readJson(pkgPath);
    pkg.name = answers.projectName;
    await fs.writeJson(pkgPath, pkg, { spaces: 2 });
  }

  // 🔽 5. 自動インストールの実行（ユーザーがYesを選んだ場合のみ）
  if (answers.autoInstall) {
    console.log(chalk.cyan('\n📦 依存パッケージをインストールしています...'));
    try {
      execSync('npm install', {
        cwd: targetDir,
        stdio: 'inherit',
      });
      console.log(chalk.green('\n✨ インストールが完了しました！'));
    } catch (error) {
      console.error(chalk.red('\n❌ インストール中にエラーが発生しました。'));
      console.log(chalk.yellow(`手動で cd ${answers.projectName} && npm install を実行してください。`));
    }
  }

  // 6. 完了メッセージの表示（インストール有無で表示を変える）
  console.log(chalk.green(`\n🎉 完了！ "${answers.projectName}" の準備ができました。`));
  console.log(chalk.blue(`\n  cd ${answers.projectName}`));
  
  // インストールしなかった場合のみ、npm install の指示を出す
  if (!answers.autoInstall) {
    console.log(chalk.blue(`  npm install`));
  }
  
  console.log(chalk.blue(`  npm run dev\n`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
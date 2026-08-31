# dsh-plugin-session-console-sleepcat
<div align=center>
<img src="icon-v2.png" alt="dsh-plugin-session-console-sleepcat" width="128">
</div>

DSH（DeepSeek Harness）客户端插件：在对话界面左侧提供一个工具工具栏和"会话记录"面板，帮你快速回顾和定位历史提问。

## 功能

- **工具栏**：嵌在对话左侧的窄条，点击小猫按钮可展开/收起
- **会话记录**：列出当前会话的所有提问，点击任意一条可**跳转**到对话中对应位置
- **AI 提问明细**：展开某条问题，可查看当时 AI 问了什么、你是怎么回答的
- **收起过程**：每回合的思考、工具调用等过程可一键收起，只显示问题和最终回答；模型回答完成后默认自动收起
- **设置**：可调整自动加载、列表条数等选项

## 安装

**方法一：自己装（一条命令）**

```sh
dsh plugin --profile web add dsh-plugin-session-console-sleepcat
```

装完后还需要在 profile 的 `cordis.patch.yml` 里加一行启用（如果不会改，用方法二）。

**方法二：让 AI 帮你装（推荐给新手）**

把下面这段话**原样复制**发给你的 DSH 助手（或其他 AI 助手），它会帮你完成全部安装：

```
请帮我安装 dsh-plugin-session-console-sleepcat 插件：
1. 执行 dsh plugin --profile web add dsh-plugin-session-console-sleepcat 安装它（若因缺少 pnpm 失败，请想办法把该 npm 包装进 profile）
2. 在 profile 的 cordis.patch.yml 中追加启用行：
   - insert:
       - id: session-console
         name: dsh-plugin-session-console-sleepcat
3. 重启 dsh web，并确认插件正常加载
```

装好后重启 `dsh web`，浏览器硬刷新（`Ctrl+Shift+R`）即可看到效果。

## 使用

1. 进入会话后，对话左侧出现工具栏（或小猫按钮，点击展开）；
2. 点 **会话记录** 打开面板，点击问题条目即可跳转到对应位置；
3. 点 **收起过程** 隐藏某回合的工作过程，想看时点 **展开过程**；
4. 点击面板外或按 `Esc` 关闭面板；点 **📌** 可固定面板。

## License

MIT

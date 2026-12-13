# Left Navigation Toggle for Hermes Desktop

Unofficial, standalone desktop plugin. In the chat toolbar, click the mirrored panel icon immediately left of the right sidebar button to hide or restore the entire navigation column. The chat list is separate. The plugin saves the preference locally and lets navigation return when there is no visible restore control.

## Install manually

Download [left-nav-toggle.zip](https://github.com/nanan00/left-nav-toggle/releases/latest/download/left-nav-toggle.zip) from Releases. If using GitHub's source ZIP instead, rename the extracted folder to `left-nav-toggle`.

Review plugin.js before installing. Desktop plugins run with renderer privileges. Extract the left-nav-toggle folder into the active Hermes home’s desktop-plugins directory. The result must be `<HERMES_HOME>/desktop-plugins/left-nav-toggle/plugin.js`. Avoid nesting the folder twice. In the command palette (Ctrl+K or Cmd+K), choose Reload desktop plugins if necessary.

## Compatibility and removal

Tested on Windows in the Hermes Desktop chat layout with a right panel button. This uses internal DOM selectors rather than an official navigation API. Future releases or other layouts may not work. Not a reviewed Market listing. No network requests or dependencies. To remove, move this folder out of desktop-plugins and reload plugins.

## Verify

Run `node --check plugin.js` with Node 22.12+ for a syntax check. In Desktop, click **Hide left navigation**, confirm the workspace expands and the chat list stays unchanged, then click **Show left navigation**. Disable the plugin to restore the standard toolbar.

## Related plugins

[Click to Send](https://github.com/nanan00/click-to-send) makes Enter insert a new line and keeps the chat editor compact. Use the Send button to submit.

[Persistent Chat Tabs](https://github.com/nanan00/persistent-chat-tabs) adds independent blank drafts, compact tab titles and horizontal wheel scrolling. The two plugins work independently.

## License

[MIT](LICENSE).

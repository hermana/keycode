# Study Instructions


## Installing the plugin

### 1. Install the .vsix file

You need VSCode version 1.97.0 or newer.

1. Download `keycrop-0.0.2.vsix` from the [Releases page](https://github.com/hermana/keycode/releases). It should appear under `Assets`. 
2. In VSCode, open the Extensions view (`CTRL+SHIFT+X` or `CMD+SHIFT+X`).
3. Click the `...` menu at the top of the Extensions view and select **Install from VSIX...**.
4. Select the `keycrop-0.0.2.vsix` file you downloaded.

Alternatively, you can install it from your terminal:

```
code --install-extension keycrop-0.0.2.vsix
```


### 2. Set up the keybindings file

The game needs custom keybindings to detect which hotkeys you use. Without them, the plugin installs but your plants will not grow.

1. In VSCode, press `CTRL+SHIFT+P` (`CMD+SHIFT+P` on Mac) and search for "keyboard shortcuts".
2. Select **Preferences: Open Keyboard Shortcuts (JSON)** (*not* "Preferences: Open Default Keyboard Shortcuts (JSON)"). This opens your personal `keybindings.json` file.
3. If the file contains any custom keybindings of your own, save a copy of them in another file so you can put them back when you are done.
4. Copy the keybindings for your operating system from this repository:
   - Windows or Linux: [player_resources/keybindings.json](keycrop/player_resources/keybindings.json)
   - Mac: [player_resources/mac-keybindings.json](keycrop/player_resources/mac-keybindings.json)
5. Replace the entire contents of your personal `keybindings.json` with the contents you copied, and save the file.


## The Keycrop Plugin

Click the seedling icon in the Activity Bar (the vertical bar of icons on the far left of VSCode) to open the Keycrop sidebar. Once the plugin loads, you will see three sections: Mappings, Greenhouse, and Inventory.

<p align="center">
  <img src="images/outlined/sideview_keycrop_full_panel_sprout_highlight.png" width="406" alt="The Keycrop sidebar, with the seedling icon highlighted in the Activity Bar">
</p>


### Keycrop Mappings

This view displays information about which hotkeys are being tracked by the plugin and the number of times they have been used since the plugin has been active. You can scroll through the full list, or use the buttons at the bottom to filter by the type of hotkey being tracked.  

<p align="center">
  <img src="images/outlined/sideview_keycrop_full_panel_mapping_highlight.png" width="406" alt="The Keycrop sidebar, with the Mappings section highlighted">
</p>

### Keycrop Greenhouse

Whenever you use a hotkey that is not currently growing a plant in the greenhouse, you will be able to plant something new. A popup will appear in the greenhouse allowing you to select a plant. Once planted, using the hotkey will trigger the plant to grow. After repeated use of the associated hotkey, the plant will be harvested and added to your Inventory. 


<p align="center">
  <img src="images/outlined/sideview_keycrop_full_panel_greenhouse_highlight.png" width="406" alt="The Keycrop sidebar, with the Greenhouse section highlighted">
</p>

### Keycrop Inventory

When a plant is harvested, it will appear along the top row of your Inventory. 

When you have harvested two or more plants, you can start making recipes. Click on the frying pan in the bottom right corner of the view and select two plants to combine into a recipe. Select `Cook` to make your recipe. 

Anything in your inventory can be sold for profit by clicking on the item and selecting `Sell`. More money unlocks more plant species in the greenhouse. Your current earnings are visible in the bottom left corner of the Inventory. 

<p align="center">
  <img src="images/outlined/sideview_keycrop_full_panel_inventory_highlight.png" width="406" alt="The Keycrop sidebar, with the Inventory section highlighted">
</p>

Click on `Collection` to see which a log of which recipes you have already made. 

<p align="center">
  <img src="images/outlined/sideview_keycrop_collections.png" width="334" alt="The Keycrop sidebar, with the Inventory section highlighted in Collection mode">
</p>

Note that you may need to adjust the size of the view in order to see everything in the Inventory.  

## Study tasks: five days of fixing games

The study tasks are in [study-tasks/five-days-of-fixing-games](keycrop/study-tasks/five-days-of-fixing-games). Each day, you will debug two Python scripts. You may choose to interact with the plugin while doing the study tasks.

| Day | Folder | Games |
| --- | --- | --- |
| 1 | `day-one` | Bagels, Blackjack |
| 2 | `day-two` | Four in a Row, Hangman |
| 3 | `day-three` | Hungry Robots, Mancala |
| 4 | `day-four` | Royal Game of Ur, Sliding Tile |
| 5 | `day-five` | Tower of Hanoi, 2048 |

### Before you start: install Python

You need Python 3 installed to run the games.

**Check whether you already have it.** In VSCode, open a terminal with `` CTRL+` `` (Windows/Linux) or `` CMD+` `` (Mac), or by selecting **Terminal > New Terminal**. Then run:

```
python --version
```

If that doesn't work, try `python3 --version`. If either command prints `Python 3.x.x`, you're all set and can skip to the next section.

**If you don't have it, install it for your operating system:**

- **Windows:** Download the installer from [python.org/downloads/windows](https://www.python.org/downloads/windows/). When you run it, tick **Add python.exe to PATH** on the first screen.
- **Mac:** Download the installer from [python.org/downloads/macos](https://www.python.org/downloads/macos/).
- **Linux:** Python 3 is usually already installed. If not, install it with your distribution's package manager (e.g. `sudo apt install python3` on Ubuntu/Debian). See the [Python docs for Unix platforms](https://docs.python.org/3/using/unix.html) for more details.

After installing, close and reopen VSCode, then run the version check again to confirm it worked.

### Completing a day's tasks

1. After the plugin is installed and you have updated your keybindings file, make a copy of the `five-days-of-fixing-games` folder. 
2. In VSCode, select **File > Open Folder...** and open the folder for the current day, for example `five-days-of-fixing-games/day-one`.
3. Each day, you will fix two games written in python that can be played in the terminal. Open either one of the `how_to_fix_<game>.md` files and view the file in Preview mode with `CTRL+SHIFT+V` (`CMD+SHIFT+V`). 
4. Open the matching `<game>.py` file and make the edits described in the instructions for fixing the script. You are not being evaluated on whether or not you are able to debug the game.
5. Repeat steps 3 and 4 for the other script. 

Please complete one folder per day in numerical order (i.e. edit the game scripts in `day_one` on day one of the study, edit `day_two` on day two of the study, and so on).

### Completing the study

At the end of the study, please sendd the researchers an email along with all the .json files generated by the plugin <TODO: locations based on operating system, which email to give them>


### Uninstalling the plugin

When you are finished with the study, replace the contents of your `keybindings.json` with the copy you saved in step 3, and uninstall the plugin from the Extensions view.



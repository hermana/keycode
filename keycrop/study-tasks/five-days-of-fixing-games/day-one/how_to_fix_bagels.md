# How to fix the Bagels game

If you have not installed the experiment plugin or reviewed the README.md file which describes the plugin, please do so before fixing the Bagels game. 

To fix the game, you will need to make the following edits to the file. Please use hotkeys to edit the file as indicated in the instructions below.

1. The constant variable `NUM_DIGITS` is not spelled consistently throughout the file. Sometimes, it appears as `NUM_DIDGITS`. You can use `CTRL+H` (Windows/Linux) or `CMD+H` (Mac) to replace all occurences where the spelling is not consistent.

2. Lines 36 to 52 should be indented such that they are within the `while` loop. You can highlight lines 36 to 52 and use `CTRL+]` (Windows/Linux) or `CMD+]` (Mac) twice to indent them so that they are within the loop. 

3. After Step 2, Click within the brackets of the call to the `getClues()` function on line 43 use `CTRL+SHIFT+SPACE` (Windows/Linux) or `CMD+SHIFT+SPACE` (Mac) to check which parameter is missing from the function call. Once you have added it, the program should run without errors.


# Running the game

1. Open your terminal (`` CTRL+` `` (Windows/Linux) or `` CMD+` `` (Mac)) and use `ls` to check if `bagels.py` shows up in the outputted list. If it does not, navigate to the file's directory in your terminal (If you are unfamiliar with terminal navigation, help can be found [here](https://www.youtube.com/watch?v=V4ShSik25Wo)). 
2. Run `python bagels.py`. 
3. OPTIONAL: If you'd like, you may now try out the game. You may need to make your terminal window larger or scroll up in order to read the game's instructions. 
4. You have completed the task!
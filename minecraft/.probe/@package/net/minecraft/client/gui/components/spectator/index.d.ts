import { $IMixinSpectatorGui } from "@package/de/keksuccino/fancymenu/mixin/mixins/common/client";
import { $SpectatorMenu, $SpectatorMenuListener } from "@package/net/minecraft/client/gui/spectator";
import { $Minecraft } from "@package/net/minecraft/client";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $SpectatorPage } from "@package/net/minecraft/client/gui/spectator/categories";

declare module "@package/net/minecraft/client/gui/components/spectator" {
    export class $SpectatorGui implements $SpectatorMenuListener, $IMixinSpectatorGui {
        renderTooltip(arg0: $GuiGraphics): void;
        onHotbarSelected(arg0: number): void;
        onMouseScrolled(arg0: number): void;
        isMenuActive(): boolean;
        onMouseMiddleClick(): void;
        renderHotbar(arg0: $GuiGraphics): void;
        onSpectatorMenuClosed(arg0: $SpectatorMenu): void;
        renderPage(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: $SpectatorPage): void;
        get_menu_FancyMenu(): $SpectatorMenu;
        invoke_getHotbarAlpha_FancyMenu(): number;
        constructor(arg0: $Minecraft);
        get menuActive(): boolean;
        get _menu_FancyMenu(): $SpectatorMenu;
    }
}

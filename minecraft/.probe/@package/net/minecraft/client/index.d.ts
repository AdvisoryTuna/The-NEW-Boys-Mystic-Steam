import { $WorldStem_ } from "@package/net/minecraft/server";
import { $LevelRenderer, $GameRenderer, $RenderBuffers, $GpuWarnlistManager } from "@package/net/minecraft/client/renderer";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $MinecraftExt } from "@package/com/moulberry/axiom/hooks";
import { $Entity, $HumanoidArm } from "@package/net/minecraft/world/entity";
import { $CallbackInfo, $CallbackInfoReturnable } from "@package/org/spongepowered/asm/mixin/injection/callback";
import { $SimplePreparableReloadListener, $ResourceManager } from "@package/net/minecraft/server/packs/resources";
import { $IntegratedServer } from "@package/net/minecraft/client/server";
import { $KeyBindingAccessor as $KeyBindingAccessor$1 } from "@package/net/fabricmc/fabric/mixin/event/interaction/client";
import { $DataFixer } from "@package/com/mojang/datafixers";
import { $BlockRenderDispatcher } from "@package/net/minecraft/client/renderer/block";
import { $Operation_ } from "@package/com/llamalad7/mixinextras/injector/wrapoperation";
import { $ScheduledEvents$Callback_, $ScheduledEvents$ScheduledEvent, $ScheduledEvents, $TickDuration_ } from "@package/dev/latvian/mods/kubejs/util";
import { $Proxy } from "@package/java/net";
import { $Connection } from "@package/net/minecraft/network";
import { $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $CameraZoomExtension } from "@package/dev/ryanhcode/sable/mixinterface/camera/camera_zoom";
import { $GameProfile } from "@package/com/mojang/authlib";
import { $MinecraftClientAccessor as $MinecraftClientAccessor$1 } from "@package/traben/entity_model_features/mixin/mixins/accessor";
import { $TimerAccessor as $TimerAccessor$1 } from "@package/net/createmod/ponder/mixin/accessor";
import { $AccessorKeyMapping } from "@package/com/railwayteam/railways/mixin/conductor_possession";
import { $MessageSignature_, $Component_, $MessageSignature, $FormattedText, $Style, $Component } from "@package/net/minecraft/network/chat";
import { $ChatListener } from "@package/net/minecraft/client/multiplayer/chat";
import { $RecipeBookCategoriesAccessor } from "@package/org/sinytra/connector/mod/mixin/recipebook";
import { $LevelStorageSource, $LevelStorageSource$LevelStorageAccess } from "@package/net/minecraft/world/level/storage";
import { $DownloadedPackSource } from "@package/net/minecraft/client/resources/server";
import { $FloatUnaryOperator_ } from "@package/it/unimi/dsi/fastutil/floats";
import { $SkinManager, $MapDecorationTextureManager, $PaintingTextureManager, $SplashManager, $MobEffectTextureManager } from "@package/net/minecraft/client/resources";
import { $ReentrantBlockableEventLoop } from "@package/net/minecraft/util/thread";
import { $RecipeBook } from "@package/net/minecraft/stats";
import { $Vector3f, $Quaternionf } from "@package/org/joml";
import { $IMixinOptions, $IMixinMinecraft } from "@package/de/keksuccino/fancymenu/mixin/mixins/common/client";
import { $KeyModifier, $KeyModifier_, $IKeyConflictContext } from "@package/net/neoforged/neoforge/client/settings";
import { $GameConfig$QuickPlayData, $SilentInitException, $GameConfig$QuickPlayData_, $GameConfig } from "@package/net/minecraft/client/main";
import { $ItemColors } from "@package/net/minecraft/client/color/item";
import { $KeyBindingAccessor } from "@package/net/fabricmc/fabric/mixin/client/keybinding";
import { $ModelManager } from "@package/net/minecraft/client/resources/model";
import { $TimerAccessor, $MinecraftAccessor, $MouseHandlerAccessor } from "@package/com/simibubi/create/foundation/mixin/accessor";
import { $RealmsDataFetcher } from "@package/com/mojang/realmsclient/gui";
import { $UUID_, $Map, $TimerTask, $List, $Map_, $List_, $Collection, $Locale, $Set, $UUID } from "@package/java/util";
import { $RealmsClient } from "@package/com/mojang/realmsclient/client";
import { $BlockPos, $BlockPos_, $RegistryAccess } from "@package/net/minecraft/core";
import { $AccessorMinecraft } from "@package/net/darkhax/bookshelf/common/mixin/access/client";
import { $Packet } from "@package/net/minecraft/network/protocol";
import { $CameraAccessor } from "@package/jp/jurassicsaga/mixin/client";
import { $TextureAtlasSprite, $TextureManager } from "@package/net/minecraft/client/renderer/texture";
import { $FontManager } from "@package/net/minecraft/client/gui/font";
import { $MouseEvents } from "@package/me/juancarloscp52/spyglass_improvements/client";
import { $Throwable, $Runnable, $Enum, $Comparable, $Iterable_, $Record, $AutoCloseable, $Object } from "@package/java/lang";
import { $File_, $File } from "@package/java/io";
import { $BlockGetter } from "@package/net/minecraft/world/level";
import { $EntityRenderDispatcher, $ItemRenderer } from "@package/net/minecraft/client/renderer/entity";
import { $FogType } from "@package/net/minecraft/world/level/material";
import { $ToastComponent } from "@package/net/minecraft/client/gui/components/toasts";
import { $EntityModelSet } from "@package/net/minecraft/client/model/geom";
import { $WidgetTooltipHolder, $CycleButton$ValueListSupplier, $DebugScreenOverlay, $Tooltip, $AbstractWidget, $AbstractOptionSliderButton } from "@package/net/minecraft/client/gui/components";
import { $Hotbar } from "@package/net/minecraft/client/player/inventory";
import { $StringSplitterAccessor, $MouseHandlerAccessor as $MouseHandlerAccessor$1 } from "@package/team/creative/creativecore/mixin";
import { $TemporalAmount_ } from "@package/java/time/temporal";
import { $Narrator } from "@package/com/mojang/text2speech";
import { $KeyBindingInvoker, $MinecraftClientInvoker } from "@package/me/juancarloscp52/spyglass_improvements/mixin";
import { $CameraWaterOcclusionExtension } from "@package/dev/ryanhcode/sable/mixinterface/water_occlusion";
import { $Screen, $Overlay, $ReceivingLevelScreen$Reason_ } from "@package/net/minecraft/client/gui/screens";
import { $MinecraftClientAccessor as $MinecraftClientAccessor$2 } from "@package/net/fabricmc/fabric/mixin/networking/client/accessor";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $KeyMappingsAccessor } from "@package/dev/simulated_team/simulated/mixin/accessor";
import { $DirectoryValidator } from "@package/net/minecraft/world/level/validation";
import { $Codec, $Codec_ } from "@package/com/mojang/serialization";
import { $RecipeHolder } from "@package/net/minecraft/world/item/crafting";
import { $RecipeCollection } from "@package/net/minecraft/client/gui/screens/recipebook";
import { $CompletableFuture } from "@package/java/util/concurrent";
import { $RenderTarget } from "@package/com/mojang/blaze3d/pipeline";
import { $ByteBuffer } from "@package/java/nio";
import { $OptionInstanceAccessor } from "@package/dev/isxander/yacl3/mixin";
import { $FormattedCharSequence, $OptionEnum, $SmoothDouble, $FormattedCharSequence_, $StringRepresentable, $FormattedCharSink, $ModCheck, $SignatureValidator } from "@package/net/minecraft/util";
import { $ClientLevel, $ServerData, $ProfileKeyPairManager, $MultiPlayerGameMode, $ClientPacketListener } from "@package/net/minecraft/client/multiplayer";
import { $WorldOpenFlows } from "@package/net/minecraft/client/gui/screens/worldselection";
import { $CrashReport } from "@package/net/minecraft";
import { $SoundSource_, $Music } from "@package/net/minecraft/sounds";
import { $SoundManager, $MusicManager } from "@package/net/minecraft/client/sounds";
import { $Tutorial, $TutorialSteps } from "@package/net/minecraft/client/tutorial";
import { $IMinecraftExtension, $IKeyMappingExtension } from "@package/net/neoforged/neoforge/client/extensions";
import { $PackResources, $VanillaPackResources } from "@package/net/minecraft/server/packs";
import { $RecipeBookType_ } from "@package/net/minecraft/world/inventory";
import { $IExtensibleEnum, $ExtensionInfo } from "@package/net/neoforged/fml/common/asm/enumextension";
import { $MinecraftClientAccessor } from "@package/me/flashyreese/mods/sodiumextra/mixin/gui";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $ParticleEngine } from "@package/net/minecraft/client/particle";
import { $IMixinMouseHandler } from "@package/de/keksuccino/konkrete/mixin/mixins/client";
import { $ReportEnvironment_, $ReportingContext } from "@package/net/minecraft/client/multiplayer/chat/report";
import { $PlayerModelPart_, $Inventory, $ChatVisiblity, $PlayerModelPart } from "@package/net/minecraft/world/entity/player";
import { $PackRepository } from "@package/net/minecraft/server/packs/repository";
import { $LanguageManager } from "@package/net/minecraft/client/resources/language";
import { $MinecraftClientKJS } from "@package/dev/latvian/mods/kubejs/core";
import { $Vec3, $Vec3_, $HitResult } from "@package/net/minecraft/world/phys";
import { $MinecraftSessionService, $BanDetails } from "@package/com/mojang/authlib/minecraft";
import { $AccessKeyMapping } from "@package/com/blamejared/controlling/mixin";
import { $Gson } from "@package/com/google/gson";
import { $DebugRenderer } from "@package/net/minecraft/client/renderer/debug";
import { $StoringChunkProgressListener } from "@package/net/minecraft/server/level/progress";
import { $Supplier_, $Function, $BiConsumer_, $DoubleFunction_, $BooleanSupplier_, $Supplier, $Consumer_, $IntSupplier_, $ToDoubleFunction_, $IntSupplier, $Function_, $BooleanSupplier } from "@package/java/util/function";
import { $Object2BooleanFunction_ } from "@package/it/unimi/dsi/fastutil/objects";
import { $ClientInformation } from "@package/net/minecraft/server/level";
import { $Path_, $Path } from "@package/java/nio/file";
import { $BlockColors } from "@package/net/minecraft/client/color/block";
import { $BlockEntityRenderDispatcher } from "@package/net/minecraft/client/renderer/blockentity";
import { $Logger } from "@package/org/slf4j";
import { $ProfilerFiller } from "@package/net/minecraft/util/profiling";
import { $KeyMappingAccessor } from "@package/com/hollingsworth/nuggets/mixin";
import { $LocalPlayer } from "@package/net/minecraft/client/player";
import { $CameraAccessor as $CameraAccessor$1 } from "@package/dev/kosmx/playerAnim/mixin/firstPerson";
import { $WindowEventHandler, $InputConstants$Type_, $InputConstants$Key, $NativeImage, $Window } from "@package/com/mojang/blaze3d/platform";
import { $ClientTelemetryManager } from "@package/net/minecraft/client/telemetry";
import { $QuickPlayLog } from "@package/net/minecraft/client/quickplay";
import { $GuiGraphics, $Gui, $Font, $GuiSpriteManager } from "@package/net/minecraft/client/gui";
import { $BlockEntity } from "@package/net/minecraft/world/level/block/entity";
import { $PlayerSocialManager } from "@package/net/minecraft/client/gui/screens/social";
export * as resources from "@package/net/minecraft/client/resources";
export * as renderer from "@package/net/minecraft/client/renderer";
export * as gui from "@package/net/minecraft/client/gui";
export * as particle from "@package/net/minecraft/client/particle";
export * as telemetry from "@package/net/minecraft/client/telemetry";
export * as model from "@package/net/minecraft/client/model";
export * as sounds from "@package/net/minecraft/client/sounds";
export * as animation from "@package/net/minecraft/client/animation";
export * as color from "@package/net/minecraft/client/color";
export * as multiplayer from "@package/net/minecraft/client/multiplayer";
export * as tutorial from "@package/net/minecraft/client/tutorial";
export * as searchtree from "@package/net/minecraft/client/searchtree";
export * as quickplay from "@package/net/minecraft/client/quickplay";
export * as main from "@package/net/minecraft/client/main";
export * as player from "@package/net/minecraft/client/player";
export * as server from "@package/net/minecraft/client/server";
export * as profiling from "@package/net/minecraft/client/profiling";

declare module "@package/net/minecraft/client" {
    export class $MouseHandler implements $IMixinMouseHandler, $MouseHandlerAccessor, $MouseHandlerAccessor$1 {
        setup(arg0: number): void;
        xpos(): number;
        ypos(): number;
        handler$cbb000$supplementaries$supp$onMoveMouse(arg0: $CallbackInfo): void;
        handleAccumulatedMovement(): void;
        wrapWithCondition$cbb000$supplementaries$supp$onMoveMouse(arg0: $LocalPlayer, arg1: number, arg2: number): boolean;
        redirect$gdp000$spyglass_improvements$cancelSmoothXReset(instance: $SmoothDouble): void;
        localvar$gdp000$spyglass_improvements$modifyDisplacementX(value: number, d: number): number;
        localvar$gdp000$spyglass_improvements$modifyDisplacementY(value: number, d: number): number;
        redirect$gdp000$spyglass_improvements$cancelSmoothYReset(instance: $SmoothDouble): void;
        isRightPressed(): boolean;
        releaseMouse(): void;
        setIgnoreFirstMove(): void;
        cursorEntered(): void;
        isMouseGrabbed(): boolean;
        isLeftPressed(): boolean;
        isMiddlePressed(): boolean;
        getXVelocity(): number;
        getYVelocity(): number;
        grabMouse(): void;
        handler$kej000$axiom$onTurnPlayer(ci: $CallbackInfo): void;
        handler$fad000$relics$onKeyPress(arg0: $CallbackInfo): void;
        handler$kej000$axiom$releaseMouse(ci: $CallbackInfo): void;
        handler$kej000$axiom$grabMouse(ci: $CallbackInfo): void;
        handler$kej000$axiom$isMouseGrabbed(cir: $CallbackInfoReturnable<any>): void;
        getActiveButtonKonkrete(): number;
        getLastHandleMovementTime(): number;
        create$setYPos(arg0: number): void;
        create$setXPos(arg0: number): void;
        spyglass_improvements$mouseEvents: $MouseEvents;
        constructor(arg0: $Minecraft);
        set up(value: number);
        get rightPressed(): boolean;
        get mouseGrabbed(): boolean;
        get leftPressed(): boolean;
        get middlePressed(): boolean;
        get XVelocity(): number;
        get YVelocity(): number;
        get activeButtonKonkrete(): number;
        get lastHandleMovementTime(): number;
    }
    export class $User {
        getName(): string;
        getType(): $User$Type;
        getXuid(): (string) | undefined;
        getSessionId(): string;
        getProfileId(): $UUID;
        getClientId(): (string) | undefined;
        getAccessToken(): string;
        constructor(arg0: string, arg1: $UUID_, arg2: string, arg3: (string) | undefined, arg4: (string) | undefined, arg5: $User$Type_);
        get name(): string;
        get type(): $User$Type;
        get xuid(): (string) | undefined;
        get sessionId(): string;
        get profileId(): $UUID;
        get clientId(): (string) | undefined;
        get accessToken(): string;
    }
    export class $ClientRecipeBook extends $RecipeBook {
        getCollections(): $List<$RecipeCollection>;
        setupCollections(arg0: $Iterable_<$RecipeHolder<never>>, arg1: $RegistryAccess): void;
        getCollection(arg0: $RecipeBookCategories_): $List<$RecipeCollection>;
        highlight: $Set<$ResourceLocation>;
        known: $Set<$ResourceLocation>;
        constructor();
        get collections(): $List<$RecipeCollection>;
    }
    export class $CloudStatus extends $Enum<$CloudStatus> implements $OptionEnum, $StringRepresentable {
        static values(): $CloudStatus[];
        static valueOf(arg0: string): $CloudStatus;
        getKey(): string;
        getId(): number;
        getSerializedName(): string;
        getCaption(): $Component;
        getRemappedEnumConstantName(): string;
        static FANCY: $CloudStatus;
        static CODEC: $Codec<$CloudStatus>;
        static FAST: $CloudStatus;
        static OFF: $CloudStatus;
        get key(): string;
        get id(): number;
        get serializedName(): string;
        get caption(): $Component;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $CloudStatus}.
     */
    export type $CloudStatus_ = "false" | "fast" | "true";
    export class $OptionInstance$OptionInstanceSliderButton<N> extends $AbstractOptionSliderButton {
        applyUnsavedValue(): void;
        visible: boolean;
        xOffset: number;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static TEXT_MARGIN: number;
        packedFGColor: number;
        static UNSET_FG_COLOR: number;
        alpha: number;
        options: $Options;
        width: number;
        x: number;
        y: number;
        value: number;
        height: number;
        constructor(arg0: $Options, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $OptionInstance<N>, arg6: $OptionInstance$SliderableValueSet<N>, arg7: $OptionInstance$TooltipSupplier_<N>, arg8: $Consumer_<N>, arg9: boolean);
    }
    export class $HotbarManager {
        get(arg0: number): $Hotbar;
        save(): void;
        static NUM_HOTBAR_GROUPS: number;
        constructor(arg0: $Path_, arg1: $DataFixer);
    }
    export class $GraphicsStatus extends $Enum<$GraphicsStatus> implements $OptionEnum {
        static values(): $GraphicsStatus[];
        static valueOf(arg0: string): $GraphicsStatus;
        getKey(): string;
        getId(): number;
        static byId(arg0: number): $GraphicsStatus;
        getCaption(): $Component;
        static FANCY: $GraphicsStatus;
        static FABULOUS: $GraphicsStatus;
        static FAST: $GraphicsStatus;
        get key(): string;
        get id(): number;
        get caption(): $Component;
    }
    /**
     * Values that may be interpreted as {@link $GraphicsStatus}.
     */
    export type $GraphicsStatus_ = "fast" | "fancy" | "fabulous";
    export class $InputType extends $Enum<$InputType> {
        static values(): $InputType[];
        static valueOf(arg0: string): $InputType;
        isMouse(): boolean;
        isKeyboard(): boolean;
        static MOUSE: $InputType;
        static KEYBOARD_TAB: $InputType;
        static NONE: $InputType;
        static KEYBOARD_ARROW: $InputType;
        get mouse(): boolean;
        get keyboard(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $InputType}.
     */
    export type $InputType_ = "none" | "mouse" | "keyboard_arrow" | "keyboard_tab";
    export class $AttackIndicatorStatus extends $Enum<$AttackIndicatorStatus> implements $OptionEnum {
        static values(): $AttackIndicatorStatus[];
        static valueOf(arg0: string): $AttackIndicatorStatus;
        getKey(): string;
        getId(): number;
        static byId(arg0: number): $AttackIndicatorStatus;
        getCaption(): $Component;
        static CROSSHAIR: $AttackIndicatorStatus;
        static HOTBAR: $AttackIndicatorStatus;
        static OFF: $AttackIndicatorStatus;
        get key(): string;
        get id(): number;
        get caption(): $Component;
    }
    /**
     * Values that may be interpreted as {@link $AttackIndicatorStatus}.
     */
    export type $AttackIndicatorStatus_ = "off" | "crosshair" | "hotbar";
    export class $OptionInstance$LazyEnum<T> extends $Record implements $OptionInstance$CycleableValueSet<T> {
        values(): $Supplier<$List<T>>;
        validateValue(): $Function<T, (T) | undefined>;
        validateValue(arg0: T): (T) | undefined;
        valueListSupplier(): $CycleButton$ValueListSupplier<T>;
        codec(): $Codec<T>;
        constructor(arg0: $Supplier_<$List<T>>, arg1: $Function_<T, (T) | undefined>, arg2: $Codec_<T>);
    }
    /**
     * Values that may be interpreted as {@link $OptionInstance$LazyEnum}.
     */
    export type $OptionInstance$LazyEnum_<T> = { values?: $Supplier_<$List<any>>, codec?: $Codec_<any>, validateValue?: $Function_<any, (T) | undefined>,  } | [values?: $Supplier_<$List<any>>, codec?: $Codec_<any>, validateValue?: $Function_<any, (T) | undefined>, ];
    export class $PeriodicNotificationManager$Notification extends $Record {
        message(): string;
        delay(): number;
        period(): number;
        title(): string;
        constructor(arg0: number, arg1: number, arg2: string, arg3: string);
    }
    /**
     * Values that may be interpreted as {@link $PeriodicNotificationManager$Notification}.
     */
    export type $PeriodicNotificationManager$Notification_ = { message?: string, title?: string, period?: number, delay?: number,  } | [message?: string, title?: string, period?: number, delay?: number, ];
    export class $StringSplitter$WidthLimitedCharSink implements $FormattedCharSink {
    }
    export class $GameNarrator$NarratorInitException extends $SilentInitException {
        constructor(arg0: string);
    }
    export class $DeltaTracker {
        static ZERO: $DeltaTracker;
        static ONE: $DeltaTracker;
    }
    export interface $DeltaTracker {
        getGameTimeDeltaPartialTick(arg0: boolean): number;
        getRealtimeDeltaTicks(): number;
        getGameTimeDeltaTicks(): number;
        get realtimeDeltaTicks(): number;
        get gameTimeDeltaTicks(): number;
    }
    export class $Screenshot {
        close(): $File;
        static takeScreenshot(arg0: $RenderTarget): $NativeImage;
        addRegion(arg0: $ByteBuffer, arg1: number, arg2: number, arg3: number, arg4: number): void;
        saveRow(): void;
        static grab(arg0: $File_, arg1: string, arg2: $RenderTarget, arg3: $Consumer_<$Component>): void;
        static grab(arg0: $File_, arg1: $RenderTarget, arg2: $Consumer_<$Component>): void;
        static SCREENSHOT_DIR: string;
        constructor(arg0: $File_, arg1: number, arg2: number, arg3: number);
    }
    export class $OptionInstance$IntRangeBase {
    }
    export interface $OptionInstance$IntRangeBase extends $OptionInstance$SliderableValueSet<number> {
    }
    export class $Options implements $IMixinOptions {
        load(arg0: boolean): void;
        load(): void;
        save(): void;
        getFile(): $File;
        gamma(): $OptionInstance<number>;
        static isFalse(arg0: string): boolean;
        static isTrue(arg0: string): boolean;
        hideLightningFlash(): $OptionInstance<boolean>;
        handler$kel000$axiom$getCameraType(cir: $CallbackInfoReturnable<any>): void;
        getSoundSourceOptionInstance(arg0: $SoundSource_): $OptionInstance<number>;
        getMenuBackgroundBlurriness(): number;
        simulationDistance(): $OptionInstance<number>;
        darkMojangStudiosBackground(): $OptionInstance<boolean>;
        setKey(arg0: $KeyMapping, arg1: $InputConstants$Key): void;
        sensitivity(): $OptionInstance<number>;
        invertYMouse(): $OptionInstance<boolean>;
        toggleCrouch(): $OptionInstance<boolean>;
        chatLineSpacing(): $OptionInstance<number>;
        attackIndicator(): $OptionInstance<$AttackIndicatorStatus>;
        allowServerListing(): $OptionInstance<boolean>;
        panoramaSpeed(): $OptionInstance<number>;
        highContrast(): $OptionInstance<boolean>;
        useNativeTransport(): boolean;
        showSubtitles(): $OptionInstance<boolean>;
        directionalAudio(): $OptionInstance<boolean>;
        toggleSprint(): $OptionInstance<boolean>;
        hideMatchedNames(): $OptionInstance<boolean>;
        onlyShowSecureChat(): $OptionInstance<boolean>;
        narratorHotkey(): $OptionInstance<boolean>;
        chatHeightFocused(): $OptionInstance<number>;
        autoSuggestions(): $OptionInstance<boolean>;
        entityShadows(): $OptionInstance<boolean>;
        soundDevice(): $OptionInstance<string>;
        toggleModelPart(arg0: $PlayerModelPart_, arg1: boolean): void;
        broadcastOptions(): void;
        isModelPartEnabled(arg0: $PlayerModelPart_): boolean;
        static genericValueLabel(arg0: $Component_, arg1: number): $Component;
        static genericValueLabel(arg0: $Component_, arg1: $Component_): $Component;
        entityDistanceScaling(): $OptionInstance<number>;
        discreteMouseScroll(): $OptionInstance<boolean>;
        static genericValueOrOffLabel(arg0: $Component_, arg1: number): $Component;
        chatHeightUnfocused(): $OptionInstance<number>;
        showAutosaveIndicator(): $OptionInstance<boolean>;
        backgroundForChatOnly(): $OptionInstance<boolean>;
        updateResourcePacks(arg0: $PackRepository): void;
        realmsNotifications(): $OptionInstance<boolean>;
        mouseWheelSensitivity(): $OptionInstance<number>;
        darknessEffectScale(): $OptionInstance<number>;
        japaneseGlyphVariants(): $OptionInstance<boolean>;
        buildPlayerInformation(): $ClientInformation;
        getBackgroundOpacity(arg0: number): number;
        dumpOptionsForReport(): string;
        getEffectiveRenderDistance(): number;
        telemetryOptInExtra(): $OptionInstance<boolean>;
        getSoundSourceVolume(arg0: $SoundSource_): number;
        loadSelectedResourcePacks(arg0: $PackRepository): void;
        chatScale(): $OptionInstance<number>;
        chatWidth(): $OptionInstance<number>;
        chatColors(): $OptionInstance<boolean>;
        mainHand(): $OptionInstance<$HumanoidArm>;
        notificationDisplayTime(): $OptionInstance<number>;
        chatLinksPrompt(): $OptionInstance<boolean>;
        chatOpacity(): $OptionInstance<number>;
        setServerRenderDistance(arg0: number): void;
        hideSplashTexts(): $OptionInstance<boolean>;
        getCloudsType(): $CloudStatus;
        textBackgroundOpacity(): $OptionInstance<number>;
        chatLinks(): $OptionInstance<boolean>;
        menuBackgroundBlurriness(): $OptionInstance<number>;
        fovEffectScale(): $OptionInstance<number>;
        damageTiltStrength(): $OptionInstance<number>;
        screenEffectScale(): $OptionInstance<number>;
        touchscreen(): $OptionInstance<boolean>;
        getBackgroundColor(arg0: number): number;
        getBackgroundColor(arg0: number): number;
        mipmapLevels(): $OptionInstance<number>;
        enableVsync(): $OptionInstance<boolean>;
        glintStrength(): $OptionInstance<number>;
        framerateLimit(): $OptionInstance<number>;
        rawMouseInput(): $OptionInstance<boolean>;
        forceUnicodeFont(): $OptionInstance<boolean>;
        graphicsMode(): $OptionInstance<$GraphicsStatus>;
        biomeBlendRadius(): $OptionInstance<number>;
        cloudStatus(): $OptionInstance<$CloudStatus>;
        getCameraType(): $CameraType;
        setCameraType(arg0: $CameraType_): void;
        ambientOcclusion(): $OptionInstance<boolean>;
        chatVisibility(): $OptionInstance<$ChatVisiblity>;
        reducedDebugInfo(): $OptionInstance<boolean>;
        renderDistance(): $OptionInstance<number>;
        operatorItemsTab(): $OptionInstance<boolean>;
        narrator(): $OptionInstance<$NarratorStatus>;
        chatDelay(): $OptionInstance<number>;
        fullscreen(): $OptionInstance<boolean>;
        guiScale(): $OptionInstance<number>;
        particles(): $OptionInstance<$ParticleStatus>;
        fov(): $OptionInstance<number>;
        glintSpeed(): $OptionInstance<number>;
        autoJump(): $OptionInstance<boolean>;
        prioritizeChunkUpdates(): $OptionInstance<$PrioritizeChunkUpdates>;
        bobView(): $OptionInstance<boolean>;
        onboardingAccessibilityFinished(): void;
        invokeProcessOptionsFancyMenu(arg0: $Options$FieldAccess): void;
        getModelPartsFancyMenu(): $Set<$PlayerModelPart>;
        tutorialStep: $TutorialSteps;
        static RENDER_DISTANCE_REALLY_FAR: number;
        static DEFAULT_SOUND_DEVICE: string;
        keyChat: $KeyMapping;
        resourcePacks: $List<string>;
        keyInventory: $KeyMapping;
        keyCommand: $KeyMapping;
        keySwapOffhand: $KeyMapping;
        keyHotbarSlots: $KeyMapping[];
        keySpectatorOutlines: $KeyMapping;
        static RENDER_DISTANCE_NORMAL: number;
        keySprint: $KeyMapping;
        keyAdvancements: $KeyMapping;
        static RENDER_DISTANCE_EXTREME: number;
        keySaveHotbarActivator: $KeyMapping;
        advancedItemTooltips: boolean;
        fullscreenVideoModeString: string;
        keyFullscreen: $KeyMapping;
        incompatibleResourcePacks: $List<string>;
        languageCode: string;
        static RENDER_DISTANCE_SHORT: number;
        keyDrop: $KeyMapping;
        overrideHeight: number;
        static LOGGER: $Logger;
        keyMappings: $KeyMapping[];
        minecraft: $Minecraft;
        keyAttack: $KeyMapping;
        skipMultiplayerWarning: boolean;
        static RENDER_DISTANCE_FAR: number;
        keyUp: $KeyMapping;
        keyJump: $KeyMapping;
        keyLoadHotbarActivator: $KeyMapping;
        onboardAccessibility: boolean;
        keyShift: $KeyMapping;
        smoothCamera: boolean;
        keyScreenshot: $KeyMapping;
        static AUTO_GUI_SCALE: number;
        keyTogglePerspective: $KeyMapping;
        keySocialInteractions: $KeyMapping;
        pauseOnLostFocus: boolean;
        keyRight: $KeyMapping;
        lastMpIp: string;
        syncWrites: boolean;
        keySmoothCamera: $KeyMapping;
        overrideWidth: number;
        keyLeft: $KeyMapping;
        static GSON: $Gson;
        hideServerAddress: boolean;
        glDebugVerbosity: number;
        static RENDER_DISTANCE_TINY: number;
        keyPlayerList: $KeyMapping;
        static UNLIMITED_FRAMERATE_CUTOFF: number;
        joinedFirstServer: boolean;
        hideBundleTutorial: boolean;
        keyUse: $KeyMapping;
        keyPickItem: $KeyMapping;
        keyDown: $KeyMapping;
        hideGui: boolean;
        constructor(arg0: $Minecraft, arg1: $File_);
        get file(): $File;
        get effectiveRenderDistance(): number;
        set serverRenderDistance(value: number);
        get cloudsType(): $CloudStatus;
        get modelPartsFancyMenu(): $Set<$PlayerModelPart>;
    }
    export class $ResourceLoadStateTracker$ReloadState {
    }
    export class $OptionInstance$IntRange extends $Record implements $OptionInstance$IntRangeBase {
        validateValue(arg0: number): (number) | undefined;
        minInclusive(): number;
        maxInclusive(): number;
        applyValueImmediately(): boolean;
        codec(): $Codec<number>;
        constructor(arg0: number, arg1: number);
        constructor(arg0: number, arg1: number, arg2: boolean);
    }
    /**
     * Values that may be interpreted as {@link $OptionInstance$IntRange}.
     */
    export type $OptionInstance$IntRange_ = { maxInclusive?: number, minInclusive?: number, applyValueImmediately?: boolean,  } | [maxInclusive?: number, minInclusive?: number, applyValueImmediately?: boolean, ];
    export class $ToggleKeyMapping extends $KeyMapping {
        reset(): void;
        static ALL: $Map<string, $KeyMapping>;
        static CATEGORY_INTERFACE: string;
        static CATEGORY_MULTIPLAYER: string;
        static CATEGORY_CREATIVE: string;
        static CATEGORY_MOVEMENT: string;
        static CATEGORY_GAMEPLAY: string;
        static CATEGORY_MISC: string;
        key: $InputConstants$Key;
        static CATEGORY_INVENTORY: string;
        constructor(arg0: string, arg1: number, arg2: string, arg3: $BooleanSupplier_);
    }
    export class $PrioritizeChunkUpdates extends $Enum<$PrioritizeChunkUpdates> implements $OptionEnum {
        static values(): $PrioritizeChunkUpdates[];
        static valueOf(arg0: string): $PrioritizeChunkUpdates;
        getKey(): string;
        getId(): number;
        static byId(arg0: number): $PrioritizeChunkUpdates;
        getCaption(): $Component;
        static NEARBY: $PrioritizeChunkUpdates;
        static NONE: $PrioritizeChunkUpdates;
        static PLAYER_AFFECTED: $PrioritizeChunkUpdates;
        get key(): string;
        get id(): number;
        get caption(): $Component;
    }
    /**
     * Values that may be interpreted as {@link $PrioritizeChunkUpdates}.
     */
    export type $PrioritizeChunkUpdates_ = "none" | "player_affected" | "nearby";
    export class $OptionInstance$UnitDouble extends $Enum<$OptionInstance$UnitDouble> implements $OptionInstance$SliderableValueSet<number> {
        static values(): $OptionInstance$UnitDouble[];
        static valueOf(arg0: string): $OptionInstance$UnitDouble;
        validateValue(arg0: number): (number) | undefined;
        fromSliderValue(arg0: number): $Object;
        toSliderValue(arg0: number): number;
        xmap<R>(arg0: $DoubleFunction_<R>, arg1: $ToDoubleFunction_<R>): $OptionInstance$SliderableValueSet<R>;
        codec(): $Codec<number>;
        static INSTANCE: $OptionInstance$UnitDouble;
    }
    /**
     * Values that may be interpreted as {@link $OptionInstance$UnitDouble}.
     */
    export type $OptionInstance$UnitDouble_ = "instance";
    export class $DeltaTracker$Timer implements $DeltaTracker, $TimerAccessor$1, $TimerAccessor {
        getGameTimeDeltaPartialTick(arg0: boolean): number;
        advanceTime(arg0: number, arg1: boolean): number;
        updatePauseState(arg0: boolean): void;
        updateFrozenState(arg0: boolean): void;
        getRealtimeDeltaTicks(): number;
        getGameTimeDeltaTicks(): number;
        catnip$getDeltaTickResidual(): number;
        getDeltaTickResidual(): number;
        deltaTickResidual: number;
        constructor(arg0: number, arg1: number, arg2: $FloatUnaryOperator_);
        get realtimeDeltaTicks(): number;
        get gameTimeDeltaTicks(): number;
    }
    export class $CameraType extends $Enum<$CameraType> {
        static values(): $CameraType[];
        static valueOf(arg0: string): $CameraType;
        isMirrored(): boolean;
        modifyReturnValue$gdk000$spyglass_improvements$forceFirstPerson(original: boolean): boolean;
        cycle(): $CameraType;
        isFirstPerson(): boolean;
        static THIRD_PERSON_BACK: $CameraType;
        static THIRD_PERSON_FRONT: $CameraType;
        static FIRST_PERSON: $CameraType;
        get mirrored(): boolean;
        get firstPerson(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $CameraType}.
     */
    export type $CameraType_ = "first_person" | "third_person_back" | "third_person_front" | "sub_level_view" | "sub_level_view_unlocked";
    export class $GuiMessage$Line extends $Record {
        tag(): $GuiMessageTag;
        content(): $FormattedCharSequence;
        addedTime(): number;
        endOfEntry(): boolean;
        constructor(arg0: number, arg1: $FormattedCharSequence_, arg2: $GuiMessageTag_, arg3: boolean);
    }
    /**
     * Values that may be interpreted as {@link $GuiMessage$Line}.
     */
    export type $GuiMessage$Line_ = { addedTime?: number, endOfEntry?: boolean, content?: $FormattedCharSequence_, tag?: $GuiMessageTag_,  } | [addedTime?: number, endOfEntry?: boolean, content?: $FormattedCharSequence_, tag?: $GuiMessageTag_, ];
    export class $GameNarrator {
        clear(): void;
        destroy(): void;
        isActive(): boolean;
        say(arg0: $Component_): void;
        updateNarratorStatus(arg0: $NarratorStatus_): void;
        checkStatus(arg0: boolean): void;
        sayNow(arg0: $Component_): void;
        sayNow(arg0: string): void;
        sayChat(arg0: $Component_): void;
        narrator: $Narrator;
        static NO_TITLE: $Component;
        constructor(arg0: $Minecraft);
        get active(): boolean;
    }
    export class $OptionInstance$ClampingLazyMaxIntRange extends $Record implements $OptionInstance$IntRangeBase, $OptionInstance$SliderableOrCyclableValueSet<number> {
        validateValue(arg0: number): (number) | undefined;
        minInclusive(): number;
        maxInclusive(): number;
        valueListSupplier(): $CycleButton$ValueListSupplier<number>;
        maxSupplier(): $IntSupplier;
        createCycleButton(): boolean;
        encodableMaxInclusive(): number;
        codec(): $Codec<number>;
        constructor(arg0: number, arg1: $IntSupplier_, arg2: number);
    }
    /**
     * Values that may be interpreted as {@link $OptionInstance$ClampingLazyMaxIntRange}.
     */
    export type $OptionInstance$ClampingLazyMaxIntRange_ = { minInclusive?: number, maxSupplier?: $IntSupplier_, encodableMaxInclusive?: number,  } | [minInclusive?: number, maxSupplier?: $IntSupplier_, encodableMaxInclusive?: number, ];
    export class $OptionInstance$SliderableValueSet<T> {
    }
    export interface $OptionInstance$SliderableValueSet<T> extends $OptionInstance$ValueSet<T> {
    }
    export class $GuiMessageTag extends $Record {
        static system(): $GuiMessageTag;
        text(): $Component;
        icon(): $GuiMessageTag$Icon;
        static chatNotSecure(): $GuiMessageTag;
        static chatModified(arg0: string): $GuiMessageTag;
        static systemSinglePlayer(): $GuiMessageTag;
        indicatorColor(): number;
        logTag(): string;
        static chatError(): $GuiMessageTag;
        constructor(arg0: number, arg1: $GuiMessageTag$Icon_, arg2: $Component_, arg3: string);
    }
    /**
     * Values that may be interpreted as {@link $GuiMessageTag}.
     */
    export type $GuiMessageTag_ = { text?: $Component_, logTag?: string, icon?: $GuiMessageTag$Icon_, indicatorColor?: number,  } | [text?: $Component_, logTag?: string, icon?: $GuiMessageTag$Icon_, indicatorColor?: number, ];
    export class $Options$OptionAccess {
    }
    export interface $Options$OptionAccess {
    }
    /**
     * Values that may be interpreted as {@link $Options$OptionAccess}.
     */
    export type $Options$OptionAccess_ = (() => void);
    export class $PeriodicNotificationManager extends $SimplePreparableReloadListener<$Map<string, $List<$PeriodicNotificationManager$Notification>>> implements $AutoCloseable {
        apply(arg0: $Map_<string, $List_<$PeriodicNotificationManager$Notification_>>, arg1: $ResourceManager, arg2: $ProfilerFiller): void;
        close(): void;
        constructor(arg0: $ResourceLocation_, arg1: $Object2BooleanFunction_<string>);
    }
    export class $GuiMessage extends $Record {
        signature(): $MessageSignature;
        tag(): $GuiMessageTag;
        content(): $Component;
        icon(): $GuiMessageTag$Icon;
        addedTime(): number;
        constructor(arg0: number, arg1: $Component_, arg2: $MessageSignature_, arg3: $GuiMessageTag_);
    }
    /**
     * Values that may be interpreted as {@link $GuiMessage}.
     */
    export type $GuiMessage_ = { addedTime?: number, signature?: $MessageSignature_, content?: $Component_, tag?: $GuiMessageTag_,  } | [addedTime?: number, signature?: $MessageSignature_, content?: $Component_, tag?: $GuiMessageTag_, ];
    export class $RecipeBookCategories extends $Enum<$RecipeBookCategories> implements $IExtensibleEnum, $RecipeBookCategoriesAccessor {
        static values(): $RecipeBookCategories[];
        static valueOf(arg0: string): $RecipeBookCategories;
        static getExtensionInfo(): $ExtensionInfo;
        getIconItems(): $List<$ItemStack>;
        static setAGGREGATE_CATEGORIES$connector_$md$7c0e7e$0(arg0: $Map_<any, any>): void;
        static getCategories(arg0: $RecipeBookType_): $List<$RecipeBookCategories>;
        static EXPANDEDDELIGHT_JUICING_SEARCH: $RecipeBookCategories;
        static CRAFTING_REDSTONE: $RecipeBookCategories;
        static FARMERSDELIGHT_COOKING_SEARCH: $RecipeBookCategories;
        static CRAFTING_SEARCH: $RecipeBookCategories;
        static BLAST_FURNACE_MISC: $RecipeBookCategories;
        static SMOKER_FOOD: $RecipeBookCategories;
        static CRAFTING_BUILDING_BLOCKS: $RecipeBookCategories;
        static FARMERSDELIGHT_COOKING_DRINKS: $RecipeBookCategories;
        static SMOKER_CATEGORIES: $List<$RecipeBookCategories>;
        static SMOKER_SEARCH: $RecipeBookCategories;
        static STONECUTTER: $RecipeBookCategories;
        static AGGREGATE_CATEGORIES: $Map<$RecipeBookCategories, $List<$RecipeBookCategories>>;
        static CRAFTING_EQUIPMENT: $RecipeBookCategories;
        static BLAST_FURNACE_BLOCKS: $RecipeBookCategories;
        static BLAST_FURNACE_CATEGORIES: $List<$RecipeBookCategories>;
        static FARMERSDELIGHT_COOKING_MEALS: $RecipeBookCategories;
        static EXPANDEDDELIGHT_JUICING_MISC: $RecipeBookCategories;
        static CRAFTING_MISC: $RecipeBookCategories;
        static CAMPFIRE: $RecipeBookCategories;
        static FURNACE_CATEGORIES: $List<$RecipeBookCategories>;
        static CRAFTING_CATEGORIES: $List<$RecipeBookCategories>;
        static SMITHING: $RecipeBookCategories;
        static FURNACE_FOOD: $RecipeBookCategories;
        static EXPANDEDDELIGHT_JUICING_DRINKS: $RecipeBookCategories;
        static FURNACE_BLOCKS: $RecipeBookCategories;
        static FARMERSDELIGHT_COOKING_MISC: $RecipeBookCategories;
        static FURNACE_SEARCH: $RecipeBookCategories;
        static BLAST_FURNACE_SEARCH: $RecipeBookCategories;
        static UNKNOWN: $RecipeBookCategories;
        static FURNACE_MISC: $RecipeBookCategories;
        static get extensionInfo(): $ExtensionInfo;
        get iconItems(): $List<$ItemStack>;
        static set AGGREGATE_CATEGORIES$connector_$md$7c0e7e$0(value: $Map_<any, any>);
    }
    /**
     * Values that may be interpreted as {@link $RecipeBookCategories}.
     */
    export type $RecipeBookCategories_ = "crafting_search" | "crafting_building_blocks" | "crafting_redstone" | "crafting_equipment" | "crafting_misc" | "furnace_search" | "furnace_food" | "furnace_blocks" | "furnace_misc" | "blast_furnace_search" | "blast_furnace_blocks" | "blast_furnace_misc" | "smoker_search" | "smoker_food" | "stonecutter" | "smithing" | "campfire" | "unknown" | "expandeddelight_juicing_drinks" | "expandeddelight_juicing_misc" | "expandeddelight_juicing_search" | "farmersdelight_cooking_drinks" | "farmersdelight_cooking_meals" | "farmersdelight_cooking_misc" | "farmersdelight_cooking_search";
    export class $OptionInstance$Enum<T> extends $Record implements $OptionInstance$CycleableValueSet<T> {
        values(): $List<T>;
        validateValue(arg0: T): (T) | undefined;
        valueListSupplier(): $CycleButton$ValueListSupplier<T>;
        codec(): $Codec<T>;
        constructor(arg0: $List_<T>, arg1: $Codec_<T>);
    }
    /**
     * Values that may be interpreted as {@link $OptionInstance$Enum}.
     */
    export type $OptionInstance$Enum_<T> = { values?: $List_<any>, codec?: $Codec_<any>,  } | [values?: $List_<any>, codec?: $Codec_<any>, ];
    export class $OptionInstance$TooltipSupplier<T> {
    }
    export interface $OptionInstance$TooltipSupplier<T> {
        apply(arg0: T): $Tooltip;
    }
    /**
     * Values that may be interpreted as {@link $OptionInstance$TooltipSupplier}.
     */
    export type $OptionInstance$TooltipSupplier_<T> = ((arg0: T) => $Tooltip);
    export class $CommandHistory {
        history(): $Collection<string>;
        addCommand(arg0: string): void;
        constructor(arg0: $Path_);
    }
    export class $Camera implements $CameraAccessor$1, $CameraZoomExtension, $CameraWaterOcclusionExtension, $CameraAccessor {
        reset(): void;
        setup(arg0: $BlockGetter, arg1: $Entity, arg2: boolean, arg3: boolean, arg4: number): void;
        move(arg0: number, arg1: number, arg2: number): void;
        getEntity(): $Entity;
        getPosition(): $Vec3;
        isInitialized(): boolean;
        handler$hoa000$sable$getFluidInCamera(arg0: $CallbackInfoReturnable<any>): void;
        handler$hph001$sable$getFluidInCamera(arg0: $CallbackInfoReturnable<any>): void;
        handler$epm000$relics$onRotationUpdate(arg0: number, arg1: number, arg2: number, arg3: $CallbackInfo): void;
        handler$jih000$freecam$onGetSubmersionType(cir: $CallbackInfoReturnable<any>): void;
        sable$setIgnoreOcclusion(arg0: boolean): void;
        sable$isIgnoreOcclusion(): boolean;
        tick(): void;
        getLeftVector(): $Vector3f;
        getBlockAtCamera(): $BlockState;
        sable$isOccluded(): boolean;
        getLookVector(): $Vector3f;
        getNearPlane(): $Camera$NearPlane;
        sable$getZoomAmount(): number;
        handler$cad000$supplementaries$supp$setupCannonCamera(arg0: $BlockGetter, arg1: $Entity, arg2: boolean, arg3: boolean, arg4: number, arg5: $CallbackInfo): void;
        isDetached(): boolean;
        sable$setZoomAmount(arg0: number): void;
        setPosition(arg0: $Vec3_): void;
        setPosition(arg0: number, arg1: number, arg2: number): void;
        handler$kdk000$axiom$getMaxZoom(d: number, cir: $CallbackInfoReturnable<any>): void;
        handler$ief000$sable$rotateView(arg0: number, arg1: number, arg2: number, arg3: $CallbackInfo): void;
        getUpVector(): $Vector3f;
        /**
         * @deprecated
         */
        setRotation(arg0: number, arg1: number): void;
        setRotation(arg0: number, arg1: number, arg2: number): void;
        getBlockPosition(): $BlockPos;
        getFluidInCamera(): $FogType;
        getPartialTickTime(): number;
        rotation(): $Quaternionf;
        getYRot(): number;
        getXRot(): number;
        handler$jih000$freecam$onUpdate(area: $BlockGetter, newFocusedEntity: $Entity, thirdPerson: boolean, inverseView: boolean, tickDelta: number, ci: $CallbackInfo): void;
        handler$faj000$relics$onSetup(arg0: $BlockGetter, arg1: $Entity, arg2: boolean, arg3: boolean, arg4: number, arg5: $CallbackInfo): void;
        handler$zzi000$sodium_extra$noLerp(arg0: $CallbackInfo): void;
        getRoll(): number;
        getMaxZoom(arg0: number): number;
        setDetached(arg0: boolean): void;
        js$invokeSetPosition(arg0: number, arg1: number, arg2: number): void;
        eyeHeightOld: number;
        static FOG_DISTANCE_SCALE: number;
        eyeHeight: number;
        static $assertionsDisabled: boolean;
        constructor();
        get entity(): $Entity;
        get initialized(): boolean;
        get leftVector(): $Vector3f;
        get blockAtCamera(): $BlockState;
        get lookVector(): $Vector3f;
        get nearPlane(): $Camera$NearPlane;
        get upVector(): $Vector3f;
        get blockPosition(): $BlockPos;
        get fluidInCamera(): $FogType;
        get partialTickTime(): number;
        get YRot(): number;
        get XRot(): number;
        get roll(): number;
    }
    export class $StringSplitter$LinePosConsumer {
    }
    export interface $StringSplitter$LinePosConsumer {
        accept(arg0: $Style, arg1: number, arg2: number): void;
    }
    /**
     * Values that may be interpreted as {@link $StringSplitter$LinePosConsumer}.
     */
    export type $StringSplitter$LinePosConsumer_ = ((arg0: $Style, arg1: number, arg2: number) => void);
    export class $User$Type extends $Enum<$User$Type> {
        getName(): string;
        static values(): $User$Type[];
        static valueOf(arg0: string): $User$Type;
        static byName(arg0: string): $User$Type;
        static MOJANG: $User$Type;
        static LEGACY: $User$Type;
        static MSA: $User$Type;
    }
    /**
     * Values that may be interpreted as {@link $User$Type}.
     */
    export type $User$Type_ = "legacy" | "mojang" | "msa";
    export class $Minecraft$GameLoadCookie extends $Record {
        realmsClient(): $RealmsClient;
        quickPlayData(): $GameConfig$QuickPlayData;
        constructor(realmsClient: $RealmsClient, quickPlayData: $GameConfig$QuickPlayData_);
    }
    /**
     * Values that may be interpreted as {@link $Minecraft$GameLoadCookie}.
     */
    export type $Minecraft$GameLoadCookie_ = { realmsClient?: $RealmsClient, quickPlayData?: $GameConfig$QuickPlayData_,  } | [realmsClient?: $RealmsClient, quickPlayData?: $GameConfig$QuickPlayData_, ];
    export class $OptionInstance<T> implements $OptionInstanceAccessor<any> {
        get(): $Object;
        values(): $OptionInstance$ValueSet<$Object>;
        set(arg0: $Object): void;
        static createBoolean(arg0: string, arg1: boolean, arg2: $Consumer_<boolean>): $OptionInstance<boolean>;
        static createBoolean(arg0: string, arg1: boolean): $OptionInstance<boolean>;
        static createBoolean(arg0: string, arg1: $OptionInstance$TooltipSupplier_<boolean>, arg2: boolean, arg3: $Consumer_<boolean>): $OptionInstance<boolean>;
        static createBoolean(arg0: string, arg1: $OptionInstance$TooltipSupplier_<boolean>, arg2: boolean): $OptionInstance<boolean>;
        static createBoolean(arg0: string, arg1: $OptionInstance$TooltipSupplier_<boolean>, arg2: $OptionInstance$CaptionBasedToString_<boolean>, arg3: boolean, arg4: $Consumer_<boolean>): $OptionInstance<boolean>;
        static forOptionEnum<T extends $OptionEnum>(): $OptionInstance$CaptionBasedToString<T>;
        static cachedConstantTooltip<T>(arg0: $Component_): $OptionInstance$TooltipSupplier<T>;
        codec(): $Codec<$Object>;
        static noTooltip<T>(): $OptionInstance$TooltipSupplier<T>;
        createButton(arg0: $Options, arg1: number, arg2: number, arg3: number): $AbstractWidget;
        createButton(arg0: $Options): $AbstractWidget;
        createButton(arg0: $Options, arg1: number, arg2: number, arg3: number, arg4: $Consumer_<$Object>): $AbstractWidget;
        getInitialValue(): $Object;
        caption: $Component;
        static BOOLEAN_VALUES: $OptionInstance$Enum<boolean>;
        value: $Object;
        static BOOLEAN_TO_STRING: $OptionInstance$CaptionBasedToString<boolean>;
        constructor(arg0: string, arg1: $OptionInstance$TooltipSupplier_<$Object>, arg2: $OptionInstance$CaptionBasedToString_<$Object>, arg3: $OptionInstance$ValueSet<$Object>, arg4: $Object, arg5: $Consumer_<$Object>);
        constructor(arg0: string, arg1: $OptionInstance$TooltipSupplier_<$Object>, arg2: $OptionInstance$CaptionBasedToString_<$Object>, arg3: $OptionInstance$ValueSet<$Object>, arg4: $Codec_<$Object>, arg5: $Object, arg6: $Consumer_<$Object>);
        get initialValue(): $Object;
    }
    export class $StringSplitter$LineComponent implements $FormattedText {
        getString(): string;
        get string(): string;
    }
    export class $Minecraft extends $ReentrantBlockableEventLoop<$Runnable> implements $WindowEventHandler, $IMinecraftExtension, $MinecraftClientAccessor, $AccessorMinecraft, $MinecraftClientAccessor$1, $MinecraftClientInvoker, $MinecraftClientAccessor$2, $MinecraftClientKJS, $MinecraftAccessor, $IMixinMinecraft, $MinecraftExt {
        run(): void;
        static getInstance(): $Minecraft;
        stop(): void;
        destroy(): void;
        setLevel(arg0: $ClientLevel, arg1: $ReceivingLevelScreen$Reason_): void;
        disconnect(arg0: $Screen): void;
        disconnect(): void;
        disconnect(arg0: $Screen, arg1: boolean): void;
        isRunning(): boolean;
        handler$hml000$sable$postCycleCameraType(arg0: $CallbackInfo): void;
        redirect$keh000$axiom$updateSelectedSlot(instance: $Inventory, value: number): void;
        handler$keh000$axiom$getMainRenderTarget(cir: $CallbackInfoReturnable<any>): void;
        handler$keh000$axiom$handleKeyboards(ci: $CallbackInfo): void;
        handler$keh000$axiom$continueAttack(attacking: boolean, ci: $CallbackInfo): void;
        getCurrentServer(): $ServerData;
        getProfiler(): $ProfilerFiller;
        tick(): void;
        static crash(arg0: $Minecraft, arg1: $File_, arg2: $CrashReport): void;
        getProxy(): $Proxy;
        getUser(): $User;
        setScreen(arg0: $Screen): void;
        handler$keh000$axiom$pickBlockInfinite(ci: $CallbackInfo): void;
        handler$bjh002$veil$close(arg0: $CallbackInfo): void;
        emergencySaveAndCrash(arg0: $CrashReport): void;
        debugClientMetricsStart(arg0: $Consumer_<$Component>): boolean;
        hasSingleplayerServer(): boolean;
        getSingleplayerServer(): $IntegratedServer;
        debugFpsMeterKeyPress(arg0: number): void;
        reloadResourcePacks(): $CompletableFuture<void>;
        getMainRenderTarget(): $RenderTarget;
        clearResourcePacksOnError(arg0: $Throwable, arg1: $Component_, arg2: $Minecraft$GameLoadCookie_): void;
        createWorldOpenFlows(): $WorldOpenFlows;
        updateReportEnvironment(arg0: $ReportEnvironment_): void;
        getTelemetryManager(): $ClientTelemetryManager;
        extraTelemetryAvailable(): boolean;
        static useAmbientOcclusion(): boolean;
        getDownloadedPackSource(): $DownloadedPackSource;
        getResourcePackDirectory(): $Path;
        grabPanoramixScreenshot(arg0: $File_, arg1: number, arg2: number): $Component;
        getProgressListener(): $StoringChunkProgressListener;
        shouldEntityAppearGlowing(arg0: $Entity): boolean;
        getResourcePackRepository(): $PackRepository;
        getMinecraftSessionService(): $MinecraftSessionService;
        showOnlyReducedInfo(): boolean;
        getMobEffectTextures(): $MobEffectTextureManager;
        getPaintingTextures(): $PaintingTextureManager;
        getGpuWarnlistManager(): $GpuWarnlistManager;
        getMapDecorationTextures(): $MapDecorationTextureManager;
        telemetryOptInExtra(): boolean;
        static useShaderTransparency(): boolean;
        getProfileKeyPairManager(): $ProfileKeyPairManager;
        getSituationalMusic(): $Music;
        getVanillaPackResources(): $VanillaPackResources;
        getEntityRenderDispatcher(): $EntityRenderDispatcher;
        wrapOperation$keh000$axiom$handleKeybinds_setScreen(instance: $Minecraft, screen: $Screen, original: $Operation_<any>): void;
        canValidateProfileKeys(): boolean;
        getPlayerSocialManager(): $PlayerSocialManager;
        isTextFilteringEnabled(): boolean;
        getReportingContext(): $ReportingContext;
        axiom$popMainRenderTarget(): void;
        axiom$setRightClickDelay(rightClickDelay: number): void;
        getScheduledEvents(): $ScheduledEvents;
        prepareForMultiplayer(): void;
        axiom$pushMainRenderTarget(renderTarget: $RenderTarget): void;
        axiom$getRightClickDelay(): number;
        axiom$addCustomNbtData(itemStack: $ItemStack_, blockEntity: $BlockEntity, registryAccess: $RegistryAccess): void;
        handler$cgc000$transition$fillReport(theCrash: $CrashReport, ci: $CallbackInfoReturnable<any>): void;
        getResourceManager(): $ResourceManager;
        getTextureManager(): $TextureManager;
        handler$keh000$axiom$resizeDisplay(ci: $CallbackInfo): void;
        handler$bif000$veil$endFrame(arg0: $CallbackInfo): void;
        handler$bif000$veil$beginFrame(arg0: $CallbackInfo): void;
        handler$keh001$axiom$setScreen(screen: $Screen, ci: $CallbackInfo): void;
        handler$keh000$axiom$afterMainBlit(ci: $CallbackInfo): void;
        getProfileKeySignatureValidator(): $SignatureValidator;
        handler$keh000$axiom$startAttack(ci: $CallbackInfoReturnable<any>): void;
        clearDownloadedResourcePacks(): void;
        handler$keh000$axiom$startUseItem(ci: $CallbackInfo): void;
        handler$kei000$axiom$pickBlock(ci: $CallbackInfo): void;
        handler$keh000$axiom$setLevel(ci: $CallbackInfo): void;
        handler$keh000$axiom$onRightClick(ci: $CallbackInfo): void;
        getBlockEntityRenderDispatcher(): $BlockEntityRenderDispatcher;
        static getFPS$sodium_extra_$md$7c0e7e$0(): number;
        localvar$kcj000$fabric_events_interaction_v0$modifyItemPick(arg0: $ItemStack_): $ItemStack;
        modifyExpressionValue$gdm000$spyglass_improvements$handleInput(original: boolean): boolean;
        handler$gdm000$spyglass_improvements$stopUsing(ci: $CallbackInfo): void;
        handler$bbi000$iris$trackLastDimensionOnLeave(arg0: $Screen, arg1: $CallbackInfo): void;
        handler$jhk000$irons_spellbooks$changeGlowOutline(arg0: $Entity, arg1: $CallbackInfoReturnable<any>): void;
        wrapWithCondition$keh000$axiom$handleKeybindsSendPacket(instance: $ClientPacketListener, packet: $Packet<any>): boolean;
        handler$kcj000$fabric_events_interaction_v0$cancelItemPick(arg0: $CallbackInfo): void;
        getGuiSprites(): $GuiSpriteManager;
        getItemRenderer(): $ItemRenderer;
        getModelManager(): $ModelManager;
        renderBuffers(): $RenderBuffers;
        realmsDataFetcher(): $RealmsDataFetcher;
        commandHistory(): $CommandHistory;
        directoryValidator(): $DirectoryValidator;
        isLocalServer(): boolean;
        allowsMultiplayer(): boolean;
        quickPlayLog(): $QuickPlayLog;
        static checkModStatus(): $ModCheck;
        getBlockRenderer(): $BlockRenderDispatcher;
        updateFontOptions(): void;
        setWindowActive(arg0: boolean): void;
        resizeDisplay(): void;
        isGameLoadFinished(): boolean;
        multiplayerBan(): $BanDetails;
        updateTitle(): void;
        delayCrashRaw(arg0: $CrashReport): void;
        isEnforceUnicode(): boolean;
        getLevelSource(): $LevelStorageSource;
        getChatStatus(): $Minecraft$ChatStatus;
        getLaunchedVersion(): string;
        getVersionType(): string;
        getDebugOverlay(): $DebugScreenOverlay;
        setLastInputType(arg0: $InputType_): void;
        getFrameTimeNs(): number;
        cursorEntered(): void;
        getCameraEntity(): $Entity;
        getMusicManager(): $MusicManager;
        addCustomNbtData(arg0: $ItemStack_, arg1: $BlockEntity, arg2: $RegistryAccess): void;
        doWorldLoad(arg0: $LevelStorageSource$LevelStorageAccess, arg1: $PackRepository, arg2: $WorldStem_, arg3: boolean): void;
        forceSetScreen(arg0: $Screen): void;
        isNameBanned(): boolean;
        clearClientLevel(arg0: $Screen): void;
        allowsRealms(): boolean;
        allowsTelemetry(): boolean;
        static renderNames(): boolean;
        static useFancyGraphics(): boolean;
        getGpuUtilization(): number;
        static getLauncherBrand(): string;
        updateMaxMipLevel(arg0: number): void;
        getSkinManager(): $SkinManager;
        getLastInputType(): $InputType;
        getNarrator(): $GameNarrator;
        getLanguageManager(): $LanguageManager;
        setCameraEntity(arg0: $Entity): void;
        getHotbarManager(): $HotbarManager;
        getFixerUpper(): $DataFixer;
        delayTextureReload(): $CompletableFuture<void>;
        isSingleplayer(): boolean;
        getItemColors(): $ItemColors;
        getBlockColors(): $BlockColors;
        getEntityModels(): $EntityModelSet;
        isLocalPlayer(arg0: $UUID_): boolean;
        getTutorial(): $Tutorial;
        getSplashManager(): $SplashManager;
        getSoundManager(): $SoundManager;
        isWindowActive(): boolean;
        getGameProfile(): $GameProfile;
        getTextureAtlas(arg0: $ResourceLocation_): $Function<$ResourceLocation, $TextureAtlasSprite>;
        getChatListener(): $ChatListener;
        getTitle(): string;
        getWindow(): $Window;
        setOverlay(arg0: $Overlay): void;
        delayCrash(arg0: $CrashReport): void;
        fillReport(arg0: $CrashReport): $CrashReport;
        static fillReport(arg0: $Minecraft, arg1: $LanguageManager, arg2: string, arg3: $Options, arg4: $CrashReport): void;
        getToasts(): $ToastComponent;
        getFps(): number;
        pauseGame(arg0: boolean): void;
        isBlocked(arg0: $UUID_): boolean;
        isDemo(): boolean;
        isPaused(): boolean;
        getOverlay(): $Overlay;
        getLocale(): $Locale;
        popGuiLayer(): void;
        pushGuiLayer(arg0: $Screen): void;
        getCurrentWorldName(): string;
        setCurrentScreen(gui: $Screen): void;
        setActivePostShader(id: $ResourceLocation_): void;
        getBlockTextureAtlas(): $Function<$ResourceLocation, $TextureAtlasSprite>;
        setStatusMessage(message: $Component_): void;
        getKeyBindPressedTicks(id: string): number;
        getCurrentScreen(): $Screen;
        isKeyMappingDown(key: $KeyMapping): boolean;
        /**
         * Runs the specified console command client-side with the player's permission level. The command won't output any logs in chat nor console.
         * 
         * @param command The console command. Slash at the beginning is optional.
         */
        runCommandSilent(command: string): void;
        getParticleTextureAtlas(): $Function<$ResourceLocation, $TextureAtlasSprite>;
        setTitle(t: string): void;
        getName(): $Component;
        isKeyBindDown(id: string): boolean;
        isCtrlDown(): boolean;
        /**
         * Runs the specified console command client-side with the player's permission level.
         * 
         * @param command The console command. Slash at the beginning is optional.
         */
        runCommand(command: string): void;
        isShiftDown(): boolean;
        isKeyDown(key: number): boolean;
        isKeyDown(keyName: string): boolean;
        isAltDown(): boolean;
        self(): $Minecraft;
        tell(message: $Component_): void;
        scheduleInTicks(ticks: $TickDuration_, callback: $ScheduledEvents$Callback_): $ScheduledEvents$ScheduledEvent;
        scheduleRepeating(timer: $TemporalAmount_, callback: $ScheduledEvents$Callback_): $ScheduledEvents$ScheduledEvent;
        scheduleRepeatingInTicks(ticks: $TickDuration_, callback: $ScheduledEvents$Callback_): $ScheduledEvents$ScheduledEvent;
        schedule(timer: $TemporalAmount_, callback: $ScheduledEvents$Callback_): $ScheduledEvents$ScheduledEvent;
        getDisplayName(): $Component;
        getConnection(): $Connection;
        getTimer(): $DeltaTracker$Timer;
        openChatScreenFancyMenu(arg0: string): void;
        bookshelf$getFontManager(): $FontManager;
        getReloadStateTrackerFancyMenu(): $ResourceLoadStateTracker;
        create$setMissTime(arg0: number): void;
        getItemUseCooldown(): number;
        static instance: $Minecraft;
        crosshairPickEntity: $Entity;
        screen: $Screen;
        cameraEntity: $Entity;
        mainRenderTarget: $RenderTarget;
        running: boolean;
        sectionVisibility: boolean;
        static ON_OSX: boolean;
        mouseHandler: $MouseHandler;
        static UNIFORM_FONT: $ResourceLocation;
        gameRenderer: $GameRenderer;
        wireframe: boolean;
        options: $Options;
        levelRenderer: $LevelRenderer;
        player: $LocalPlayer;
        pendingConnection: $Connection;
        fontFilterFishy: $Font;
        missTime: number;
        level: $ClientLevel;
        gameDirectory: $File;
        sectionPath: boolean;
        debugRenderer: $DebugRenderer;
        noRender: boolean;
        static DEFAULT_FONT: $ResourceLocation;
        fpsString: string;
        keyboardHandler: $KeyboardHandler;
        fontManager: $FontManager;
        static UPDATE_DRIVERS_ADVICE: string;
        particleEngine: $ParticleEngine;
        clientTickCount: number;
        gui: $Gui;
        gameMode: $MultiPlayerGameMode;
        static ALT_FONT: $ResourceLocation;
        hitResult: $HitResult;
        smartCull: boolean;
        font: $Font;
        constructor(arg0: $GameConfig);
        get currentServer(): $ServerData;
        get profiler(): $ProfilerFiller;
        get proxy(): $Proxy;
        get user(): $User;
        get singleplayerServer(): $IntegratedServer;
        get telemetryManager(): $ClientTelemetryManager;
        get downloadedPackSource(): $DownloadedPackSource;
        get resourcePackDirectory(): $Path;
        get progressListener(): $StoringChunkProgressListener;
        get resourcePackRepository(): $PackRepository;
        get minecraftSessionService(): $MinecraftSessionService;
        get mobEffectTextures(): $MobEffectTextureManager;
        get paintingTextures(): $PaintingTextureManager;
        get gpuWarnlistManager(): $GpuWarnlistManager;
        get mapDecorationTextures(): $MapDecorationTextureManager;
        get profileKeyPairManager(): $ProfileKeyPairManager;
        get situationalMusic(): $Music;
        get vanillaPackResources(): $VanillaPackResources;
        get entityRenderDispatcher(): $EntityRenderDispatcher;
        get playerSocialManager(): $PlayerSocialManager;
        get textFilteringEnabled(): boolean;
        get reportingContext(): $ReportingContext;
        get scheduledEvents(): $ScheduledEvents;
        get resourceManager(): $ResourceManager;
        get textureManager(): $TextureManager;
        get profileKeySignatureValidator(): $SignatureValidator;
        get blockEntityRenderDispatcher(): $BlockEntityRenderDispatcher;
        static get FPS$sodium_extra_$md$7c0e7e$0(): number;
        get guiSprites(): $GuiSpriteManager;
        get itemRenderer(): $ItemRenderer;
        get modelManager(): $ModelManager;
        get localServer(): boolean;
        get blockRenderer(): $BlockRenderDispatcher;
        get gameLoadFinished(): boolean;
        get enforceUnicode(): boolean;
        get levelSource(): $LevelStorageSource;
        get chatStatus(): $Minecraft$ChatStatus;
        get launchedVersion(): string;
        get versionType(): string;
        get debugOverlay(): $DebugScreenOverlay;
        get frameTimeNs(): number;
        get musicManager(): $MusicManager;
        get nameBanned(): boolean;
        get gpuUtilization(): number;
        static get launcherBrand(): string;
        get skinManager(): $SkinManager;
        get narrator(): $GameNarrator;
        get languageManager(): $LanguageManager;
        get hotbarManager(): $HotbarManager;
        get fixerUpper(): $DataFixer;
        get singleplayer(): boolean;
        get itemColors(): $ItemColors;
        get blockColors(): $BlockColors;
        get entityModels(): $EntityModelSet;
        get tutorial(): $Tutorial;
        get splashManager(): $SplashManager;
        get soundManager(): $SoundManager;
        get gameProfile(): $GameProfile;
        get chatListener(): $ChatListener;
        get window(): $Window;
        get toasts(): $ToastComponent;
        get fps(): number;
        get demo(): boolean;
        get paused(): boolean;
        get locale(): $Locale;
        get currentWorldName(): string;
        set activePostShader(value: $ResourceLocation_);
        get blockTextureAtlas(): $Function<$ResourceLocation, $TextureAtlasSprite>;
        set statusMessage(value: $Component_);
        get particleTextureAtlas(): $Function<$ResourceLocation, $TextureAtlasSprite>;
        get ctrlDown(): boolean;
        get shiftDown(): boolean;
        get altDown(): boolean;
        get displayName(): $Component;
        get connection(): $Connection;
        get timer(): $DeltaTracker$Timer;
        get reloadStateTrackerFancyMenu(): $ResourceLoadStateTracker;
        get itemUseCooldown(): number;
    }
    export class $Camera$NearPlane {
        getBottomLeft(): $Vec3;
        getBottomRight(): $Vec3;
        getPointOnPlane(arg0: number, arg1: number): $Vec3;
        getTopRight(): $Vec3;
        getTopLeft(): $Vec3;
        forward: $Vec3;
        constructor(arg0: $Vec3_, arg1: $Vec3_, arg2: $Vec3_);
        get bottomLeft(): $Vec3;
        get bottomRight(): $Vec3;
        get topRight(): $Vec3;
        get topLeft(): $Vec3;
    }
    export class $GuiMessageTag$Icon extends $Enum<$GuiMessageTag$Icon> {
        static values(): $GuiMessageTag$Icon[];
        static valueOf(arg0: string): $GuiMessageTag$Icon;
        draw(arg0: $GuiGraphics, arg1: number, arg2: number): void;
        static CHAT_MODIFIED: $GuiMessageTag$Icon;
        sprite: $ResourceLocation;
        width: number;
        height: number;
    }
    /**
     * Values that may be interpreted as {@link $GuiMessageTag$Icon}.
     */
    export type $GuiMessageTag$Icon_ = "chat_modified";
    export class $KeyboardHandler {
        setup(arg0: number): void;
        tick(): void;
        setClipboard(arg0: string): void;
        keyPress(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void;
        handler$cak000$supplementaries$supp$onKeyPressCancellable(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $CallbackInfo): void;
        handler$jpd000$betterf3$processF3(key: number, cir: $CallbackInfoReturnable<any>): void;
        handler$fab000$relics$onKeyPress(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $CallbackInfo): void;
        getClipboard(): string;
        handler$bgp000$veil$handleChunkDebugKeys(arg0: number, arg1: $CallbackInfoReturnable<any>): void;
        handler$bgp000$veil$printChunkDebugKeys(arg0: number, arg1: $CallbackInfoReturnable<any>): void;
        handler$jpd000$betterf3$processF3Messages(key: number, cir: $CallbackInfoReturnable<any>): void;
        cached_key_FancyMenu: number;
        cached_scanCode_FancyMenu: number;
        cached_action_FancyMenu: number;
        cached_char_codePoint_FancyMenu: number;
        static DEBUG_CRASH_TIME: number;
        cached_char_windowPointer_FancyMenu: number;
        cached_char_modifiers_FancyMenu: number;
        cached_modifiers_FancyMenu: number;
        constructor(arg0: $Minecraft);
        set up(value: number);
    }
    export class $StringSplitter$WidthProvider {
    }
    export interface $StringSplitter$WidthProvider {
        getWidth(arg0: number, arg1: $Style): number;
    }
    /**
     * Values that may be interpreted as {@link $StringSplitter$WidthProvider}.
     */
    export type $StringSplitter$WidthProvider_ = ((arg0: number, arg1: $Style) => number);
    export class $ResourceLoadStateTracker {
        startReload(arg0: $ResourceLoadStateTracker$ReloadReason_, arg1: $List_<$PackResources>): void;
        startRecovery(arg0: $Throwable): void;
        fillCrashReport(arg0: $CrashReport): void;
        finishReload(): void;
        constructor();
    }
    export class $StringSplitter$LineBreakFinder implements $FormattedCharSink {
    }
    export class $ResourceLoadStateTracker$ReloadReason extends $Enum<$ResourceLoadStateTracker$ReloadReason> {
        static values(): $ResourceLoadStateTracker$ReloadReason[];
        static valueOf(arg0: string): $ResourceLoadStateTracker$ReloadReason;
        static INITIAL: $ResourceLoadStateTracker$ReloadReason;
        static MANUAL: $ResourceLoadStateTracker$ReloadReason;
        static UNKNOWN: $ResourceLoadStateTracker$ReloadReason;
    }
    /**
     * Values that may be interpreted as {@link $ResourceLoadStateTracker$ReloadReason}.
     */
    export type $ResourceLoadStateTracker$ReloadReason_ = "initial" | "manual" | "unknown";
    export class $OptionInstance$SliderableOrCyclableValueSet<T> {
    }
    export interface $OptionInstance$SliderableOrCyclableValueSet<T> extends $OptionInstance$CycleableValueSet<T>, $OptionInstance$SliderableValueSet<T> {
    }
    export class $OptionInstance$ValueSet<T> {
    }
    export interface $OptionInstance$ValueSet<T> {
        validateValue(arg0: T): (T) | undefined;
        codec(): $Codec<T>;
        createButton(arg0: $OptionInstance$TooltipSupplier_<T>, arg1: $Options, arg2: number, arg3: number, arg4: number, arg5: $Consumer_<T>): $Function<$OptionInstance<T>, $AbstractWidget>;
    }
    export class $ComponentCollector {
        reset(): void;
        append(arg0: $FormattedText): void;
        getResult(): $FormattedText;
        getResultOrEmpty(): $FormattedText;
        constructor();
        get result(): $FormattedText;
        get resultOrEmpty(): $FormattedText;
    }
    export class $ClientBrandRetriever {
        static getClientModName(): string;
        static VANILLA_NAME: string;
        constructor();
        static get clientModName(): string;
    }
    export class $OptionInstance$AltEnum<T> extends $Record implements $OptionInstance$CycleableValueSet<T> {
        values(): $List<T>;
        validateValue(arg0: T): (T) | undefined;
        valueListSupplier(): $CycleButton$ValueListSupplier<T>;
        altCondition(): $BooleanSupplier;
        valueSetter(): $OptionInstance$CycleableValueSet$ValueSetter<T>;
        codec(): $Codec<T>;
        altValues(): $List<T>;
        constructor(arg0: $List_<T>, arg1: $List_<T>, arg2: $BooleanSupplier_, arg3: $OptionInstance$CycleableValueSet$ValueSetter_<T>, arg4: $Codec_<T>);
    }
    /**
     * Values that may be interpreted as {@link $OptionInstance$AltEnum}.
     */
    export type $OptionInstance$AltEnum_<T> = { valueSetter?: $OptionInstance$CycleableValueSet$ValueSetter_<any>, codec?: $Codec_<any>, altValues?: $List_<any>, values?: $List_<any>, altCondition?: $BooleanSupplier_,  } | [valueSetter?: $OptionInstance$CycleableValueSet$ValueSetter_<any>, codec?: $Codec_<any>, altValues?: $List_<any>, values?: $List_<any>, altCondition?: $BooleanSupplier_, ];
    export class $StringSplitter$FlatComponents {
    }
    export class $StringSplitter implements $StringSplitterAccessor {
        splitLines(arg0: $FormattedText, arg1: number, arg2: $Style): $List<$FormattedText>;
        splitLines(arg0: string, arg1: number, arg2: $Style): $List<$FormattedText>;
        splitLines(arg0: string, arg1: number, arg2: $Style, arg3: boolean, arg4: $StringSplitter$LinePosConsumer_): void;
        splitLines(arg0: $FormattedText, arg1: number, arg2: $Style, arg3: $FormattedText): $List<$FormattedText>;
        splitLines(arg0: $FormattedText, arg1: number, arg2: $Style, arg3: $BiConsumer_<$FormattedText, boolean>): void;
        static getWordPosition(arg0: string, arg1: number, arg2: number, arg3: boolean): number;
        plainTailByWidth(arg0: string, arg1: number, arg2: $Style): string;
        plainHeadByWidth(arg0: string, arg1: number, arg2: $Style): string;
        headByWidth(arg0: $FormattedText, arg1: number, arg2: $Style): $FormattedText;
        stringWidth(arg0: $FormattedCharSequence_): number;
        stringWidth(arg0: $FormattedText): number;
        stringWidth(arg0: string): number;
        formattedIndexByWidth(arg0: string, arg1: number, arg2: $Style): number;
        formattedHeadByWidth(arg0: string, arg1: number, arg2: $Style): string;
        componentStyleAtWidth(arg0: $FormattedText, arg1: number): $Style;
        componentStyleAtWidth(arg0: $FormattedCharSequence_, arg1: number): $Style;
        findLineBreak(arg0: string, arg1: number, arg2: $Style): number;
        plainIndexAtWidth(arg0: string, arg1: number, arg2: $Style): number;
        getWidthProvider(): $StringSplitter$WidthProvider;
        widthProvider: $StringSplitter$WidthProvider;
        constructor(arg0: $StringSplitter$WidthProvider_);
    }
    export class $PeriodicNotificationManager$NotificationTask extends $TimerTask {
    }
    export class $KeyMapping implements $Comparable<$KeyMapping>, $IKeyMappingExtension, $AccessKeyMapping, $KeyMappingsAccessor, $KeyMappingAccessor, $AccessorKeyMapping, $KeyBindingInvoker, $KeyBindingAccessor, $KeyBindingAccessor$1 {
        isDefault(): boolean;
        getName(): string;
        compareTo(arg0: $KeyMapping): number;
        matches(arg0: number, arg1: number): boolean;
        static set(arg0: $InputConstants$Key, arg1: boolean): void;
        static setAll(): void;
        getCategory(): string;
        saveString(): string;
        setDown(arg0: boolean): void;
        static fabric_getCategoryMap$fabric_key_binding_api_v1_$md$7c0e7e$0(): $Map<any, any>;
        handler$kef000$axiom$isDown(cir: $CallbackInfoReturnable<any>): void;
        handler$kef000$axiom$isPressed(cir: $CallbackInfoReturnable<any>): void;
        setKey(arg0: $InputConstants$Key): void;
        same(arg0: $KeyMapping): boolean;
        getDefaultKeyModifier(): $KeyModifier;
        getTranslatedKeyMessage(): $Component;
        getKeyConflictContext(): $IKeyConflictContext;
        setKeyConflictContext(arg0: $IKeyConflictContext): void;
        setKeyModifierAndCode(arg0: $KeyModifier_, arg1: $InputConstants$Key): void;
        matchesMouse(arg0: number): boolean;
        static resetToggleKeys(): void;
        static createNameSupplier(arg0: string): $Supplier<$Component>;
        consumeClick(): boolean;
        static releaseAll(): void;
        isDown(): boolean;
        isUnbound(): boolean;
        getDefaultKey(): $InputConstants$Key;
        getKeyModifier(): $KeyModifier;
        static resetMapping(): void;
        static click(arg0: $InputConstants$Key): void;
        getDisplayName(): $Component;
        setToDefault(): void;
        hasKeyModifierConflict(arg0: $KeyMapping): boolean;
        isActiveAndMatches(arg0: $InputConstants$Key): boolean;
        isConflictContextAndModifierActive(): boolean;
        getKey(): $InputConstants$Key;
        fabric_getTimesPressed(): number;
        invokeReset(): void;
        controlling$getKey(): $InputConstants$Key;
        fabric_getBoundKey(): $InputConstants$Key;
        static ALL: $Map<string, $KeyMapping>;
        static CATEGORY_INTERFACE: string;
        static CATEGORY_MULTIPLAYER: string;
        static CATEGORY_CREATIVE: string;
        static CATEGORY_MOVEMENT: string;
        static CATEGORY_GAMEPLAY: string;
        static CATEGORY_MISC: string;
        key: $InputConstants$Key;
        static CATEGORY_INVENTORY: string;
        constructor(arg0: string, arg1: number, arg2: string);
        constructor(arg0: string, arg1: $InputConstants$Type_, arg2: number, arg3: string);
        constructor(arg0: string, arg1: $IKeyConflictContext, arg2: $KeyModifier_, arg3: $InputConstants$Type_, arg4: number, arg5: string);
        constructor(arg0: string, arg1: $IKeyConflictContext, arg2: $InputConstants$Type_, arg3: number, arg4: string);
        constructor(arg0: string, arg1: $IKeyConflictContext, arg2: $InputConstants$Key, arg3: string);
        constructor(arg0: string, arg1: $IKeyConflictContext, arg2: $KeyModifier_, arg3: $InputConstants$Key, arg4: string);
        get default(): boolean;
        get name(): string;
        get category(): string;
        get defaultKeyModifier(): $KeyModifier;
        get translatedKeyMessage(): $Component;
        get unbound(): boolean;
        get defaultKey(): $InputConstants$Key;
        get keyModifier(): $KeyModifier;
        get displayName(): $Component;
        get conflictContextAndModifierActive(): boolean;
    }
    export class $DeltaTracker$DefaultValue implements $DeltaTracker {
        getGameTimeDeltaPartialTick(arg0: boolean): number;
        getRealtimeDeltaTicks(): number;
        getGameTimeDeltaTicks(): number;
        constructor(arg0: number);
        get realtimeDeltaTicks(): number;
        get gameTimeDeltaTicks(): number;
    }
    export class $Options$FieldAccess {
    }
    export interface $Options$FieldAccess extends $Options$OptionAccess {
        process<T>(arg0: string, arg1: T, arg2: $Function_<string, T>, arg3: $Function_<T, string>): T;
        process(arg0: string, arg1: number): number;
        process(arg0: string, arg1: string): string;
        process(arg0: string, arg1: boolean): boolean;
        process(arg0: string, arg1: number): number;
    }
    export class $DebugQueryHandler {
        queryBlockEntityTag(arg0: $BlockPos_, arg1: $Consumer_<$CompoundTag>): void;
        queryEntityTag(arg0: number, arg1: $Consumer_<$CompoundTag>): void;
        handleResponse(arg0: number, arg1: $CompoundTag_): boolean;
        constructor(arg0: $ClientPacketListener);
    }
    export class $NarratorStatus extends $Enum<$NarratorStatus> {
        getName(): $Component;
        static values(): $NarratorStatus[];
        static valueOf(arg0: string): $NarratorStatus;
        getId(): number;
        shouldNarrateChat(): boolean;
        shouldNarrateSystem(): boolean;
        static byId(arg0: number): $NarratorStatus;
        static SYSTEM: $NarratorStatus;
        static ALL: $NarratorStatus;
        static CHAT: $NarratorStatus;
        static OFF: $NarratorStatus;
        get id(): number;
    }
    /**
     * Values that may be interpreted as {@link $NarratorStatus}.
     */
    export type $NarratorStatus_ = "off" | "all" | "chat" | "system";
    export class $ResourceLoadStateTracker$RecoveryInfo {
    }
    export class $Minecraft$ChatStatus extends $Enum<$Minecraft$ChatStatus> {
        static values(): $Minecraft$ChatStatus[];
        static valueOf(arg0: string): $Minecraft$ChatStatus;
        getMessage(): $Component;
        isChatAllowed(arg0: boolean): boolean;
        static DISABLED_BY_OPTIONS: $Minecraft$ChatStatus;
        static INFO_DISABLED_BY_PROFILE: $Component;
        static DISABLED_BY_PROFILE: $Minecraft$ChatStatus;
        static ENABLED: $Minecraft$ChatStatus;
        static DISABLED_BY_LAUNCHER: $Minecraft$ChatStatus;
        get message(): $Component;
    }
    /**
     * Values that may be interpreted as {@link $Minecraft$ChatStatus}.
     */
    export type $Minecraft$ChatStatus_ = "enabled" | "disabled_by_options" | "disabled_by_launcher" | "disabled_by_profile";
    export class $OptionInstance$CaptionBasedToString<T> {
    }
    export interface $OptionInstance$CaptionBasedToString<T> {
        toString(arg0: $Component_, arg1: T): $Component;
    }
    /**
     * Values that may be interpreted as {@link $OptionInstance$CaptionBasedToString}.
     */
    export type $OptionInstance$CaptionBasedToString_<T> = ((arg0: $Component, arg1: T) => $Component_);
    export class $ParticleStatus extends $Enum<$ParticleStatus> implements $OptionEnum {
        static values(): $ParticleStatus[];
        static valueOf(arg0: string): $ParticleStatus;
        getKey(): string;
        getId(): number;
        static byId(arg0: number): $ParticleStatus;
        getCaption(): $Component;
        static ALL: $ParticleStatus;
        static DECREASED: $ParticleStatus;
        static MINIMAL: $ParticleStatus;
        get key(): string;
        get id(): number;
        get caption(): $Component;
    }
    /**
     * Values that may be interpreted as {@link $ParticleStatus}.
     */
    export type $ParticleStatus_ = "all" | "decreased" | "minimal";
    export class $OptionInstance$CycleableValueSet$ValueSetter<T> {
    }
    export interface $OptionInstance$CycleableValueSet$ValueSetter<T> {
        set(arg0: $OptionInstance<T>, arg1: T): void;
    }
    /**
     * Values that may be interpreted as {@link $OptionInstance$CycleableValueSet$ValueSetter}.
     */
    export type $OptionInstance$CycleableValueSet$ValueSetter_<T> = ((arg0: $OptionInstance<T>, arg1: T) => void);
    export class $OptionInstance$CycleableValueSet<T> {
    }
    export interface $OptionInstance$CycleableValueSet<T> extends $OptionInstance$ValueSet<T> {
    }
}

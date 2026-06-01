import { $NameMap } from "@package/dev/ftb/mods/ftblibrary/config";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $CompoundTag } from "@package/net/minecraft/nbt";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $Color4I, $Icon } from "@package/dev/ftb/mods/ftblibrary/icon";
import { $TeamPropertyCollection, $TeamProperty } from "@package/dev/ftb/mods/ftbteams/api/property";
import { $Enum } from "@package/java/lang";
import { $UUID_, $UUID, $List, $Map, $Collection, $Set } from "@package/java/util";
import { $StringRepresentable } from "@package/net/minecraft/util";
export * as property from "@package/dev/ftb/mods/ftbteams/api/property";

declare module "@package/dev/ftb/mods/ftbteams/api" {
    export class $TeamRank extends $Enum<$TeamRank> implements $StringRepresentable {
        static values(): $TeamRank[];
        static valueOf(name: string): $TeamRank;
        getDisplayName(): $Component;
        getIcon(): ($Icon) | undefined;
        isOwner(): boolean;
        isAtLeast(rank: $TeamRank_): boolean;
        getPower(): number;
        getSerializedName(): string;
        isAllyOrBetter(): boolean;
        isOfficerOrBetter(): boolean;
        isInvitedOrBetter(): boolean;
        isMemberOrBetter(): boolean;
        isEnemyOrWorse(): boolean;
        isNoneOrBetter(): boolean;
        getRemappedEnumConstantName(): string;
        static OWNER: $TeamRank;
        static INVITED: $TeamRank;
        static ALLY: $TeamRank;
        static NAME_MAP: $NameMap<$TeamRank>;
        static ENEMY: $TeamRank;
        static OFFICER: $TeamRank;
        static NONE: $TeamRank;
        static MEMBER: $TeamRank;
        get displayName(): $Component;
        get icon(): ($Icon) | undefined;
        get owner(): boolean;
        get power(): number;
        get serializedName(): string;
        get allyOrBetter(): boolean;
        get officerOrBetter(): boolean;
        get invitedOrBetter(): boolean;
        get memberOrBetter(): boolean;
        get enemyOrWorse(): boolean;
        get noneOrBetter(): boolean;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $TeamRank}.
     */
    export type $TeamRank_ = "enemy" | "none" | "ally" | "invited" | "member" | "officer" | "owner";
    export class $Team {
    }
    export interface $Team {
        getName(): $Component;
        getProperty<T>(arg0: $TeamProperty<T>): T;
        setProperty<T>(arg0: $TeamProperty<T>, arg1: T): void;
        getProperties(): $TeamPropertyCollection;
        getId(): $UUID;
        getOwner(): $UUID;
        isValid(): boolean;
        getShortName(): string;
        sendMessage(arg0: $UUID_, arg1: string): void;
        sendMessage(arg0: $UUID_, arg1: $Component_): void;
        getMembers(): $Set<$UUID>;
        markDirty(): void;
        getExtraData(): $CompoundTag;
        getOnlineMembers(): $Collection<$ServerPlayer>;
        syncOnePropertyToTeam<T>(arg0: $TeamProperty<T>, arg1: T): void;
        getTypeTranslationKey(): string;
        syncOnePropertyToAll<T>(arg0: $MinecraftServer, arg1: $TeamProperty<T>, arg2: T): void;
        isPartyTeam(): boolean;
        isServerTeam(): boolean;
        getMessageHistory(): $List<$TeamMessage>;
        getTeamInfo(): $List<$Component>;
        getColoredName(): $Component;
        isClientTeam(): boolean;
        createParty(arg0: string, arg1: $Color4I): $Team;
        isPlayerTeam(): boolean;
        getRankForPlayer(arg0: $UUID_): $TeamRank;
        getPlayersByRank(arg0: $TeamRank_): $Map<$UUID, $TeamRank>;
        getTeamId(): $UUID;
        get name(): $Component;
        get properties(): $TeamPropertyCollection;
        get id(): $UUID;
        get owner(): $UUID;
        get valid(): boolean;
        get shortName(): string;
        get members(): $Set<$UUID>;
        get extraData(): $CompoundTag;
        get onlineMembers(): $Collection<$ServerPlayer>;
        get typeTranslationKey(): string;
        get partyTeam(): boolean;
        get serverTeam(): boolean;
        get messageHistory(): $List<$TeamMessage>;
        get teamInfo(): $List<$Component>;
        get coloredName(): $Component;
        get clientTeam(): boolean;
        get playerTeam(): boolean;
        get teamId(): $UUID;
    }
    export class $TeamMessage {
    }
    export interface $TeamMessage {
        text(): $Component;
        date(): number;
        sender(): $UUID;
    }
}

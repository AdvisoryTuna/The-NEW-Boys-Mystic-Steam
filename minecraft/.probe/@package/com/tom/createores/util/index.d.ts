import { $SizedFluidIngredient } from "@package/net/neoforged/neoforge/fluids/crafting";
import { $TagKey_ } from "@package/net/minecraft/tags";
import { $Codec } from "@package/com/mojang/serialization";
import { $FlowingFluid, $Fluid } from "@package/net/minecraft/world/level/material";
import { $RegistryFriendlyByteBuf } from "@package/net/minecraft/network";
import { $FluidStack_, $FluidStack } from "@package/net/neoforged/neoforge/fluids";
import { $Enum, $Record } from "@package/java/lang";
import { $List } from "@package/java/util";
import { $StringRepresentable } from "@package/net/minecraft/util";

declare module "@package/com/tom/createores/util" {
    export class $FluidIngredient extends $Record {
        test(arg0: $FluidStack_): boolean;
        static write(arg0: $RegistryFriendlyByteBuf, arg1: ($FluidIngredient_) | undefined): void;
        static read(arg0: $RegistryFriendlyByteBuf): ($FluidIngredient) | undefined;
        delegate(): $SizedFluidIngredient;
        static fromFluid(arg0: $FlowingFluid, arg1: number): $FluidIngredient;
        static fromFluidStack(arg0: $FluidStack_): $FluidIngredient;
        getMatchingFluidStacks(): $List<$FluidStack>;
        static fromTag(arg0: $TagKey_<$Fluid>, arg1: number): $FluidIngredient;
        getRequiredAmount(): number;
        static CODEC: $Codec<$FluidIngredient>;
        constructor(delegate: $SizedFluidIngredient);
        get matchingFluidStacks(): $List<$FluidStack>;
        get requiredAmount(): number;
    }
    /**
     * Values that may be interpreted as {@link $FluidIngredient}.
     */
    export type $FluidIngredient_ = { delegate?: $SizedFluidIngredient,  } | [delegate?: $SizedFluidIngredient, ];
    export class $ThreeState extends $Enum<$ThreeState> implements $StringRepresentable {
        static values(): $ThreeState[];
        static valueOf(arg0: string): $ThreeState;
        getSerializedName(): string;
        getRemappedEnumConstantName(): string;
        static CODEC: $Codec<$ThreeState>;
        static NEVER: $ThreeState;
        static ALWAYS: $ThreeState;
        static DEFAULT: $ThreeState;
        get serializedName(): string;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $ThreeState}.
     */
    export type $ThreeState_ = "default" | "always" | "never";
}

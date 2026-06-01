import { $SmartAnimalBase } from "@package/travelers/server/animal/entity";
import { $TravelersAnimalAttributes, $TravelersMoveAnalysis, $TravelersItemInterface } from "@package/travelers/server/animal/obj";
import { $EntityType, $Entity } from "@package/net/minecraft/world/entity";
import { $TravelersAnimalAnimationModule } from "@package/travelers/server/animal/entity/other";
import { $AttributeSupplier$Builder } from "@package/net/minecraft/world/entity/ai/attributes";
import { $Enum } from "@package/java/lang";
import { $Supplier, $Supplier_ } from "@package/com/google/common/base";
export * as entity from "@package/travelers/server/animal/entity";
export * as obj from "@package/travelers/server/animal/obj";

declare module "@package/travelers/server/animal" {
    export class $TravelersAnimal<T extends $SmartAnimalBase> {
        getItems(): $TravelersItemInterface<T>;
        getAnimalAttributes(): $TravelersAnimalAttributes<T>;
        getModelType(): $ModelType;
        setModelType(arg0: $ModelType_): void;
        getEntityType(): $Supplier<$EntityType<$Entity>>;
        animate(arg0: $SmartAnimalBase, arg1: $TravelersMoveAnalysis, arg2: $TravelersAnimalAnimationModule): void;
        createAnimalAttributes(): $AttributeSupplier$Builder;
        buildType(): $Supplier<$EntityType<never>>;
        setItemInterface(arg0: $TravelersItemInterface<T>): void;
        animateServer(arg0: $SmartAnimalBase, arg1: $TravelersMoveAnalysis, arg2: $TravelersAnimalAnimationModule): void;
        setEntityType(arg0: $Supplier_<$EntityType<$Entity>>): void;
        constructor(arg0: $TravelersAnimalAttributes<T>);
        get items(): $TravelersItemInterface<T>;
        get animalAttributes(): $TravelersAnimalAttributes<T>;
        set itemInterface(value: $TravelersItemInterface<T>);
    }
    export class $ModelType extends $Enum<$ModelType> {
        static values(): $ModelType[];
        static valueOf(arg0: string): $ModelType;
        static AZURE: $ModelType;
        static GECKO: $ModelType;
        static NONE: $ModelType;
        static TABULA: $ModelType;
    }
    /**
     * Values that may be interpreted as {@link $ModelType}.
     */
    export type $ModelType_ = "tabula" | "azure" | "gecko" | "none";
}

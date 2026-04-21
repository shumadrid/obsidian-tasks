import { CustomPropertyConfiguration } from './CustomPropertyConfiguration';

/**
 * Class to manage custom property configurations in the settings
 */
export class CustomPropertySettings {
    readonly customProperties: CustomPropertyConfiguration[];

    constructor(customProperties: CustomPropertyConfiguration[] = []) {
        this.customProperties = customProperties;
    }

    /**
     * Replace a custom property configuration with a new one
     * @param properties The collection of properties
     * @param oldProperty The property to replace
     * @param newProperty The new property configuration
     * @returns boolean indicating if the replacement was successful
     */
    public static replaceProperty(
        properties: CustomPropertyConfiguration[],
        oldProperty: CustomPropertyConfiguration,
        newProperty: CustomPropertyConfiguration,
    ): boolean {
        const index = properties.findIndex((p) => p.id === oldProperty.id);
        if (index !== -1) {
            properties[index] = newProperty;
            return true;
        }
        return false;
    }

    /**
     * Add a property to the collection
     * @param properties The collection of properties
     * @param property The property to add
     * @returns boolean indicating if the addition was successful
     */
    public static addProperty(
        properties: CustomPropertyConfiguration[],
        property: CustomPropertyConfiguration,
    ): boolean {
        if (properties.find((p) => p.id === property.id)) {
            return false;
        }
        properties.push(property);
        return true;
    }

    /**
     * Delete a property from the collection
     * @param properties The collection of properties
     * @param property The property to delete
     * @returns boolean indicating if the deletion was successful
     */
    public static deleteProperty(
        properties: CustomPropertyConfiguration[],
        property: CustomPropertyConfiguration,
    ): boolean {
        const index = properties.findIndex((p) => p.id === property.id);
        if (index === -1) {
            return false;
        }
        properties.splice(index, 1);
        return true;
    }

    /**
     * Reset custom properties to defaults (empty list)
     * @param settings The settings object to reset
     */
    public static resetAllCustomProperties(settings: CustomPropertySettings): void {
        settings.customProperties.length = 0;
    }
}

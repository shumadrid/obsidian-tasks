/**
 * Option for select-type custom properties
 */
export interface CustomPropertyOption {
    value: string;
    label: string;
}

/**
 * Configuration for a custom property defined by the user
 */
export class CustomPropertyConfiguration {
    readonly id: string;
    readonly name: string;
    readonly emoji: string;
    readonly options: CustomPropertyOption[];
    description?: string;

    constructor(id: string, name: string, emoji: string, options: CustomPropertyOption[] = [], description?: string) {
        this.id = id;
        this.name = name;
        this.emoji = emoji;
        this.options = options;
        this.description = description;
    }

    public formatPropertyString(value: string): string {
        return `[${this.name}:: ${value}]`;
    }

    /**
     * Get the regex pattern to match this custom property in a task description
     */
    public getRegexPattern(): RegExp {
        return new RegExp(`\\[${this.name}:: ([^\\]]*)\\]`, 'g');
    }

    /**
     * Get the regex pattern to match and extract the value of this custom property
     */
    public getExtractRegexPattern(): RegExp {
        return new RegExp(`\\[${this.name}:: ([^\\]]*)\\]`);
    }
}

/**
 * Class to manage custom property configurations
 */
export class CustomPropertySettings {
    readonly customProperties: CustomPropertyConfiguration[];

    constructor(customProperties: CustomPropertyConfiguration[] = []) {
        this.customProperties = customProperties;
    }

    /**
     * Replace a custom property configuration with a new one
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
}

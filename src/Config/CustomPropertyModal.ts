import type { Plugin } from 'obsidian';
import { ButtonComponent, Modal, Notice, Setting, TextComponent } from 'obsidian';
import { CustomPropertyConfiguration, CustomPropertyOption } from './CustomPropertyConfiguration';

/**
 * Validator for custom property configurations
 */
class CustomPropertyValidator {
    /**
     * Validates a custom property configuration
     * @param property The property configuration to validate
     * @returns Array of error messages, empty if valid
     */
    public validate(property: CustomPropertyConfiguration): string[] {
        const errors: string[] = [];

        // Check name
        const nameErrors = this.validateName(property);
        errors.push(...nameErrors);

        // Check emoji
        const emojiErrors = this.validateEmoji(property);
        errors.push(...emojiErrors);

        return errors;
    }

    /**
     * Validates the property name
     */
    public validateName(property: CustomPropertyConfiguration): string[] {
        const errors: string[] = [];

        if (!property.name || property.name.trim() === '') {
            errors.push('Name cannot be empty');
        }

        if (property.name.includes(':')) {
            errors.push('Name cannot contain a colon (:)');
        }

        if (property.name.includes(']') || property.name.includes('[')) {
            errors.push('Name cannot contain square brackets');
        }

        return errors;
    }

    /**
     * Validates the property emoji
     */
    public validateEmoji(property: CustomPropertyConfiguration): string[] {
        const errors: string[] = [];

        if (!property.emoji || property.emoji.trim() === '') {
            errors.push('Emoji cannot be empty');
        }

        return errors;
    }
}

const validator = new CustomPropertyValidator();

/**
 * Modal for creating and editing custom properties
 */
export class CustomPropertyModal extends Modal {
    id: string;
    name: string;
    emoji: string;
    options: CustomPropertyOption[];
    saved: boolean = false;

    /**
     * Constructor
     * @param plugin The plugin instance
     * @param property Optional existing property to edit
     */
    constructor(public plugin: Plugin, property?: CustomPropertyConfiguration) {
        super(plugin.app);

        if (property) {
            this.id = property.id;
            this.name = property.name;
            this.emoji = property.emoji;
            this.options = [...property.options];
        } else {
            this.id = this.generateId();
            this.name = '';
            this.emoji = '📝';
            this.options = [];
        }
    }

    /**
     * Generate a random ID for the property
     */
    private generateId(): string {
        return 'prop_' + Math.random().toString(36).substring(2, 10);
    }

    /**
     * Get the property configuration from the modal's current state
     */
    public propertyConfiguration(): CustomPropertyConfiguration {
        return new CustomPropertyConfiguration(this.id, this.name, this.emoji, this.options);
    }

    async display() {
        const { contentEl } = this;
        contentEl.empty();

        const settingDiv = contentEl.createDiv();

        // Property name
        let nameText: TextComponent;
        new Setting(settingDiv)
            .setName('Property Name')
            .setDesc('The name of the custom property (e.g. "Customer", "Project", "Language")')
            .addText((text) => {
                nameText = text;
                text.setValue(this.name).onChange((v) => {
                    this.name = v;
                    CustomPropertyModal.setValid(text, validator.validateName(this.propertyConfiguration()));
                });
            })
            .then((_setting) => {
                CustomPropertyModal.setValid(nameText, validator.validateName(this.propertyConfiguration()));
            });

        // Property emoji
        let emojiText: TextComponent;
        new Setting(settingDiv)
            .setName('Property Emoji')
            .setDesc('An emoji to represent this property')
            .addText((text) => {
                emojiText = text;
                text.setValue(this.emoji).onChange((v) => {
                    this.emoji = v;
                    CustomPropertyModal.setValid(emojiText, validator.validateEmoji(this.propertyConfiguration()));
                });
            })
            .then((_setting) => {
                CustomPropertyModal.setValid(emojiText, validator.validateEmoji(this.propertyConfiguration()));
            });

        // Options section (always displayed)
        const optionsSection = settingDiv.createDiv();
        const optionsHeader = optionsSection.createEl('h3', { text: 'Options' });
        optionsHeader.style.marginBottom = '10px';

        // Show existing options
        if (this.options.length > 0) {
            const optionsList = optionsSection.createDiv();

            this.options.forEach((option, index) => {
                new Setting(optionsList)
                    .setName(`Option ${index + 1}`)
                    .addText((text) => {
                        text.setValue(option.label)
                            .setPlaceholder('Label')
                            .onChange((value) => {
                                this.options[index].label = value;
                                this.options[index].value = value.toLowerCase().replace(/\s+/g, '-');
                            });
                    })
                    .addExtraButton((button) => {
                        button
                            .setIcon('trash')
                            .setTooltip('Delete')
                            .onClick(() => {
                                this.options.splice(index, 1);
                                this.display();
                            });
                    });
            });
        }

        // Add option button
        new Setting(optionsSection)
            .setName('Add Option')
            .setDesc('Add a new option for this property')
            .addButton((button: ButtonComponent) => {
                button
                    .setButtonText('Add Option')
                    .setCta()
                    .onClick(() => {
                        const newOption: CustomPropertyOption = {
                            value: `option-${this.options.length + 1}`,
                            label: `Option ${this.options.length + 1}`,
                        };
                        this.options.push(newOption);
                        this.display();
                    });
            });

        // Footer with Save/Cancel buttons
        const footerEl = contentEl.createDiv();
        const footerButtons = new Setting(footerEl);

        footerButtons.addButton((b) => {
            b.setTooltip('Save')
                .setIcon('checkmark')
                .onClick(async () => {
                    const errors = validator.validate(this.propertyConfiguration());
                    if (errors.length > 0) {
                        const message = errors.join('\n') + '\n\nPlease fix the errors before saving.';
                        new Notice(message);
                        return;
                    }
                    this.saved = true;
                    this.close();
                });
            return b;
        });

        footerButtons.addExtraButton((b) => {
            b.setIcon('cross')
                .setTooltip('Cancel')
                .onClick(() => {
                    this.saved = false;
                    this.close();
                });
            return b;
        });
    }

    onOpen() {
        this.display();
    }

    static setValidationError(textInput: TextComponent) {
        textInput.inputEl.addClass('tasks-settings-is-invalid');
    }

    static removeValidationError(textInput: TextComponent) {
        textInput.inputEl.removeClass('tasks-settings-is-invalid');
    }

    private static setValid(text: TextComponent, messages: string[]) {
        const valid = messages.length === 0;
        if (valid) {
            CustomPropertyModal.removeValidationError(text);
        } else {
            CustomPropertyModal.setValidationError(text);
        }
    }
}

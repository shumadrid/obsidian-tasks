import { AbstractInputSuggest, App } from 'obsidian';

export class PropertyOptionSuggest extends AbstractInputSuggest<string> {
    private inputEl: HTMLInputElement;
    private allOptions: string[];

    public constructor(app: App, inputElement: HTMLInputElement, allOptions: string[]) {
        super(app, inputElement);
        this.inputEl = inputElement;
        this.allOptions = allOptions;
    }

    public getSuggestions(inputString: string): string[] {
        const lowerCaseInputString = inputString.toLowerCase();
        const options: string[] = [];

        for (const option of this.allOptions) {
            if (option.toLowerCase().includes(lowerCaseInputString)) {
                options.push(option);
            }
        }

        return options;
    }

    public renderSuggestion(option: string, element: HTMLElement): void {
        element.setText(option);
    }

    public override selectSuggestion(option: string): void {
        this.inputEl.value = option;
        this.inputEl.trigger('input');
        this.close();
    }
}

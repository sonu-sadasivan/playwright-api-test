
import { Locator, Page } from '@playwright/test';

export async function getTextFromCss(
    page: Page,
    locator: Locator,
    pseudo?: string,
): Promise<string> {
    const content = await locator.evaluate((el, { pseudo }) => {
        const value = window.getComputedStyle(el, pseudo).getPropertyValue('content');
        return value.replace(/^"(.+(?="$))"$/, '$1');
    },
        { pseudo }
    );
    return content;

    // const str = await page.$eval(
    //     selector,
    //     (el: Element, { property, pseudoElement }: { property: string; pseudoElement: PseudoElement }) =>
    //         window.getComputedStyle(el, pseudoElement).getPropertyValue(property),
    //     { property, psuedoElement }
    // );

    //  return str;
}

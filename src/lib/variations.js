/**
 * Helpers for matching WooCommerce variations to selected attribute options.
 * A variation attribute with an empty option means "Any" in WooCommerce.
 */

function sameOption(a, b) {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

function variationAllows(variation, attributeName, option) {
  const attribute = variation.attributes.find((item) => sameOption(item.name, attributeName));
  return !attribute || attribute.option === "" || sameOption(attribute.option, option);
}

/**
 * Returns the variation matching every selected option, or null.
 */
export function findMatchingVariation(variations, variationAttributes, selected) {
  const isComplete = variationAttributes.every((attribute) => Boolean(selected[attribute.name]));
  if (!isComplete) return null;

  return (
    variations.find((variation) =>
      variationAttributes.every((attribute) =>
        variationAllows(variation, attribute.name, selected[attribute.name])
      )
    ) || null
  );
}

/**
 * Returns true when choosing `option` for `attributeName` still leads to at
 * least one existing variation, given the other current selections.
 */
export function isOptionAvailable(variations, variationAttributes, selected, attributeName, option) {
  return variations.some((variation) =>
    variationAttributes.every((attribute) => {
      const value = attribute.name === attributeName ? option : selected[attribute.name];
      return !value || variationAllows(variation, attribute.name, value);
    })
  );
}

/**
 * Builds the initial selection from the product's default attributes.
 */
export function getDefaultSelection(product, variationAttributes) {
  return variationAttributes.reduce((selection, attribute) => {
    const defaultValue = product.defaultAttributes.find((item) =>
      sameOption(item.name, attribute.name)
    );
    const option = defaultValue
      ? attribute.options.find((item) => sameOption(item, defaultValue.option))
      : null;

    if (option) selection[attribute.name] = option;
    return selection;
  }, {});
}

/**
 * Returns the lowest and highest variation prices.
 */
export function getVariationPriceRange(variations, fallbackRange) {
  const prices = variations.map((variation) => variation.price).filter((price) => price !== null);
  if (prices.length === 0) return fallbackRange || null;
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

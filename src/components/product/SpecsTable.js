import Link from "next/link";
import { catalogConfig } from "@/config/catalog";
import Formula from "./Formula";
import styles from "./SpecsTable.module.css";

function getAttributeOptions(product, names) {
  const attribute = product.attributes.find((item) => names.includes(item.name.toLowerCase()));
  return attribute ? attribute.options : [];
}

/**
 * Specification table shown in the product description section.
 * Rows without a value are skipped.
 */
export default function SpecsTable({ product }) {
  const { chemical } = product;
  const grades = getAttributeOptions(product, catalogConfig.gradeAttributeNames);
  const packSizes = getAttributeOptions(product, catalogConfig.packSizeAttributeNames);
  const brand = product.brands[0];

  const shownAttributeNames = [
    ...catalogConfig.gradeAttributeNames,
    ...catalogConfig.packSizeAttributeNames,
  ];
  const otherAttributes = product.attributes.filter(
    (attribute) =>
      attribute.isVisible &&
      attribute.options.length > 0 &&
      !shownAttributeNames.includes(attribute.name.toLowerCase())
  );

  const rows = [
    { label: "Product Name", value: product.name },
    { label: "CAS Number", value: chemical.casNumber, mono: true },
    {
      label: "Molecular Formula",
      value: chemical.formula ? <Formula value={chemical.formula} /> : null,
      mono: true,
    },
    {
      label: "Molecular Weight",
      value: chemical.molecularWeight ? `${chemical.molecularWeight} g/mol` : null,
      mono: true,
    },
    { label: "Purity / Assay", value: chemical.purity },
    { label: "Available Grades", value: grades.length > 0 ? grades.join(", ") : null },
    { label: "Pack Sizes", value: packSizes.length > 0 ? packSizes.join(", ") : null },
    ...otherAttributes.map((attribute) => ({
      label: attribute.name,
      value: attribute.options.join(", "),
    })),
    {
      label: "Brand",
      value: brand ? <Link href={`/brands/${brand.slug}`}>{brand.name}</Link> : null,
    },
    { label: "Product No.", value: product.sku, mono: true },
    { label: "HSN Code", value: chemical.hsnCode, mono: true },
    {
      label: "Synonyms",
      value: chemical.synonyms.length > 0 ? chemical.synonyms.join(", ") : null,
    },
    { label: "Storage", value: chemical.storage },
  ].filter((row) => Boolean(row.value));

  if (rows.length === 0) return null;

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <caption className="visually-hidden">Specifications of {product.name}</caption>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td className={row.mono ? styles.mono : undefined}>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

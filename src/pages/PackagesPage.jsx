// src/pages/PackagesPage.jsx
import { useSelector } from 'react-redux';
import { Check, Minus } from 'lucide-react';
import { GARAGE_CONFIG } from '@/utils/constants';
import { PackagesSection } from '@/components/home/HomeSections';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';

export default function PackagesPage() {
  const comparisonRows = useSelector((s) => s.packages.comparisonRows);

  const renderCell = (val) => {
    if (val === true) return <Check className="mx-auto h-5 w-5 text-success" />;
    if (val === false) return <Minus className="mx-auto h-4 w-4 text-[var(--text-muted)] opacity-50" />;
    return <span className="font-mono text-xs font-bold">{val}</span>;
  };

  return (
    <div>
      <title>{`Service Packages & Compare | ${GARAGE_CONFIG.name}`}</title>
      <meta
        name="description"
        content="Compare Basic, Standard, Premium, and Comprehensive car service packages across Hatchback, Sedan, and SUV categories."
      />

      <PackagesSection />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <SectionHeader
            eyebrow="SIDE-BY-SIDE"
            title="Compare Service Packages"
            description="Every checklist item included across our 4 periodic maintenance tiers."
          />

          <Card className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-line)] bg-[var(--surface-subtle)]/60">
                  <th className="p-4 font-display font-bold">Checklist Item</th>
                  <th className="p-4 text-center font-display font-bold">Basic</th>
                  <th className="p-4 text-center font-display font-bold text-amber-dark dark:text-amber">
                    Standard
                  </th>
                  <th className="p-4 text-center font-display font-bold">Premium</th>
                  <th className="p-4 text-center font-display font-bold">Comprehensive</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="border-b border-[var(--border-line)] last:border-0">
                    <td className="p-4 font-medium">{row.feature}</td>
                    <td className="p-4 text-center">{renderCell(row.basic)}</td>
                    <td className="p-4 text-center bg-amber-tint/25 dark:bg-amber/5">
                      {renderCell(row.standard)}
                    </td>
                    <td className="p-4 text-center">{renderCell(row.premium)}</td>
                    <td className="p-4 text-center">{renderCell(row.comprehensive)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </section>
    </div>
  );
}

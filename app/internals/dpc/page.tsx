"use client";

import { Layout } from "@/components/layouts/layout";
import { DpcTable } from "@/features/dpc/components/dpc-table";

export default function Page() {
  return (
    <Layout breadcrumbs={[{ name: "Manajemen DPC", target: "/internal/dpc" }]}>
      <section className="flex flex-1 flex-col gap-4 space-y-8 overflow-hidden p-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Manajemen DPC</h2>
            <p className="text-muted-foreground text-sm">Dewan Pimpinan Cabang — data kepengurusan tingkat Kabupaten/Kota</p>
          </div>
        </div>
        <DpcTable />
      </section>
    </Layout>
  );
}
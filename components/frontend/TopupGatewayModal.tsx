"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BSI_PAYMENT_INFO,
  buildBsiWhatsappUrl,
  COIN_PACKAGES,
  formatIdr,
} from "@/lib/progress-utils";
import { getSupabaseClient } from "@/lib/supabase/client";
import { getErrorMessage, isMissingSchemaError } from "@/lib/supabase/errors";
import type {
  CoinPackageOption,
  CoinTopupOrder,
} from "@/lib/supabase/types";
import { useNassy } from "@/components/frontend/NassyProvider";

interface GatewaySimulationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialOrder?: CoinTopupOrder | null;
  initialPackageId?: CoinPackageOption["id"];
}

export function TopupGatewayModal({
  isOpen,
  onClose,
  initialOrder = null,
  initialPackageId,
}: GatewaySimulationModalProps) {
  const { currentUser, refreshWallet, showToast } = useNassy();

  const [selectedPackageId, setSelectedPackageId] = useState<
    CoinPackageOption["id"]
  >(initialPackageId ?? "pejuang");
  const [activeOrder, setActiveOrder] = useState<CoinTopupOrder | null>(
    initialOrder,
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedField, setCopiedField] = useState<"rekening" | "nominal" | null>(
    null,
  );

  if (!isOpen) return null;

  const currentOrder = activeOrder ?? initialOrder;
  const selectedPkg =
    COIN_PACKAGES.find((item) => item.id === selectedPackageId) ??
    COIN_PACKAGES[1];

  async function handleCopyText(
    value: string,
    field: "rekening" | "nominal",
    toastLabel: string,
  ) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      showToast(toastLabel);
      setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      showToast("Gagal menyalin otomatis, silakan salin secara manual.");
    }
  }

  async function handleCreateOrder() {
    if (!currentUser) {
      showToast("Silakan masuk terlebih dahulu.");
      return;
    }

    setIsProcessing(true);
    try {
      const supabase = getSupabaseClient();
      let { data, error } = await supabase.rpc("create_dummy_topup_order", {
        p_package_id: selectedPkg.id,
        p_payment_method: "TRANSFER_BSI",
      });

      // Fallback agar order tetap berjalan lancar apabila fungsi RPC di database
      // belum diperbarui dengan kode metode 'TRANSFER_BSI'.
      if (
        error &&
        getErrorMessage(error, "")
          .toLowerCase()
          .includes("metode pembayaran tidak valid")
      ) {
        const fallbackRes = await supabase.rpc("create_dummy_topup_order", {
          p_package_id: selectedPkg.id,
          p_payment_method: "QRIS",
        });
        data = fallbackRes.data
          ? {
              ...(fallbackRes.data as CoinTopupOrder),
              payment_method: "TRANSFER_BSI",
            }
          : null;
        error = fallbackRes.error;
      }

      if (error) throw error;
      setActiveOrder(data as CoinTopupOrder);
      await refreshWallet();
    } catch (error) {
      if (isMissingSchemaError(error)) {
        showToast(
          "Jalankan migrasi SQL Supabase terlebih dahulu untuk memakai Top-Up Coin.",
        );
      } else {
        showToast(getErrorMessage(error, "Gagal membuat tagihan top-up."));
      }
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleCancelOrder() {
    if (!currentOrder) {
      onClose();
      return;
    }
    setIsProcessing(true);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.rpc("cancel_dummy_topup_order", {
        p_order_id: currentOrder.id,
      });
      if (error) throw error;
      await refreshWallet();
      showToast("Tagihan dibatalkan.");
      setActiveOrder(null);
      onClose();
    } catch (error) {
      showToast(getErrorMessage(error, "Gagal membatalkan tagihan."));
    } finally {
      setIsProcessing(false);
    }
  }

  const whatsappConfirmUrl = currentOrder
    ? buildBsiWhatsappUrl({
        orderCode: currentOrder.order_code,
        packageName: currentOrder.package_name,
        coins: currentOrder.coins,
        priceIdr: currentOrder.price_idr,
        userName: currentUser?.name,
        userEmail: currentUser?.email,
      })
    : "";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="topup-modal-title"
      className="fixed inset-0 z-50 grid place-items-center bg-[rgba(10,20,30,0.55)] p-4 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget && !isProcessing) {
          setActiveOrder(null);
          onClose();
        }
      }}
    >
      <div className="max-h-[90dvh] w-full max-w-[540px] overflow-y-auto rounded-2xl border border-[#e5eaf1] bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="topup-modal-title"
              className="font-[family-name:var(--font-jakarta)] text-xl font-extrabold text-[var(--ink)]"
            >
              {currentOrder
                ? "Instruksi Pembayaran BSI"
                : "Isi Ulang Coin"}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              {currentOrder
                ? "Transfer ke rekening BSI di bawah lalu kirim bukti transfer via WhatsApp."
                : "Pilih paket Coin dan lanjutkan pembayaran via Transfer Bank BSI."}
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup dialog"
            disabled={isProcessing}
            onClick={() => {
              setActiveOrder(null);
              onClose();
            }}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#e5eaf1] bg-white text-xl font-bold text-[var(--muted)] transition hover:bg-[#f5f8fc] hover:text-[var(--navy)]"
          >
            ×
          </button>
        </div>

        {!currentOrder ? (
          <div className="mt-5 space-y-5">
            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
                1. Pilih Paket Coin
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {COIN_PACKAGES.map((pkg) => {
                  const isSelected = pkg.id === selectedPackageId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPackageId(pkg.id)}
                      className={`cursor-pointer rounded-xl border p-3.5 text-left transition ${
                        isSelected
                          ? "border-[var(--blue)] bg-[var(--blue-soft)]/60 ring-2 ring-[var(--blue)]/20"
                          : "border-[var(--border)] bg-white hover:border-[#cdd7e5]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-[var(--navy)]">
                          🪙 {pkg.coins} Coin
                        </span>
                        {pkg.badge ? (
                          <span className="rounded-full bg-[var(--navy)] px-2 py-0.5 text-[10px] font-bold text-white">
                            {pkg.badge}
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-1 text-base font-bold text-[var(--blue)]">
                        {formatIdr(pkg.priceIdr)}
                      </div>
                      <div className="mt-1 text-xs text-[var(--muted)]">
                        {pkg.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
                2. Metode Pembayaran
              </div>
              <div className="rounded-xl border border-[#9fdad7] bg-gradient-to-br from-[#f2fbfb] via-white to-[#fffcf5] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 items-center rounded-lg border border-[#d9efee] bg-white px-3 shadow-2xs">
                      <Image
                        src={BSI_PAYMENT_INFO.logoPath}
                        alt={BSI_PAYMENT_INFO.bankName}
                        width={96}
                        height={27}
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-[var(--navy)]">
                        Transfer Bank BSI
                      </div>
                      <div className="text-xs text-[var(--muted)]">
                        No. Rek{" "}
                        <span className="font-mono font-bold text-[var(--ink)]">
                          {BSI_PAYMENT_INFO.accountNumber}
                        </span>{" "}
                        · a.n. {BSI_PAYMENT_INFO.accountHolder}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#e0f5f4] px-2.5 py-1 text-[11px] font-extrabold text-[#007a75]">
                    ✓ Aktif
                  </span>
                </div>
                <p className="mt-2.5 border-t border-[#e3f1f0] pt-2 text-[11px] leading-relaxed text-[var(--muted)]">
                  Pembayaran otomatis (QRIS / Virtual Account) belum tersedia
                  sementara waktu. Setelah transfer ke rekening BSI, kirim bukti
                  transfer ke WhatsApp{" "}
                  <span className="font-semibold text-[var(--ink)]">
                    {BSI_PAYMENT_INFO.whatsappDisplay}
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-[#f8fafc] px-4 py-3 text-sm">
              <span className="text-[var(--muted)]">Total Tagihan</span>
              <span className="text-base font-extrabold text-[var(--navy)]">
                {formatIdr(selectedPkg.priceIdr)} ({selectedPkg.coins} Coin)
              </span>
            </div>

            <button
              type="button"
              disabled={isProcessing}
              onClick={() => void handleCreateOrder()}
              className="min-h-11 w-full cursor-pointer rounded-lg bg-[var(--navy)] px-4 py-3 text-sm font-bold text-white transition hover:bg-[var(--navy-deep)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isProcessing ? "Membuat Tagihan..." : "Buat Tagihan Pembayaran →"}
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {/* Ringkasan Order */}
            <div className="rounded-2xl border border-[var(--border)] bg-[#f8fafc] p-4">
              <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                <span>Kode Order</span>
                <span className="font-mono font-bold text-[var(--ink)]">
                  {currentOrder.order_code}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                <span>Paket</span>
                <span className="font-bold text-[var(--ink)]">
                  {currentOrder.package_name} (🪙 {currentOrder.coins} Coin)
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                <span>Status</span>
                <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400e]">
                  Menunggu Bukti Transfer
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                <span className="text-sm font-bold text-[var(--ink)]">
                  Nominal Transfer
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-extrabold text-[var(--blue)]">
                    {formatIdr(currentOrder.price_idr)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopyText(
                        String(currentOrder.price_idr),
                        "nominal",
                        "Nominal transfer berhasil disalin.",
                      )
                    }
                    className="cursor-pointer rounded-md border border-[#d6e0ee] bg-white px-2 py-1 text-[11px] font-bold text-[var(--navy)] transition hover:border-[var(--blue)] hover:text-[var(--blue)]"
                  >
                    {copiedField === "nominal" ? "✓ Tersalin" : "Salin"}
                  </button>
                </div>
              </div>
            </div>

            {/* Kartu Rekening BSI + Logo */}
            <div className="rounded-2xl border border-[#9fdad7] bg-gradient-to-br from-[#f1fbfa] via-white to-[#fffaf0] p-4 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center rounded-lg border border-[#d9efee] bg-white px-3 py-1.5">
                  <Image
                    src={BSI_PAYMENT_INFO.logoPath}
                    alt={BSI_PAYMENT_INFO.bankName}
                    width={108}
                    height={30}
                    className="h-7 w-auto object-contain"
                  />
                </div>
                <span className="text-[11px] font-bold tracking-wide text-[#007a75] uppercase">
                  Rekening Tujuan
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#dcefed] bg-white px-3.5 py-3">
                <div>
                  <div className="text-[11px] font-semibold text-[var(--muted)]">
                    Nomor Rekening BSI
                  </div>
                  <div className="mt-0.5 font-mono text-xl font-extrabold tracking-wider text-[var(--navy)] sm:text-2xl">
                    {BSI_PAYMENT_INFO.accountNumber}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-[#475569]">
                    a.n. {BSI_PAYMENT_INFO.accountHolder}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    void handleCopyText(
                      BSI_PAYMENT_INFO.accountNumber,
                      "rekening",
                      "Nomor rekening BSI berhasil disalin.",
                    )
                  }
                  className="cursor-pointer rounded-lg bg-[#00a39d] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#008984]"
                >
                  {copiedField === "rekening"
                    ? "✓ Tersalin"
                    : "Salin No. Rek"}
                </button>
              </div>

              <ol className="mt-3.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#475569]">
                <li>
                  Transfer sebesar{" "}
                  <strong className="text-[var(--ink)]">
                    {formatIdr(currentOrder.price_idr)}
                  </strong>{" "}
                  ke rekening{" "}
                  <strong className="text-[var(--ink)]">
                    BSI {BSI_PAYMENT_INFO.accountNumber}
                  </strong>{" "}
                  (a.n. {BSI_PAYMENT_INFO.accountHolder}).
                </li>
                <li>
                  Simpan tangkapan layar (<em>screenshot</em>) atau struk bukti
                  transfer Anda.
                </li>
                <li>
                  Kirim bukti transfer ke nomor WhatsApp{" "}
                  <strong className="text-[var(--ink)]">
                    {BSI_PAYMENT_INFO.whatsappDisplay}
                  </strong>{" "}
                  melalui tombol di bawah agar Coin segera ditambahkan oleh
                  Admin.
                </li>
              </ol>
            </div>

            {/* Tombol Kirim Bukti via WhatsApp */}
            <a
              href={whatsappConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                showToast(
                  "Silakan lampirkan foto bukti transfer di chat WhatsApp.",
                );
              }}
              className="flex min-h-11 w-full items-center justify-center gap-2.5 rounded-xl bg-[#147a4b] px-4 py-3 text-center text-sm font-bold text-white shadow-xs transition hover:bg-[#10663e]"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.97-.32-1.66-.62-2.92-1.26-4.82-4.21-4.97-4.4-.15-.2-1.19-1.58-1.19-3.01 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.71-.17 1.39Z" />
              </svg>
              <span>
                Kirim Bukti Transfer ke WhatsApp ({BSI_PAYMENT_INFO.whatsappDisplay})
              </span>
            </a>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => {
                  setActiveOrder(null);
                  onClose();
                }}
                className="flex-1 cursor-pointer rounded-lg border border-[#d6e0ee] bg-[#f8fafc] px-4 py-2.5 text-sm font-bold text-[var(--navy)] transition hover:bg-[#eef3f9] disabled:opacity-60"
              >
                Tutup & Cek Status Nanti
              </button>
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => void handleCancelOrder()}
                className="cursor-pointer rounded-lg border border-[#dce4ef] bg-white px-4 py-2.5 text-sm font-bold text-[var(--muted)] transition hover:border-[#f3c3c8] hover:text-[#a52b36] disabled:opacity-60"
              >
                Batalkan Tagihan
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getOrderById } from "@/lib/data/store-data";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(request: NextRequest) {
  try {
    const raw =
      request.nextUrl.searchParams.get("orderNumber") ||
      request.nextUrl.searchParams.get("id") ||
      "";
    const clean = decodeURIComponent(raw).replace(/^#/, "").trim();

    if (!clean) {
      return NextResponse.json(
        { error: "Please enter an Order Number (e.g. AK-2026-4542)." },
        { status: 400 }
      );
    }

    const adminClient = createAdminClient();
    if (adminClient) {
      const query = adminClient
        .from("orders")
        .select(`*, items:order_items(*)`);

      const { data, error } = UUID_REGEX.test(clean)
        ? await query.eq("id", clean).maybeSingle()
        : await query.ilike("order_number", clean).maybeSingle();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      if (!data) {
        return NextResponse.json(
          { error: `No order found with reference #${clean}.` },
          { status: 404 }
        );
      }

      return NextResponse.json({ order: data });
    }

    // Fallback when Supabase is not configured
    const fallback = await getOrderById(clean);
    if (!fallback) {
      return NextResponse.json(
        { error: `No order found with reference #${clean}.` },
        { status: 404 }
      );
    }

    return NextResponse.json({ order: fallback });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to look up order." },
      { status: 500 }
    );
  }
}

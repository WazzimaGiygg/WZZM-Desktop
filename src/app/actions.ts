"use server";

import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import type { MenuItem } from "@/types";

const KEY_ARRAY_FIELD = "itens_menu";
const SITE_ID = "wazzimagiygg";
const KEY_DOCUMENT_ID = `${SITE_ID}_menu_list`;

export async function getMenuItems(): Promise<MenuItem[]> {
  try {
    const docRef = doc(db, "keymenulista", KEY_DOCUMENT_ID);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      if (data && Array.isArray(data[KEY_ARRAY_FIELD])) {
        // Zod-like validation can be added here for type safety
        return data[KEY_ARRAY_FIELD].map((item: any) => ({
          name: item.titulo || "Untitled",
          url: item.link_url || "#",
          iconUrl: item.url_imagem || "/iconmagic.png",
          menu_target: item.menu_target || "menu_iniciar",
        }));
      }
    }
    return [];
  } catch (error) {
    console.error("Error fetching menu items from Firestore:", error);
    return [];
  }
}

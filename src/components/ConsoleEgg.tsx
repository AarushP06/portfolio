"use client";

import { useEffect } from "react";

// A tiny CTF for people who open DevTools.
// The base64 below decodes to:  FLAG{h3llo_fr0m_th3_c0ns0le}
// Visitors submit it in the on-page terminal with:  flag FLAG{...}
const ENCODED = "RkxBR3toM2xsb19mcjBtX3RoM19jMG5zMGxlfQ==";

export default function ConsoleEgg() {
  useEffect(() => {
    console.log(
      "%c> access granted",
      "color:#4ade80;font-family:monospace;font-size:14px;font-weight:bold",
    );
    console.log(
      "%cYou opened the console — you're my kind of person.\nDecode this and submit it in the terminal on the page with:  flag <answer>\n\n" +
        ENCODED,
      "color:#d7dee4;font-family:monospace",
    );
  }, []);
  return null;
}

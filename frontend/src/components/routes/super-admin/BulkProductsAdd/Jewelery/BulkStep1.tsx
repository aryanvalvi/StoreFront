import React, { useState } from "react";
import { MdUpload, MdDownload } from "react-icons/md";
import BulkStep2 from "./BulkStep2";
import BulkStep3 from "./BulkStep3";

const BulkStep1 = () => {
  const [csvData, setCsvData] = useState<{ [key: string]: any }[]>([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [productImages, setProductImages] = useState<{
    [key: string]: { [key: string]: any[] };
  }>({});

  const generateSampleCSV = () => {
    const headers = [
      "product_no",
      "sku_no", // ✅ NEW
      "name",
      "description",
      "category",
      "subcategory",
      "metal_type",
      "gold_Kt",
      "gold_weight",
      "height_mm",
      "width_mm",
      "length_mm",
      "chain_length_inch",
      "ring_size",

      // Ring sizing support (new)
      "enable_ring_sizing", // true/false
      "min_ring_size_us",
      "base_ring_size_us",
      "max_ring_size_us",
      "min_ring_size_mm",
      "base_ring_size_mm",
      "max_ring_size_mm",
      "price_per_mm_change", // numeric - price change per mm

      "diamond_ct",
      "diamond_count",
      "diamond_quality",
      "diamond_color",
      "stock_qty",
      "status",
      "price",
      "base_price",
      "show_price_cut",
    ];

    // const sampleData = [
    //   // ------------------ CLASSIC PENDANT ------------------
    //   [
    //     "PND001",
    //     "5638A-YG",
    //     "Classic Pendant",
    //     "22K gold pendant with diamond accents",
    //     "Pendants",
    //     "",
    //     "YG",
    //     "22K",
    //     "15.5",
    //     "15",
    //     "25",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "5",
    //     "active",
    //     "95000",
    //     "105000",
    //     "true",
    //   ],
    //   [
    //     "PND001",
    //     "5638A-WG",
    //     "Classic Pendant",
    //     "22K gold pendant with diamond accents",
    //     "Pendants",
    //     "",
    //     "WG",
    //     "22K",
    //     "15.5",
    //     "15",
    //     "25",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "5",
    //     "active",
    //     "95000",
    //     "105000",
    //     "true",
    //   ],
    //   [
    //     "PND001",
    //     "5638A-RG",
    //     "Classic Pendant",
    //     "22K gold pendant with diamond accents",
    //     "Pendants",
    //     "",
    //     "RG",
    //     "22K",
    //     "15.5",
    //     "15",
    //     "25",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "5",
    //     "active",
    //     "95000",
    //     "105000",
    //     "true",
    //   ],
    //   [
    //     "PND001",
    //     "5638A-TT",
    //     "Classic Pendant",
    //     "22K gold pendant with diamond accents",
    //     "Pendants",
    //     "",
    //     "TT",
    //     "22K",
    //     "15.5",
    //     "15",
    //     "25",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "5",
    //     "active",
    //     "95000",
    //     "105000",
    //     "true",
    //   ],

    //   // ------------------ OVAL GOLD BANGLE ------------------
    //   [
    //     "BRCL001",
    //     "576987-YG",
    //     "Oval Gold Bangle",
    //     "22K gold oval bangle with diamonds",
    //     "Bracelets",
    //     "Bangles",
    //     "YG",
    //     "22K",
    //     "18",
    //     "3",
    //     "12",
    //     "180",
    //     "",
    //     "0.5",
    //     "12",
    //     "VS1",
    //     "EF",
    //     "20",
    //     "active",
    //     "55000",
    //     "60000",
    //     "true",
    //   ],
    //   [
    //     "BRCL001",
    //     "576987-WG",
    //     "Oval Gold Bangle",
    //     "22K gold oval bangle with diamonds",
    //     "Bracelets",
    //     "Bangles",
    //     "WG",
    //     "22K",
    //     "18",
    //     "3",
    //     "12",
    //     "180",
    //     "",
    //     "0.5",
    //     "12",
    //     "VS1",
    //     "EF",
    //     "20",
    //     "active",
    //     "55000",
    //     "60000",
    //     "true",
    //   ],
    //   [
    //     "BRCL001",
    //     "576987-RG",
    //     "Oval Gold Bangle",
    //     "22K gold oval bangle with diamonds",
    //     "Bracelets",
    //     "Bangles",
    //     "RG",
    //     "22K",
    //     "18",
    //     "3",
    //     "12",
    //     "180",
    //     "",
    //     "0.5",
    //     "12",
    //     "VS1",
    //     "EF",
    //     "20",
    //     "active",
    //     "55000",
    //     "60000",
    //     "true",
    //   ],
    //   [
    //     "BRCL001",
    //     "576987-TT",
    //     "Oval Gold Bangle",
    //     "22K gold oval bangle with diamonds",
    //     "Bracelets",
    //     "Bangles",
    //     "TT",
    //     "22K",
    //     "18",
    //     "3",
    //     "12",
    //     "180",
    //     "",
    //     "0.5",
    //     "12",
    //     "VS1",
    //     "EF",
    //     "20",
    //     "active",
    //     "55000",
    //     "60000",
    //     "true",
    //   ],

    //   // ------------ CLASSIC GOLD TANMANIYA WITH DIAMONDS ------------
    //   [
    //     "TNB001",
    //     "5764000-YG",
    //     "Classic Gold Tanmaniya with Diamonds",
    //     "22K gold round bangle with embedded diamonds",
    //     "Necklaces",
    //     "Tanmaniya",
    //     "YG",
    //     "22K",
    //     "20",
    //     "3",
    //     "12",
    //     "",
    //     "",
    //     "0.5",
    //     "15",
    //     "VS1",
    //     "EF",
    //     "10",
    //     "active",
    //     "750000",
    //     "80000",
    //     "true",
    //   ],
    //   [
    //     "TNB001",
    //     "5764000-WG",
    //     "Classic Gold Tanmaniya with Diamonds",
    //     "22K gold round bangle with embedded diamonds",
    //     "Necklaces",
    //     "Tanmaniya",
    //     "WG",
    //     "22K",
    //     "20",
    //     "3",
    //     "12",
    //     "",
    //     "",
    //     "0.5",
    //     "15",
    //     "VS1",
    //     "EF",
    //     "10",
    //     "active",
    //     "750000",
    //     "80000",
    //     "true",
    //   ],
    //   [
    //     "TNB001",
    //     "5764000-RG",
    //     "Classic Gold Tanmaniya with Diamonds",
    //     "22K gold round bangle with embedded diamonds",
    //     "Necklaces",
    //     "Tanmaniya",
    //     "RG",
    //     "22K",
    //     "20",
    //     "3",
    //     "12",
    //     "",
    //     "",
    //     "0.5",
    //     "15",
    //     "VS1",
    //     "EF",
    //     "10",
    //     "active",
    //     "750000",
    //     "80000",
    //     "true",
    //   ],
    //   [
    //     "TNB001",
    //     "5764000-TT",
    //     "Classic Gold Tanmaniya with Diamonds",
    //     "22K gold round bangle with embedded diamonds",
    //     "Necklaces",
    //     "Tanmaniya",
    //     "TT",
    //     "22K",
    //     "20",
    //     "3",
    //     "12",
    //     "",
    //     "",
    //     "0.5",
    //     "15",
    //     "VS1",
    //     "EF",
    //     "10",
    //     "active",
    //     "750000",
    //     "80000",
    //     "true",
    //   ],

    //   // ------------------ BRIDAL GOLD RING ------------------
    //   [
    //     "BRG001",
    //     "8976754-YG",
    //     "Elegant Bridal Gold Ring with Diamonds",
    //     "22K gold bridal ring adorned with round diamonds",
    //     "Rings",
    //     "Bridal Rings",
    //     "YG",
    //     "22K",
    //     "8",
    //     "5",
    //     "2",
    //     "50",
    //     "",
    //     "0.75",
    //     "20",
    //     "VVS1",
    //     "GH",
    //     "9",
    //     "active",
    //     "950000",
    //     "100000",
    //     "true",
    //   ],
    //   [
    //     "BRG001",
    //     "8976754-WG",
    //     "Elegant Bridal Gold Ring with Diamonds",
    //     "22K gold bridal ring adorned with round diamonds",
    //     "Rings",
    //     "Bridal Rings",
    //     "WG",
    //     "22K",
    //     "8",
    //     "5",
    //     "2",
    //     "50",
    //     "",
    //     "0.75",
    //     "20",
    //     "VVS1",
    //     "GH",
    //     "9",
    //     "active",
    //     "950000",
    //     "100000",
    //     "true",
    //   ],
    //   [
    //     "BRG001",
    //     "8976754-RG",
    //     "Elegant Bridal Gold Ring with Diamonds",
    //     "22K gold bridal ring adorned with round diamonds",
    //     "Rings",
    //     "Bridal Rings",
    //     "RG",
    //     "22K",
    //     "8",
    //     "5",
    //     "2",
    //     "50",
    //     "",
    //     "0.75",
    //     "20",
    //     "VVS1",
    //     "GH",
    //     "9",
    //     "active",
    //     "950000",
    //     "100000",
    //     "true",
    //   ],
    //   [
    //     "BRG001",
    //     "8976754-TT",
    //     "Elegant Bridal Gold Ring with Diamonds",
    //     "22K gold bridal ring adorned with round diamonds",
    //     "Rings",
    //     "Bridal Rings",
    //     "TT",
    //     "22K",
    //     "8",
    //     "5",
    //     "2",
    //     "50",
    //     "",
    //     "0.75",
    //     "20",
    //     "VVS1",
    //     "GH",
    //     "9",
    //     "active",
    //     "950000",
    //     "100000",
    //     "true",
    //   ],
    // ];

    const sampleData = [
      // ---------------- RINGS (Bridal Ring) ----------------
      [
        "PRD001",
        "BRD001-YG",
        "Bridal Ring Model 01",
        "Elegant 22K bridal ring",
        "Rings",
        "Bridal Rings",
        "YG",
        "22K",
        "7.8",
        "6",
        "2.2",
        "",
        "18",
        "",
        "",
        "",
        "",
        "FG",
        "10",
        "active",
        "12500",
        "11000",
        "false",
      ],
      [
        "PRD001",
        "BRD001-WG",
        "Bridal Ring Model 01",
        "Elegant 22K bridal ring",
        "Rings",
        "Bridal Rings",
        "WG",
        "22K",
        "7.8",
        "6",
        "2.2",
        "",
        "18",
        "",
        "",
        "",
        "",
        "FG",
        "10",
        "active",
        "12500",
        "11000",
        "false",
      ],
      [
        "PRD001",
        "BRD001-RG",
        "Bridal Ring Model 01",
        "Elegant 22K bridal ring",
        "Rings",
        "Bridal Rings",
        "RG",
        "22K",
        "7.8",
        "6",
        "2.2",
        "",
        "18",
        "",
        "",
        "",
        "",
        "FG",
        "10",
        "active",
        "12500",
        "11000",
        "false",
      ],
      [
        "PRD001",
        "BRD001-TT",
        "Bridal Ring Model 01",
        "Elegant 22K bridal ring",
        "Rings",
        "Bridal Rings",
        "TT",
        "22K",
        "7.8",
        "6",
        "2.2",
        "",
        "18",
        "",
        "",
        "",
        "",
        "FG",
        "10",
        "active",
        "12500",
        "11000",
        "false",
      ],

      // ---------------- RINGS (Bridal Ring_02) ----------------
      [
        "PRD002",
        "BRD002-YG",
        "Bridal Ring Model 02",
        "Premium bridal ring",
        "Rings",
        "Bridal Rings",
        "YG",
        "22K",
        "7.6",
        "6",
        "2.2",
        "",
        "17.5",
        "",
        "",
        "",
        "",
        "GH",
        "8",
        "active",
        "12800",
        "11200",
        "false",
      ],
      [
        "PRD002",
        "BRD002-WG",
        "Bridal Ring Model 02",
        "Premium bridal ring",
        "Rings",
        "Bridal Rings",
        "WG",
        "22K",
        "7.6",
        "6",
        "2.2",
        "",
        "17.5",
        "",
        "",
        "",
        "",
        "GH",
        "8",
        "active",
        "12800",
        "11200",
        "false",
      ],
      [
        "PRD002",
        "BRD002-RG",
        "Bridal Ring Model 02",
        "Premium bridal ring",
        "Rings",
        "Bridal Rings",
        "RG",
        "22K",
        "7.6",
        "6",
        "2.2",
        "",
        "17.5",
        "",
        "",
        "",
        "",
        "GH",
        "8",
        "active",
        "12800",
        "11200",
        "false",
      ],
      [
        "PRD002",
        "BRD002-TT",
        "Bridal Ring Model 02",
        "Premium bridal ring",
        "Rings",
        "Bridal Rings",
        "TT",
        "22K",
        "7.6",
        "6",
        "2.2",
        "",
        "17.5",
        "",
        "",
        "",
        "",
        "GH",
        "8",
        "active",
        "12800",
        "11200",
        "false",
      ],

      // ---------------- RINGS (Cocktail Ring) ----------------
      [
        "PRD003",
        "CKT001-YG",
        "Cocktail Ring",
        "Designer cocktail ring",
        "Rings",
        "Cocktail Rings",
        "YG",
        "22K",
        "6.4",
        "7",
        "2.5",
        "",
        "18",
        "",
        "",
        "",
        "",
        "VS2",
        "6",
        "active",
        "14700",
        "13300",
        "false",
      ],
      [
        "PRD003",
        "CKT001-WG",
        "Cocktail Ring",
        "Designer cocktail ring",
        "Rings",
        "Cocktail Rings",
        "WG",
        "22K",
        "6.4",
        "7",
        "2.5",
        "",
        "18",
        "",
        "",
        "",
        "",
        "VS2",
        "6",
        "active",
        "14700",
        "13300",
        "false",
      ],
      [
        "PRD003",
        "CKT001-RG",
        "Cocktail Ring",
        "Designer cocktail ring",
        "Rings",
        "Cocktail Rings",
        "RG",
        "22K",
        "6.4",
        "7",
        "2.5",
        "",
        "18",
        "",
        "",
        "",
        "",
        "VS2",
        "6",
        "active",
        "14700",
        "13300",
        "false",
      ],
      [
        "PRD003",
        "CKT001-TT",
        "Cocktail Ring",
        "Designer cocktail ring",
        "Rings",
        "Cocktail Rings",
        "TT",
        "22K",
        "6.4",
        "7",
        "2.5",
        "",
        "18",
        "",
        "",
        "",
        "",
        "VS2",
        "6",
        "active",
        "14700",
        "13300",
        "false",
      ],

      // ---------------- PENDANTS (Heart Pendant) ----------------
      [
        "PRD004",
        "HPD001-YG",
        "Heart Pendant",
        "Heart-shaped pendant",
        "Pendants",
        "Heart Pendants",
        "YG",
        "22K",
        "6.7",
        "5",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "12",
        "active",
        "5600",
        "5000",
        "false",
      ],
      [
        "PRD004",
        "HPD001-WG",
        "Heart Pendant",
        "Heart-shaped pendant",
        "Pendants",
        "Heart Pendants",
        "WG",
        "22K",
        "6.7",
        "5",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "12",
        "active",
        "5600",
        "5000",
        "false",
      ],
      [
        "PRD004",
        "HPD001-RG",
        "Heart Pendant",
        "Heart-shaped pendant",
        "Pendants",
        "Heart Pendants",
        "RG",
        "22K",
        "6.7",
        "5",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "12",
        "active",
        "5600",
        "5000",
        "false",
      ],
      [
        "PRD004",
        "HPD001-TT",
        "Heart Pendant",
        "Heart-shaped pendant",
        "Pendants",
        "Heart Pendants",
        "TT",
        "22K",
        "6.7",
        "5",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "12",
        "active",
        "5600",
        "5000",
        "false",
      ],

      // ---------------- HALF NECKLACE ----------------
      [
        "PRD005",
        "HLF001-YG",
        "Half Necklace",
        "22K half necklace",
        "Necklaces",
        "Half Necklaces",
        "YG",
        "22K",
        "22.5",
        "50",
        "2.5",
        "45",
        "",
        "",
        "",
        "",
        "",
        "",
        "14",
        "active",
        "12500",
        "11500",
        "false",
      ],
      [
        "PRD005",
        "HLF001-WG",
        "Half Necklace",
        "22K half necklace",
        "Necklaces",
        "Half Necklaces",
        "WG",
        "22K",
        "22.5",
        "50",
        "2.5",
        "45",
        "",
        "",
        "",
        "",
        "",
        "",
        "14",
        "active",
        "12500",
        "11500",
        "false",
      ],
      [
        "PRD005",
        "HLF001-RG",
        "Half Necklace",
        "22K half necklace",
        "Necklaces",
        "Half Necklaces",
        "RG",
        "22K",
        "22.5",
        "50",
        "2.5",
        "45",
        "",
        "",
        "",
        "",
        "",
        "",
        "14",
        "active",
        "12500",
        "11500",
        "false",
      ],
      [
        "PRD005",
        "HLF001-TT",
        "Half Necklace",
        "22K half necklace",
        "Necklaces",
        "Half Necklaces",
        "TT",
        "22K",
        "22.5",
        "50",
        "2.5",
        "45",
        "",
        "",
        "",
        "",
        "",
        "",
        "14",
        "active",
        "12500",
        "11500",
        "false",
      ],

      // ---------------- BANGLES (Oval Bracelet) ----------------
      [
        "PRD006",
        "BRC001-YG",
        "Oval Bracelet",
        "Classic gold bracelet",
        "Bracelets",
        "Bangles",
        "YG",
        "22K",
        "12.5",
        "45",
        "3",
        "20",
        "",
        "",
        "",
        "",
        "",
        "",
        "15",
        "active",
        "2200",
        "1900",
        "false",
      ],
      [
        "PRD006",
        "BRC001-WG",
        "Oval Bracelet",
        "Classic gold bracelet",
        "Bracelets",
        "Bangles",
        "WG",
        "22K",
        "12.5",
        "45",
        "3",
        "20",
        "",
        "",
        "",
        "",
        "",
        "",
        "15",
        "active",
        "2200",
        "1900",
        "false",
      ],
      [
        "PRD006",
        "BRC001-RG",
        "Oval Bracelet",
        "Classic gold bracelet",
        "Bracelets",
        "Bangles",
        "RG",
        "22K",
        "12.5",
        "45",
        "3",
        "20",
        "",
        "",
        "",
        "",
        "",
        "",
        "15",
        "active",
        "2200",
        "1900",
        "false",
      ],
      [
        "PRD006",
        "BRC001-TT",
        "Oval Bracelet",
        "Classic gold bracelet",
        "Bracelets",
        "Bangles",
        "TT",
        "22K",
        "12.5",
        "45",
        "3",
        "20",
        "",
        "",
        "",
        "",
        "",
        "",
        "15",
        "active",
        "2200",
        "1900",
        "false",
      ],

      // ---------------- PENDANT WITH LOOP ----------------
      [
        "PRD007",
        "PWL001-YG",
        "Pendant With Loop",
        "22K pendant with loop",
        "Pendants",
        "With Loop",
        "YG",
        "22K",
        "3.1",
        "8",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "5",
        "active",
        "2300",
        "2000",
        "false",
      ],
      [
        "PRD007",
        "PWL001-WG",
        "Pendant With Loop",
        "22K pendant with loop",
        "Pendants",
        "With Loop",
        "WG",
        "22K",
        "3.1",
        "8",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "5",
        "active",
        "2300",
        "2000",
        "false",
      ],
      [
        "PRD007",
        "PWL001-RG",
        "Pendant With Loop",
        "22K pendant with loop",
        "Pendants",
        "With Loop",
        "RG",
        "22K",
        "3.1",
        "8",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "5",
        "active",
        "2300",
        "2000",
        "false",
      ],
      [
        "PRD007",
        "PWL001-TT",
        "Pendant With Loop",
        "22K pendant with loop",
        "Pendants",
        "With Loop",
        "TT",
        "22K",
        "3.1",
        "8",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "5",
        "active",
        "2300",
        "2000",
        "false",
      ],

      // ---------------- SOLITAIRE RING ----------------
      [
        "PRD008",
        "SLT001-YG",
        "Solitaire Ring",
        "Classic solitaire ring",
        "Rings",
        "Solitaire",
        "YG",
        "22K",
        "4.1",
        "20",
        "18",
        "",
        "17",
        "",
        "0.65",
        "1",
        "VS2",
        "GH",
        "10",
        "active",
        "6200",
        "7200",
        "false",
      ],
      [
        "PRD008",
        "SLT001-WG",
        "Solitaire Ring",
        "Classic solitaire ring",
        "Rings",
        "Solitaire",
        "WG",
        "22K",
        "4.1",
        "20",
        "18",
        "",
        "17",
        "",
        "0.65",
        "1",
        "VS2",
        "GH",
        "10",
        "active",
        "6200",
        "7200",
        "false",
      ],
      [
        "PRD008",
        "SLT001-RG",
        "Solitaire Ring",
        "Classic solitaire ring",
        "Rings",
        "Solitaire",
        "RG",
        "22K",
        "4.1",
        "20",
        "18",
        "",
        "17",
        "",
        "0.65",
        "1",
        "VS2",
        "GH",
        "10",
        "active",
        "6200",
        "7200",
        "false",
      ],
      [
        "PRD008",
        "SLT001-TT",
        "Solitaire Ring",
        "Classic solitaire ring",
        "Rings",
        "Solitaire",
        "TT",
        "22K",
        "4.1",
        "20",
        "18",
        "",
        "17",
        "",
        "0.65",
        "1",
        "VS2",
        "GH",
        "10",
        "active",
        "6200",
        "7200",
        "false",
      ],

      // ---------------- STUD EARRINGS ----------------
      [
        "PRD009",
        "STE001-YG",
        "Stud Earrings",
        "Simple 22K stud earrings",
        "Earrings",
        "Stud",
        "YG",
        "22K",
        "3.8",
        "19",
        "17",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "25",
        "active",
        "850",
        "720",
        "false",
      ],
      [
        "PRD009",
        "STE001-WG",
        "Stud Earrings",
        "Simple 22K stud earrings",
        "Earrings",
        "Stud",
        "WG",
        "22K",
        "3.8",
        "19",
        "17",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "25",
        "active",
        "850",
        "720",
        "false",
      ],
      [
        "PRD009",
        "STE001-RG",
        "Stud Earrings",
        "Simple 22K stud earrings",
        "Earrings",
        "Stud",
        "RG",
        "22K",
        "3.8",
        "19",
        "17",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "25",
        "active",
        "850",
        "720",
        "false",
      ],
      [
        "PRD009",
        "STE001-TT",
        "Stud Earrings",
        "Simple 22K stud earrings",
        "Earrings",
        "Stud",
        "TT",
        "22K",
        "3.8",
        "19",
        "17",
        "18",
        "",
        "",
        "",
        "",
        "",
        "",
        "25",
        "active",
        "850",
        "720",
        "false",
      ],

      // ---------------- VANI RING ----------------
      [
        "PRD010",
        "VNR001-YG",
        "Vani Ring",
        "Handcrafted designer ring",
        "Rings",
        "Designer Rings",
        "YG",
        "22K",
        "5.5",
        "22",
        "20",
        "",
        "18",
        "",
        "0.6",
        "1",
        "VS2",
        "EF",
        "12",
        "active",
        "12500",
        "11000",
        "false",
      ],
      [
        "PRD010",
        "VNR001-WG",
        "Vani Ring",
        "Handcrafted designer ring",
        "Rings",
        "Designer Rings",
        "WG",
        "22K",
        "5.5",
        "22",
        "20",
        "",
        "18",
        "",
        "0.6",
        "1",
        "VS2",
        "EF",
        "12",
        "active",
        "12500",
        "11000",
        "false",
      ],
      [
        "PRD010",
        "VNR001-RG",
        "Vani Ring",
        "Handcrafted designer ring",
        "Rings",
        "Designer Rings",
        "RG",
        "22K",
        "5.5",
        "22",
        "20",
        "",
        "18",
        "",
        "0.6",
        "1",
        "VS2",
        "EF",
        "12",
        "active",
        "12500",
        "11000",
        "false",
      ],
      [
        "PRD010",
        "VNR001-TT",
        "Vani Ring",
        "Handcrafted designer ring",
        "Rings",
        "Designer Rings",
        "TT",
        "22K",
        "5.5",
        "22",
        "20",
        "",
        "18",
        "",
        "0.6",
        "1",
        "VS2",
        "EF",
        "12",
        "active",
        "12500",
        "11000",
        "false",
      ],

      // ---------------- CONTEMPORARY RING ----------------
      [
        "PRD011",
        "CNT001-YG",
        "Contemporary Ring",
        "Modern lightweight ring",
        "Rings",
        "Contemporary Rings",
        "YG",
        "22K",
        "4.6",
        "21",
        "18",
        "",
        "17.5",
        "",
        "0.68",
        "1",
        "VS1",
        "EF",
        "10",
        "active",
        "1020",
        "900",
        "false",
      ],
      [
        "PRD011",
        "CNT001-WG",
        "Contemporary Ring",
        "Modern lightweight ring",
        "Rings",
        "Contemporary Rings",
        "WG",
        "22K",
        "4.6",
        "21",
        "18",
        "",
        "17.5",
        "",
        "0.68",
        "1",
        "VS1",
        "EF",
        "10",
        "active",
        "1020",
        "900",
        "false",
      ],
      [
        "PRD011",
        "CNT001-RG",
        "Contemporary Ring",
        "Modern lightweight ring",
        "Rings",
        "Contemporary Rings",
        "RG",
        "22K",
        "4.6",
        "21",
        "18",
        "",
        "17.5",
        "",
        "0.68",
        "1",
        "VS1",
        "EF",
        "10",
        "active",
        "1020",
        "900",
        "false",
      ],
      [
        "PRD011",
        "CNT001-TT",
        "Contemporary Ring",
        "Modern lightweight ring",
        "Rings",
        "Contemporary Rings",
        "TT",
        "22K",
        "4.6",
        "21",
        "18",
        "",
        "17.5",
        "",
        "0.68",
        "1",
        "VS1",
        "EF",
        "10",
        "active",
        "1020",
        "900",
        "false",
      ],
    ];

    const csvContent = [
      headers.join(","),
      ...sampleData.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jewellery_bulk_upload_template.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result !== "string") return;

      const text = result;
      const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
      if (lines.length === 0) return;

      const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
      const data = [];

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        const values = line.split(",").map((v) => v.trim());
        const product: { [key: string]: any } = {};

        headers.forEach((header, index) => {
          product[header] = values[index] || "";
        });

        // Parse available_colors into array
        if (product.available_colors) {
          product.available_colors = String(product.available_colors)
            .split(/[;,]/)
            .map((c) => c.trim())
            .filter((c) => c);
        } else {
          product.available_colors = [];
        }

        product.id = `product_${i}`;

        // Initialize SKU object for each color
        product.color_skus = {};
        product.available_colors.forEach((color: string) => {
          product.color_skus[color] = "";
        });

        data.push(product);
      }

      setCsvData(data);
      setCurrentStep(2);

      // Initialize image storage for each product
      const imageStorage: { [key: string]: { [key: string]: any[] } } = {};
      data.forEach((product) => {
        imageStorage[product.id] = {};
        product.available_colors.forEach((color: string) => {
          imageStorage[product.id][color] = [];
        });
      });
      setProductImages(imageStorage);
    };

    reader.readAsText(file);
  };

  return (
    <div className="ml-64 p-8 bg-gray-50 min-h-screen">
      <div className="mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Bulk Product Upload
          </h1>
          <p className="text-gray-600 mt-2">
            Upload multiple jewellery products using CSV file
          </p>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= 1
                    ? "bg-[#d4af37] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                1
              </div>
              <span className="font-medium">Upload CSV</span>
            </div>

            <div className="flex-1 h-1 bg-gray-200 mx-4">
              <div
                className={`h-full ${
                  currentStep >= 2 ? "bg-[#d4af37]" : "bg-gray-200"
                }`}
                style={{ width: currentStep >= 2 ? "100%" : "0%" }}
              />
            </div>

            <div className="flex items-center space-x-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= 2
                    ? "bg-[#d4af37] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                2
              </div>
              <span className="font-medium">Add SKUs & Images</span>
            </div>

            <div className="flex-1 h-1 bg-gray-200 mx-4">
              <div
                className={`h-full ${
                  currentStep >= 3 ? "bg-[#d4af37]" : "bg-gray-200"
                }`}
                style={{ width: currentStep >= 3 ? "100%" : "0%" }}
              />
            </div>

            <div className="flex items-center space-x-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= 3
                    ? "bg-[#d4af37] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                3
              </div>
              <span className="font-medium">Review & Submit</span>
            </div>
          </div>
        </div>

        {/* Step 1: CSV Upload */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Step 1: Download Template & Upload CSV
              </h2>

              <div className="mb-6">
                <button
                  onClick={generateSampleCSV}
                  className="flex items-center gap-2 px-6 py-3 bg-[#0E333D] text-white rounded-lg hover:bg-[#155162] transition-colors"
                >
                  <MdDownload size={20} />
                  Download CSV Template
                </button>

                <p className="text-sm text-gray-600 mt-2">
                  Download the template, fill in your product details, and
                  upload it back. Use semicolon (;) to separate multiple colors.
                </p>
              </div>

              <div className="border-t pt-6">
                <label className="flex flex-col items-center justify-center w-full px-4 py-12 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#d4af37] hover:bg-[#f4e5c3]/5 transition-all">
                  <MdUpload className="text-6xl text-gray-400 mb-4" />
                  <span className="text-lg font-medium text-gray-700 mb-2">
                    Upload Filled CSV File
                  </span>
                  <span className="text-sm text-gray-500">
                    Click to browse or drag and drop your CSV file
                  </span>
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleCSVUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* CSV Format Guide */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="font-bold text-blue-900 mb-2">
                CSV Format Guide:
              </h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Use commas (,) to separate columns</li>
                <li>
                  • Use semicolons (;) to separate multiple available colors
                </li>
                <li>• For show_price_cut: use "true" or "false"</li>
                <li>• Leave optional fields empty if not applicable</li>
                <li>
                  • Available colors example: Yellow Gold;Rose Gold;White Gold
                </li>
                <li>• SKUs will be assigned in the next step for each color</li>
                <li>
                  • Ring sizing fields (optional): set `enable_ring_sizing` to
                  "true" and provide either US sizes (`min_ring_size_us`,
                  `base_ring_size_us`, `max_ring_size_us`) or direct mm values
                  (`min_ring_size_mm`, `base_ring_size_mm`, `max_ring_size_mm`).
                  Use `price_per_mm_change` to specify price adjustment per mm
                  (numeric).
                </li>
              </ul>
            </div>

            {/* Example Table */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-bold text-gray-800 mb-3">
                Example CSV Structure:
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm border">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border px-3 py-2 text-left">product_no</th>
                      <th className="border px-3 py-2 text-left">name</th>
                      <th className="border px-3 py-2 text-left">category</th>
                      <th className="border px-3 py-2 text-left">
                        available_colors
                      </th>
                      <th className="border px-3 py-2 text-left">price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border px-3 py-2">123</td>
                      <td className="border px-3 py-2">Gold Chain</td>
                      <td className="border px-3 py-2">Necklaces</td>
                      <td className="border px-3 py-2">
                        Yellow Gold;Rose Gold;White Gold
                      </td>
                      <td className="border px-3 py-2">95000</td>
                    </tr>
                    <tr>
                      <td className="border px-3 py-2">456</td>
                      <td className="border px-3 py-2">Diamond Earrings</td>
                      <td className="border px-3 py-2">Earrings</td>
                      <td className="border px-3 py-2">White Gold;Rose Gold</td>
                      <td className="border px-3 py-2">45000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <BulkStep2
            csvData={csvData}
            setCsvData={setCsvData}
            setProductImages={setProductImages}
            productImages={productImages}
            setCurrentStep={setCurrentStep}
          />
        )}

        {currentStep === 3 && (
          <BulkStep3
            csvData={csvData}
            productImages={productImages}
            setCurrentStep={setCurrentStep}
          />
        )}
      </div>
    </div>
  );
};

export default BulkStep1;

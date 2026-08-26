import { Product } from "../types";

export const HERO_IMAGES = [
  {
    id: "hero-1",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvLIjvLm88fpP05ODQmEgNNNdlui3XpONiwvcDDDu_tJBnQpYnaF2jS1OA2qSCR-J5Ml0h-AE0yn3goN4wr2tLm6pp8sgZtw6Mb8rPvcDGz3xvEAmDPhRjI36b92tR0N07MkN8RJSXPFfbuhAkG04ESzCDuJG8ZF7ZDA6ObsXzvaF54toPbW_DHqHXhYfV0H_ywnWbs4xZdq8OO1h2yBCux2nA4UOBtlWY1Iwpb-OQEmG1T96_Zzs",
    caption: "CORE UNIFORMS // SYSTEM 01",
    season: "SPRING / SUMMER LOOKBOOK",
  },
  {
    id: "hero-2",
    src: "https://lh3.googleusercontent.com/aida/AEtjO1WH6OStyrK-ZC94MWU8GBIAZw_jCwmGzbP_GEQX9rVegIsuphplvSU5FNeK9Sona9EzzFDbjcgwIu2tM--U9ICJNyBRpUYxH9M2aki3IKEyXCeoF8uDZuQG7YdPL3gHiud6feh8dnUfX6HEaQOgcMiLAFnBJTpuyEvjWbrkY96w4O_XrSFBVceCYUd5aNTOj9bGgbSkSqdgd1TkG_t4N7TWX7sYbLCXqWtmUWGIT0OnnLcLoQo_T2Br",
    caption: "BRUTALIST WINTER SUITE",
    season: "AUTUMN / WINTER LOOKBOOK",
  },
  {
    id: "hero-3",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGFGZ7t3r-gQideSqwMqlvV3s_LrV9PB38KDHywCrKvvjThiWPXn8VJdCBujgX638nHYNWXtwR0z9g7mZAoO-CIbCdopyvkOGlsfbam-stR654WQTbcgSY3lzst1x7C3DKDAe77fr5J0XDAo5Ix7QW_wzwrTP_-pTOSqD-4dZAPwdvIjXdc5EBqunJZABa4VY0mxMpHvdy24EI5kGBxso2u83tKt0zs2Rz8PWX5uzG2cq08p47ueA",
    caption: "GRAPHIC OVERSIZE EDITORIAL",
    season: "STREET DIVISION 2026",
  },
];

export const EDITORIAL_CARDS = [
  {
    id: "feat-1",
    title: "MEN'S BLACK NUMB THE PAIN GRAPHIC PRINTED OVERSIZED HOODIES",
    category: "HOODIE",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBGFGZ7t3r-gQideSqwMqlvV3s_LrV9PB38KDHywCrKvvjThiWPXn8VJdCBujgX638nHYNWXtwR0z9g7mZAoO-CIbCdopyvkOGlsfbam-stR654WQTbcgSY3lzst1x7C3DKDAe77fr5J0XDAo5Ix7QW_wzwrTP_-pTOSqD-4dZAPwdvIjXdc5EBqunJZABa4VY0mxMpHvdy24EI5kGBxso2u83tKt0zs2Rz8PWX5uzG2cq08p47ueA",
    bgColor: "#E3DFD9",
    price: 34.99,
    description:
      "Heavyweight 480 GSM French terry hoodie with screenprinted brutalist typography and dropped shoulders.",
  },
  {
    id: "feat-2",
    title: "MINIMALIST ARCHIVAL BASEBALL CAPS (3-PACK TRIO)",
    category: "CAPS & BAGS",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWtXIyAHrOtcHdnzlBYqVxJZq2vI06b_JDmlTkeOqixoISbUX4PlJ9cFjJ_zYAl79KVWe1pbwApEouYOwaNDhyBsfqwqiRifvDeF1cy1iey66yrB1lF1N-Fn7nrahrrE4mi9f09W8Jac3fe_OmuRtJEw9FHYuymbVD6DZ6MWbn0KC18UvvzjQJkzO8_KbVndg9GKYutbXNRa15TnLTNMPDB7-L5hnKmKxWTmYDPQzcd7b6BKmBmTg",
    bgColor: "#D4CFC6",
    price: 24.99,
    description:
      "Unstructured 6-panel twill caps with antique brass buckle closures and tonal embroidery.",
  },
  {
    id: "feat-3",
    title: "HOODIE BRUTALIST SUPPLY CO. HEAVYWEIGHT UTILITY TOTE",
    category: "CAPS & BAGS",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAtoR9NITjOYr5ACY3wEEjiYkebd8R75lkp5mhxjFo-FNjfLbSPvOzM4ICqOHwPWlgEtOMXndFiOGthOTV2zkl9AdNqecYyX_uM1MqL2IfeUSxpkXTfSgD9fMmVVA6waFz1vFVkFkXav-S_KYO6WCyej4rJSzFZKBQa7W0ZEL2E3cPRSkVL8UhNQxYUjjNK5tO8wPYAPNCYqSA2jYZqhgtbqo6DaLIdixQucY3beSWDXBuGsAnFjOQ",
    bgColor: "#2B3530",
    price: 19.99,
    description:
      "16oz rugged organic canvas tote with reinforced box-stitch handles and industrial typography.",
  },
];

export const COLLECTION_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Urban Uniform Earth Hoodie",
    price: 14.99,
    category: "HOODIE",
    targetAudience: "UNISEX",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBRqjHJ9lMCcDG0IEhoeztZhcyV7OHjuewnnwHXCrIFxaJOTa6PE89Uela89MoKoFCJSlue0QKMpxz6PmHhiFipVrMPaWKEzcpyU91CLgGA1Le24g46wtOLwJ-bOmK2_SAveNMcjyDV3NoPEUXRLS_1R8ygUeCuhsnzXCXXsQ_MWZchAzNjnc9PTRLL2eZf75mxgzFYt1HIeoVy3RlUDTtS3eHU6o9BEdsLCPpKuuCOcGgwdqun_ss",
    bgColor: "#EBE5D9",
    description:
      "Minimalist tan earth tone pullover crafted from 420 GSM loopback cotton fleece with ribbed cuffs.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sand Khaki", hex: "#D2B48C" },
      { name: "Washed Black", hex: "#222222" },
      { name: "Oatmeal", hex: "#E6DFD5" },
    ],
    tag: "BESTSELLER",
    sku: "HD-2024-001",
  },
  {
    id: "prod-2",
    name: "Urban Renewal Teal Pink Graphic Hoodie",
    price: 14.99,
    category: "HOODIE",
    targetAudience: "UNISEX",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCsANYwfb43fl5yj2Xdf6jwGpiVDpDNPmqYuF6oMVWEjuJnc0YVnLt7qtpZ5QJL3B5Q_78-mwkYvTUDtPGg1ahWI7yCwaPxA0H56117xU0sVGLevzcDVMgQDaHOHuOCjnOrfnAm9nqRqOuFTitsQrftPjp2TJt45fHQryoIflMuavbbm7JJgizMl12ysLtgLoKeXB69kQnBbXDAcoqJ-LeXXI1BBue0MAiO1dHrMDGr2jYhKMpwK2U",
    bgColor: "#DCE4DE",
    description:
      "Teal green oversized silhouette featuring Japanese brutalist typography and acid wash accents.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Teal Green", hex: "#3B6E6A" },
      { name: "Charcoal", hex: "#333333" },
    ],
    tag: "NEW DROP",
    sku: "HD-2024-002",
  },
  {
    id: "prod-3",
    name: "Choose Your Own Happy Cobalt Hoodie",
    price: 18.99,
    category: "HOODIE",
    targetAudience: "UNISEX",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDKKBSnjGQQym4b1uXkJDTp9x5LBdrd2slkIrucKi9tRDRSC1VQHGv32G4p8BkPyrBRSykL-0hBe_H3MEYNqODt01jJnxxvcQLHWmBX9n9BYWpWauQDsJExw2MzBy9A8h4aivvJtk7_rld7DkjoM20rc6_Wd_PG6TnYhNj5z-2vbxrc96mPDTnqTTnLCq-Ho7aFQlhTtjIFUpnEaSsXmdVa6nHxTHWFlvHnciYxjyhGua9LQcO_iXM",
    bgColor: "#E2DCE4",
    description:
      "Deep cobalt blue fleece hoodie featuring stark white typographic statement backprint.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Cobalt Blue", hex: "#1E3F8A" },
      { name: "Pure Black", hex: "#111111" },
    ],
    tag: "POPULAR",
    sku: "HD-2024-003",
  },
  {
    id: "prod-4",
    name: "Clean Essential Cream Minimal Hoodie",
    price: 20.99,
    category: "HOODIE",
    targetAudience: "UNISEX",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDvPEGfQq-pV1lGZris4WInBCBxGQmj49Nssc_onmj_aqOg5no2u0H7AIPtonnoRjDTIz-61BIFBRS-yfH5QJZyw2tuDeOP4_dmq3Yzv6AAa3OTfCXSoiPdAvcTgUqqtnSMHIseb-UUFtuRdVzpVgV8J-j1SjUu_THS4Gvn_tjHBA9uDpQRXh7mQTqPj2FmQc9qCen5f7Hd6dPYVR635E-JUQIRYPBMpcC4_8g5HWIp9nP7JiMpT5E",
    bgColor: "#E9E4DF",
    description:
      "Understated off-white fleece crafted with double-layered hood without drawstrings for a pure architectural drape.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Raw Cream", hex: "#F0ECE1" },
      { name: "Stone Grey", hex: "#B8B3AB" },
    ],
    tag: "ARCHIVAL",
    sku: "HD-2024-004",
  },
  {
    id: "prod-5",
    name: "Brutalist Stacked 6-Panel Caps Trio",
    price: 24.99,
    category: "CAPS & BAGS",
    targetAudience: "UNISEX",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWtXIyAHrOtcHdnzlBYqVxJZq2vI06b_JDmlTkeOqixoISbUX4PlJ9cFjJ_zYAl79KVWe1pbwApEouYOwaNDhyBsfqwqiRifvDeF1cy1iey66yrB1lF1N-Fn7nrahrrE4mi9f09W8Jac3fe_OmuRtJEw9FHYuymbVD6DZ6MWbn0KC18UvvzjQJkzO8_KbVndg9GKYutbXNRa15TnLTNMPDB7-L5hnKmKxWTmYDPQzcd7b6BKmBmTg",
    bgColor: "#D4CFC6",
    description:
      "Premium heavyweight cotton twill strapback caps engineered with a low crown and curved brim.",
    sizes: ["ONE SIZE"],
    colors: [
      { name: "Khaki Tan", hex: "#C5A986" },
      { name: "Forest Green", hex: "#2A4736" },
      { name: "Pitch Black", hex: "#111111" },
    ],
    sku: "HD-CAP-005",
  },
  {
    id: "prod-6",
    name: "Industrial Canvas Utility Tote",
    price: 19.99,
    category: "CAPS & BAGS",
    targetAudience: "UNISEX",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAtoR9NITjOYr5ACY3wEEjiYkebd8R75lkp5mhxjFo-FNjfLbSPvOzM4ICqOHwPWlgEtOMXndFiOGthOTV2zkl9AdNqecYyX_uM1MqL2IfeUSxpkXTfSgD9fMmVVA6waFz1vFVkFkXav-S_KYO6WCyej4rJSzFZKBQa7W0ZEL2E3cPRSkVL8UhNQxYUjjNK5tO8wPYAPNCYqSA2jYZqhgtbqo6DaLIdixQucY3beSWDXBuGsAnFjOQ",
    bgColor: "#2B3530",
    description:
      "Heavy gauge organic cotton duck canvas tote with interior zipped key stash and reinforced base.",
    sizes: ["ONE SIZE"],
    colors: [
      { name: "Deep Forest", hex: "#23382F" },
      { name: "Jet Black", hex: "#111111" },
    ],
    sku: "HD-BAG-006",
  },
  {
    id: "prod-7",
    name: "Tokyo Underground Skull Graphic Oversize Hoodie",
    price: 29.99,
    category: "OUTWEARS",
    targetAudience: "MEN",
    image:
      "https://lh3.googleusercontent.com/aida/AEtjO1WH6OStyrK-ZC94MWU8GBIAZw_jCwmGzbP_GEQX9rVegIsuphplvSU5FNeK9Sona9EzzFDbjcgwIu2tM--U9ICJNyBRpUYxH9M2aki3IKEyXCeoF8uDZuQG7YdPL3gHiud6feh8dnUfX6HEaQOgcMiLAFnBJTpuyEvjWbrkY96w4O_XrSFBVceCYUd5aNTOj9bGgbSkSqdgd1TkG_t4N7TWX7sYbLCXqWtmUWGIT0OnnLcLoQo_T2Br",
    bgColor: "#1B1B1B",
    description:
      "Thermal-lined heavyweight hoodie with nocturnal graphic back tapestry and waterproof pocketing.",
    sizes: ["M", "L", "XL"],
    colors: [{ name: "Vortex Black", hex: "#111111" }],
    tag: "WINTER SPEC",
    sku: "HD-OUT-007",
  },
  {
    id: "prod-8",
    name: "Minimalist Monochrome Low-Top Court Sneakers",
    price: 49.99,
    category: "SHOES",
    targetAudience: "UNISEX",
    image:
      "https://lh3.googleusercontent.com/aida/AEtjO1X5Wul-RqXS8ssNZyGEqnCl24IjPMVX78cVg74zNM_FqkPX2wEXNctdI8L49i4yGZIkSaMbA5ZLeZ_aF6-xbcdnslnSYn8REIWA1q5jJC5bt5xiQ_xy5OMBJIStb_bigzM80db1O9hmyqhtgmCUREsNh6CNb8ZeYEonyQTZePAe_MJdCJHbHOjl1UthdPzFHMw-4l3X4LlEN4emrL2ec28E2HzKPjdvt6-7tKQ90uKLe-R3xVUSIDvt",
    bgColor: "#DBD9D5",
    description:
      "Full-grain Italian calf leather sneakers with vulcanized rubber sole and subtle blind embossed serial number.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    colors: [
      { name: "Bone White", hex: "#F5F5F0" },
      { name: "Onyx Black", hex: "#1A1A1A" },
    ],
    tag: "LIMITED",
    sku: "HD-SHOE-008",
  },
];

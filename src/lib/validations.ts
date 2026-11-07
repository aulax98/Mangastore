// ============================================================
// ZOD SCHEMAS — Validation des entrées API
// ============================================================
import { z } from "zod";

// ─── AUTH ────────────────────────────────────────────────────

export const RegisterSchema = z.object({
  name: z.string().min(2, "Le prénom doit contenir au moins 2 caractères").max(50),
  email: z.string().email("Adresse email invalide"),
  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .regex(/[A-Z]/, "Doit contenir au moins une majuscule")
    .regex(/[0-9]/, "Doit contenir au moins un chiffre"),
});

export const LoginSchema = z.object({
  email: z.string().email("Adresse email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email("Adresse email invalide"),
});

export const ResetPasswordSchema = z
  .object({
    token: z.string().min(1),
    password: z
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caractères")
      .regex(/[A-Z]/, "Doit contenir au moins une majuscule")
      .regex(/[0-9]/, "Doit contenir au moins un chiffre"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });

export const UpdateProfileSchema = z.object({
  name: z.string().min(2).max(50).optional(),
  email: z.string().email().optional(),
  currentPassword: z.string().optional(),
  newPassword: z
    .string()
    .min(8)
    .regex(/[A-Z]/)
    .regex(/[0-9]/)
    .optional(),
});

// ─── CATALOGUE ───────────────────────────────────────────────

export const CatalogueQuerySchema = z.object({
  genre: z.string().optional(),
  auteur: z.string().optional(),
  editeur: z.string().optional(),
  prixMin: z.coerce.number().min(0).optional(),
  prixMax: z.coerce.number().max(200).optional(),
  tri: z
    .enum(["nouveautes", "prix-asc", "prix-desc", "note", "popularite"])
    .optional()
    .default("popularite"),
  page: z.coerce.number().min(1).optional().default(1),
  limit: z.coerce.number().min(1).max(60).optional().default(15),
  q: z.string().max(100).optional(),
  promo: z.coerce.boolean().optional(),
  nouveau: z.coerce.boolean().optional(),
  statut: z.enum(["ongoing", "completed", "hiatus"]).optional(),
  demographic: z
    .enum(["shonen", "seinen", "shojo", "josei", "kodomomuke"])
    .optional(),
});

export const ReviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional(),
});

// ─── PANIER ──────────────────────────────────────────────────

export const AddToCartSchema = z.object({
  volumeId: z.string().cuid("ID volume invalide"),
  quantity: z.number().int().min(1).max(10).default(1),
});

export const UpdateCartItemSchema = z.object({
  quantity: z.number().int().min(0).max(10),
});

export const MergeCartSchema = z.object({
  items: z.array(
    z.object({
      volumeId: z.string().cuid(),
      quantity: z.number().int().min(1).max(10),
    })
  ),
});

// ─── ADRESSES ────────────────────────────────────────────────

export const AddressSchema = z.object({
  firstName: z.string().min(1, "Prénom requis").max(50),
  lastName: z.string().min(1, "Nom requis").max(50),
  street: z.string().min(5, "Adresse trop courte").max(200),
  complement: z.string().max(100).optional(),
  city: z.string().min(1, "Ville requise").max(100),
  postalCode: z
    .string()
    .regex(/^\d{4,5}$/, "Code postal invalide (4 chiffres CH, 5 chiffres UE)"),
  country: z.string().length(2).default("CH"),
  phone: z
    .string()
    .regex(/^(\+41|\+33|\+49|\+39|\+43|0)[0-9 ]{7,14}$/, "Numéro de téléphone invalide")
    .optional(),
  isDefault: z.boolean().default(false),
});

// ─── CHECKOUT ────────────────────────────────────────────────

export const CheckoutSchema = z.object({
  addressId: z.string().cuid("Adresse invalide"),
  shippingMethod: z.enum(["standard", "express", "relay"]),
});

// ─── AVIS ────────────────────────────────────────────────────

export const CreateReviewSchema = z.object({
  mangaId: z.string().cuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(10, "Avis trop court").max(1000).optional(),
});

// ─── NEWSLETTER ──────────────────────────────────────────────

export const NewsletterSchema = z.object({
  email: z.string().email("Adresse email invalide"),
});

// ─── HELPERS ─────────────────────────────────────────────────

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type AddressInput = z.infer<typeof AddressSchema>;
export type CatalogueQuery = z.infer<typeof CatalogueQuerySchema>;
export type AddToCartInput = z.infer<typeof AddToCartSchema>;
export type CreateReviewInput = z.infer<typeof CreateReviewSchema>;

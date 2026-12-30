import { PrismaClient } from "@prisma/client";

import {
  defaultCollections,
  defaultCreations,
  defaultUnivers,
} from "../lib/default-content";

const prisma = new PrismaClient();

async function main() {
  await prisma.userRole.upsert({
    where: {
      name: "SUPER_ADMIN",
    },

    update: {},

    create: {
      name: "SUPER_ADMIN",
      label: "Super Administrateur",
      description: "Accès complet aux permissions",
      priority: 0,
      permissions: {
        all: true,
      },
    },
  });

  await prisma.userRole.upsert({
    where: {
      name: "ADMIN",
    },

    update: {},

    create: {
      name: "ADMIN",
      label: "Administrateur",
      description: "Accès complet au panneau d'administration",
      priority: 1,
      permissions: {
        manageUsers: true,
        manageRoles: true,
        manageSettings: true,
        manageContent: true,
      },
    },
  });

  await prisma.userRole.upsert({
    where: {
      name: "MODERATOR",
    },

    update: {},

    create: {
      name: "MODERATOR",
      label: "Modérateur",
      description: "Accès à la gestion des utilisateurs de la palteforme",
      priority: 2,
      permissions: {
        moderateUsers: true,
      },
    },
  });

  await prisma.userRole.upsert({
    where: {
      name: "USER",
    },

    update: {},

    create: {
      name: "USER",
      label: "Utilisateur",
      description: "Utilisateur de la plateforme",
      priority: 99,
      permissions: {},
    },
  });
}

/** Contenu de départ, seulement si le catalogue est vide. */
async function seedContent() {
  // On ne touche à rien si du contenu existe déjà
  const existing =
    (await prisma.univers.count()) +
    (await prisma.collection.count()) +
    (await prisma.creation.count());

  if (existing > 0) {
    console.log("Catalogue déjà rempli : contenu de départ ignoré.");
    return;
  }

  // Univers
  for (const [position, item] of defaultUnivers.entries()) {
    await prisma.univers.create({ data: { ...item, position } });
  }

  // Collections, reliées aux univers de leurs créations
  for (const [position, item] of defaultCollections.entries()) {
    const slugs = new Set(
      defaultCreations
        .filter((creation) => creation.collection === item.slug)
        .map((creation) => creation.univers)
    );

    await prisma.collection.create({
      data: {
        ...item,
        position,
        univers: { connect: [...slugs].map((slug) => ({ slug })) },
      },
    });
  }

  // Créations, reliées à leur univers et à leur collection
  for (const { univers, collection, ...item } of defaultCreations) {
    await prisma.creation.create({
      data: {
        ...item,
        univers: { connect: { slug: univers } },
        collections: { connect: { slug: collection } },
      },
    });
  }
}

main()
  .then(seedContent)
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
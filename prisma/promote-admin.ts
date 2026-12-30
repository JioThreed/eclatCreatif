/** Donne le rôle Super Administrateur à un compte existant et vérifié. */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = process.argv[2]?.trim();
  if (!email) {
    throw new Error("Usage : npm run admin:promote -- adresse@exemple.fr");
  }

  const role = await prisma.userRole.findUnique({
    where: { name: "SUPER_ADMIN" },
  });
  if (!role) throw new Error("Rôles absents : lancer d'abord npm run db:seed");

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error(`Aucun compte avec l'adresse ${email}`);

  await prisma.user.update({
    where: { id: user.id },
    data: { roleId: role.id },
  });
  console.log(`${email} est maintenant Super Administrateur.`);
}

main()
  .catch((error: Error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());

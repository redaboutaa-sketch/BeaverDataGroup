/**
 * Gestion locale des comptes, sans messagerie ni accès HTTP. Appelé par scripts/admin.sh.
 * Le mot de passe est lu sur l'entrée standard : jamais en argument, jamais affiché.
 */
import { text } from "node:stream/consumers";
import { pool } from "@workspace/db";
import { MIN_PASSWORD_LENGTH } from "./lib/password";
import { audit } from "./lib/store";
import { createUser, disableTwoFactor, findUser, isRole, listUsers, resetPassword } from "./lib/users";

const [command, email = "", role = "editor"] = process.argv.slice(2);

async function readPassword() {
  const password = (await text(process.stdin)).trim();
  if (password.length < MIN_PASSWORD_LENGTH) throw new Error("mot de passe trop court");
  return password;
}
async function existing() {
  const user = await findUser(email);
  if (!user) throw new Error("compte introuvable");
  return user;
}

try {
  switch (command) {
    case "list":
      for (const u of await listUsers()) console.log(`${u.email}\t${u.role}\t2FA=${u.twoFactorEnabled ? "oui" : "non"}\tchangement_exigé=${u.mustChangePassword ? "oui" : "non"}`);
      break;
    case "create":
      if (!isRole(role) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new Error("adresse ou rôle invalide");
      if (await findUser(email)) throw new Error("ce compte existe déjà");
      await createUser(email, role, await readPassword());
      await audit("console", "creation_compte", `${email} (${role})`);
      console.log("compte créé");
      break;
    case "reset-password":
      await resetPassword((await existing()).id, await readPassword());
      await audit("console", "reinitialisation_mot_de_passe", email);
      console.log("mot de passe remplacé, sessions révoquées");
      break;
    case "disable-2fa":
      await disableTwoFactor((await existing()).id);
      await audit("console", "desactivation_2fa", email);
      console.log("double authentification désactivée, sessions révoquées");
      break;
    default:
      throw new Error("commandes : list | create <email> <role> | reset-password <email> | disable-2fa <email>");
  }
} catch (err) {
  console.error(`ERREUR : ${(err as Error).message}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}

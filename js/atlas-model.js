/** Offline teaching model, not telemetry; states deliberately preserve unrelated services. */
const scenarios={
 normal:{title:'Architecture nominale',phases:[['Flux autorisés','Le client traverse la gateway pour joindre DNS et HTTP. Ansible administre les trois VM par le réseau de gestion. Restic sauvegarde de manière chiffrée.']],focus:[]},
 http:{title:'INC-001 · Indisponibilité HTTP',phases:[['Alerte HTTP','La sonde HTTP échoue ; la résolution DNS répond.'],['Diagnostic','Le DNS et le routage répondent : isoler le service Nginx et contrôler son état.'],['Remédiation','Valider la configuration puis redémarrer Nginx. Nouvelle sonde HTTP en cours.'],['Validation','Le serveur retourne HTTP 200 et le contenu du site témoin correspond.']],focus:['web','server']},
 dns:{title:'INC-002 · Indisponibilité DNS',phases:[['Alerte DNS','Le nom ne répond plus. La sonde HTTP par adresse reste fonctionnelle.'],['Diagnostic','Distinguer perte de résolution et perte de connectivité ; examiner dnsmasq.'],['Remédiation','Valider la configuration DNS puis redémarrer dnsmasq. Vérification en cours.'],['Validation','Le nom résout la destination attendue ; le service HTTP reste disponible.']],focus:['dns','server']},
 restore:{title:'INC-003 · Perte du fichier témoin',phases:[['Alerte contenu','Le fichier témoin a disparu ; la sonde de contenu échoue. Le dépôt de sauvegarde reste distinct.'],['Diagnostic','Choisir le snapshot Restic correspondant et vérifier l’intégrité du dépôt.'],['Restauration isolée','Restaurer dans un répertoire temporaire, depuis la sauvegarde chiffrée hors site Azure après authentification.'],['Validation','Comparer SHA-256, remettre uniquement le fichier témoin et vérifier de nouveau son retour HTTP 200.']],focus:['server','backup','cloud']}
};
export function atlasState(key='normal',step=0){
 if(!Object.hasOwn(scenarios,key))key='normal';
 const entry=scenarios[key], index=Math.max(0,Math.min(entry.phases.length-1,Number.isInteger(step)?step:0));
 const health={http:'ok',dns:'ok',fixture:'ok',backup:'ok'};
 const resolved=key==='normal'||index===3;
 if(!resolved)health[{http:'http',dns:'dns',restore:'fixture'}[key]]=index===2?'recovering':'fault';
 return {key,step:index,title:entry.title,phase:entry.phases[index][0],description:entry.phases[index][1],health,focus:entry.focus,resolved,live:false,steps:entry.phases.map(p=>p[0])};
}

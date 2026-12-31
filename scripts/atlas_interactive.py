"""Public, offline interactive visualization; the real lab is never contacted."""
def atlas_interactive(prefix):
 return f'''<section class="wrap atlas-experience" data-atlas-root aria-labelledby="atlas-interactive-title">
 <div class="atlas-intro"><div><p class="eyebrow">TABLE TACTIQUE / 01</p><h2 id="atlas-interactive-title">Le réseau, sous tous ses angles.</h2><p>Explorez le réseau hybride et rejouez les trois incidents de recette. Les services, les flux et les étapes de diagnostic réagissent à votre sélection.</p></div><span class="atlas-badge">Simulation pédagogique · hors ligne</span></div>
 <div class="atlas-console">
  <div class="atlas-console-bar"><span><i></i> ATLAS / TOPOLOGIE HYBRIDE</span><span>LAB LOCAL + AZURE BLOB + MCP</span></div>
  <div class="atlas-workspace">
   <div class="atlas-visual" data-atlas-visual>
    <canvas data-atlas-canvas hidden aria-hidden="true"></canvas>
    <div data-atlas-fallback class="atlas-fallback"><img src="{prefix}assets/projects/atlas-it-lab.svg" alt="Carte du lab : réseau de gestion, gateway, LAN serveur et client, sauvegarde Azure et observateur MCP."></div>
    <div class="atlas-labels" data-atlas-labels aria-hidden="true"></div>
    <div class="atlas-camera" data-atlas-camera hidden><button type="button" data-atlas-turn="-1" aria-label="Pivoter à gauche">↶</button><button type="button" data-atlas-turn="1" aria-label="Pivoter à droite">↷</button><button type="button" data-atlas-turn="0">Vue initiale</button></div>
    <span class="atlas-diagram-label">REPRÉSENTATION SCHÉMATIQUE · SANS ADRESSES RÉELLES</span>
   </div>
   <aside class="atlas-control" aria-label="Simulateur d’incident"><p class="atlas-kicker">01 / CHOISIR UNE SITUATION</p><div class="atlas-scenarios" data-atlas-controls hidden>
    <button type="button" data-atlas-scenario="normal" aria-pressed="true"><span>00</span> Régime nominal</button><button type="button" data-atlas-scenario="http" aria-pressed="false"><span>01</span> Panne HTTP</button><button type="button" data-atlas-scenario="dns" aria-pressed="false"><span>02</span> Panne DNS</button><button type="button" data-atlas-scenario="restore" aria-pressed="false"><span>03</span> Restauration Restic</button>
   </div><div class="atlas-scenario-body" aria-live="polite" aria-atomic="true"><p class="atlas-kicker" data-atlas-count>RÉGIME NOMINAL</p><h3 data-atlas-phase>Flux autorisés</h3><p data-atlas-description>Le client traverse la gateway pour joindre DNS et HTTP. Ansible administre les trois VM par le réseau de gestion.</p><ol class="atlas-progress" data-atlas-progress aria-label="Étapes de résolution"></ol></div><div class="atlas-buttons" data-atlas-buttons hidden><button type="button" class="atlas-next" data-atlas-next>Étape suivante →</button><button type="button" data-atlas-reset>Réinitialiser</button></div></aside>
  </div>
  <div class="atlas-health" aria-label="État simulé des services"><div data-atlas-health="http"><span>HTTP / Nginx</span><strong>OK</strong></div><div data-atlas-health="dns"><span>DNS / dnsmasq</span><strong>OK</strong></div><div data-atlas-health="fixture"><span>Fichier témoin</span><strong>OK</strong></div><div data-atlas-health="backup"><span>Restic / sauvegarde</span><strong>OK</strong></div></div>
  <div class="atlas-legend"><span><i class="atlas-line-green"></i> Flux de données</span><span><i class="atlas-line-blue"></i> Gestion SSH</span><span><i class="atlas-line-gold"></i> Copie Restic</span><span><i class="atlas-line-violet"></i> Observateur MCP</span></div>
 </div>
 <details class="atlas-topology-details"><summary>Lire la topologie réseau et les frontières de sécurité</summary><dl><div><dt>Gestion / Ansible</dt><dd>Clés SSH dédiées ; réseau host-only ; trois cibles Debian. Pas d’accès root par SSH.</dd></div><div><dt>Gateway</dt><dd>Routage et filtrage nftables par défaut bloquant. NAT sortant unique.</dd></div><div><dt>LAN serveur / LAN client</dt><dd>DNS et HTTP autorisés du client vers le serveur. SSH inter-LAN refusé.</dd></div><div><dt>Restic / Azure Blob</dt><dd>Dépôts chiffrés local et hors site ; copie manuelle contrôlée. Pas de réplication permanente.</dd></div><div><dt>MCP / ChatGPT</dt><dd>Tunnel sortant privé de l’observateur Python sur l’hôte ; lecture seule, sans commande arbitraire.</dd></div></dl></details>
 <p class="atlas-disclaimer">Cette maquette interactive n’a aucun accès aux VM, à Azure ou à ChatGPT. Les états sont des exemples issus de recettes documentées, pas des mesures en temps réel.</p>
 </section>'''

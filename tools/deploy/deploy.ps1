param(
    [string]$Server = '168.107.21.43',
    [string]$KeyPath = 'C:\baggam-dev\docs\spirebound-docs\ssh-key-2026-09-20.key',
    [switch]$PackageOnly,
    [switch]$EnableHttps
)
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$release = 'release-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '-' + [guid]::NewGuid().ToString('N').Substring(0,6)
$stage = Join-Path ([IO.Path]::GetTempPath()) ('spirebound-' + $release)
function Invoke-Checked([string]$Program, [string[]]$Arguments) {
    & $Program @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Program failed (exit $LASTEXITCODE)." }
}
try {
    $versionSource = [IO.File]::ReadAllText((Join-Path $projectRoot 'src/game/version.js'))
    if ($versionSource -notmatch "export const RELEASE='([^']+)';") { throw 'Cannot read the client release version.' }
    $clientVersion = $Matches[1]
    $apiSettings = [IO.File]::ReadAllText((Join-Path $projectRoot 'api/config.json')) | ConvertFrom-Json
    if (!$apiSettings.versions -or $apiSettings.versions[-1] -cne $clientVersion) {
        throw "API latest version does not match client release $clientVersion. Update api/config.json before deploying."
    }
    if ($Server -notmatch '^\d{1,3}(\.\d{1,3}){3}$') { throw 'Server must be an IPv4 address.' }
    if (!(Test-Path -LiteralPath $KeyPath -PathType Leaf) -and !$PackageOnly) { throw "SSH key not found: $KeyPath" }
    New-Item -ItemType Directory -Path $stage | Out-Null
    $files = @('index.html','upgrade.html')
    foreach ($folder in @('src','styles','assets')) {
        $files += @(Get-ChildItem -LiteralPath (Join-Path $projectRoot $folder) -File -Recurse | ForEach-Object {
            if ($_.Attributes -band [IO.FileAttributes]::ReparsePoint) { throw "Linked runtime file is not allowed: $($_.Name)" }
            $_.FullName.Substring($projectRoot.Length + 1).Replace('\','/')
        })
    }
    foreach ($file in $files) {
        if ($file -notin @('index.html','upgrade.html','assets/images/title-night-background-v1.png','assets/images/title-night-tree-v1.png','assets/images/title-night-hero-0.png','assets/images/title-night-hero-1.png','assets/images/title-night-hero-2.png','assets/images/title-night-leaves-0.png','assets/images/title-night-leaves-1.png','assets/images/title-night-leaves-2.png','assets/images/title-night-fire-0.png','assets/images/title-night-fire-1.png','assets/images/title-night-fire-2.png','assets/images/title-night-fire-3.png','assets/images/iaido-hero-0.png','assets/images/iaido-hero-1.png','assets/images/iaido-hero-2.png','assets/images/iaido-hero-3.png','assets/images/iaido-hero-4.png','assets/images/iaido-hero-5.png','assets/images/iaido-fx-0.png','assets/images/iaido-fx-1.png','assets/images/iaido-fx-2.png','assets/images/iaido-fx-3.png','assets/images/iaido-fx-4.png','assets/images/iaido-fx-5.png','assets/images/skeleton-warrior-0.png','assets/images/skeleton-warrior-1.png','assets/images/skeleton-warrior-2.png','assets/images/skeleton-warrior-3.png','assets/images/skeleton-warrior-4.png','assets/images/skeleton-warrior-5.png','assets/images/skeleton-warrior-6.png','assets/images/skeleton-warrior-7.png','assets/images/skeleton-archer-0.png','assets/images/skeleton-archer-1.png','assets/images/skeleton-archer-2.png','assets/images/skeleton-archer-3.png','assets/images/skeleton-archer-4.png','assets/images/skeleton-archer-5.png','assets/images/skeleton-archer-6.png','assets/images/skeleton-archer-7.png','assets/images/skeleton-fx-0.png','assets/images/skeleton-fx-1.png','assets/images/skeleton-fx-2.png','assets/images/skeleton-fx-3.png','assets/images/skeleton-fx-4.png','assets/images/skeleton-fx-5.png','assets/images/title-background-v2.png','assets/images/reference-hero-frames-v1.png','assets/images/reference-hero-move-frames-v1.png','assets/images/reference-hero-run-frames-v1.png','assets/images/reference-hero-landing-frames-v1.png','assets/images/reference-mordo-frames-v1.png','assets/images/reference-mordo-phase2-frames-v1.png','assets/images/reference-mordo-phase3-frames-v1.png','assets/images/reference-mordo-fx-frames-v1.png','assets/images/reference-fx-frames-v1.png','assets/images/enemy-hit-reactions-v1.png','assets/images/hero-utility-casts-v1.png','assets/images/hero-utility-upper-v1.png','assets/images/ossuary-summoner-atlas-v1.png','assets/images/choir-cantor-atlas-v1.png','assets/images/ossuary-minion-atlas-v1.png','assets/images/pursuer-atlas-v1.png','assets/images/king-resurrection-poses-v1.png','assets/images/sealed-remnant-parts-v1.png','assets/images/sealed-remnant-whole-v2.png','assets/images/sealed-remnant-fragments-v2.png','assets/images/remnant-stone-seal-v1.png','assets/images/royal-reliquary-v1.png','assets/images/crossbow-poses-v2.png','assets/images/hero-draw-dash-v2.png','assets/images/warden-walk-v2.png','assets/images/vera-royal-eye-atlas-v1.png','assets/images/high-hall-atlas-v2.png','assets/images/royal-hall-atlas-v1.png','assets/images/infernal-hall-atlas-v1.png','assets/images/infested-hall-atlas-v1.png','assets/images/conservatory-architecture-v1.png','assets/images/conservatory-decor-v1.png','assets/images/conservatory-room-root-v1.png','assets/images/forgotten-room-hall-v1.png','assets/images/forgotten-room-first-v1.png','assets/images/hive-room-hall-v1.png','assets/images/hive-room-gallery-v1.png','assets/images/observatory-room-hall-v1.png','assets/images/observatory-room-gate-v1.png','assets/images/remnant-room-hall-v1.png','assets/images/remnant-room-vault-v1.png','assets/images/remnant-room-core-v1.png','assets/images/commander-room-hall-v1.png','assets/images/commander-room-boss-v1.png','assets/images/warden-room-hall-v1.png','assets/images/archive-room-hall-v1.png','assets/images/prism-room-hall-v1.png','assets/images/eternal-room-sanctuary-v1.png','assets/images/eternal-room-throne-v1.png','assets/images/conservatory-room-moss-v1.png','assets/images/conservatory-room-passage-v1.png','assets/images/conservatory-room-nest-v1.png','assets/images/poison-nest-props-v1.png','assets/images/prism-hall-atlas-v1.png','assets/images/archive-atlas-v1.png','assets/images/guard-hall-atlas-v1.png','assets/images/environment-stone-reference-v1.png','assets/images/early-slate-v1.png','assets/images/early-room-props-v1.png','assets/images/environment-hall-atlas-v1.png','assets/images/companions-roll-v1.png','assets/images/skill-icons-a-v1.png','assets/images/skill-icons-b-v1.png','assets/images/xp-shards-atlas-v1.png','assets/images/relic-icons-atlas-v1.png','assets/images/entrance-threshold-v3.png','assets/images/entrance-interior-v3.png','assets/images/entrance-hero-actions-v3.png','assets/images/entrance-hero-frontwalk-v3.png','assets/images/entrance-hero-walk-v2.png','assets/images/entrance-hero-actions-v2.png','assets/images/opening-story-v1.png','assets/images/entrance-night-background-v1.png','assets/images/entrance-night-rear-v1.png','assets/images/entrance-night-pause-v1.png','assets/images/entrance-night-front-v1.png','assets/images/entrance-plates-v1.png','assets/images/entrance-doors-v1.png','assets/images/escape-dawn-v1.png','assets/images/escape-dawn-v2.png','assets/images/escape-threshold-v2.png','assets/images/escape-hero-actions-v2.png','assets/images/escape-hero-rearwalk-v2.png','assets/images/enemy-melee-poses-v1.png','assets/images/mobile-menu-icons-v1.png','assets/images/title-art.png','assets/images/title-background-v1.png','assets/images/title-logo-v1.png','assets/images/title-hero-idle-v1.png','assets/images/title-branch-v1.png','assets/images/feedback-upper-v1.png','assets/images/feedback-named-brute-v1.png','assets/images/feedback-demons-v1.png','assets/images/prism-presentation-poses-v2.png','assets/images/warden-room-props-v1.png','assets/images/warden-presentation-poses-v1.png','assets/images/demon-presentation-body-v1.png','assets/images/velkar-presentation-poses-v1.png','assets/images/velkar-presentation-phases-v1.png','assets/images/mordo-presentation-poses-v2.png','assets/images/mordo-presentation-phases-v1.png','assets/images/feedback-bosses-v1.png','assets/images/vergas-blade-v1.png','assets/images/hero-reference-atlas.png','assets/images/chaser-masked-atlas.png','assets/images/archer-masked-atlas.png','assets/images/charger-masked-atlas.png','assets/images/scatter-masked-atlas.png','assets/images/ricochet-masked-atlas.png','assets/images/laser-masked-atlas.png','assets/images/brute-masked-atlas.png','assets/images/warden-horns-blood-atlas.png','assets/images/chaser-walk-atlas.png','assets/images/chaser-walk-legs-atlas.png','assets/images/archer-walk-atlas.png','assets/images/charger-walk-atlas.png','assets/images/scatter-walk-atlas.png','assets/images/ricochet-walk-atlas.png','assets/images/laser-walk-atlas.png','assets/images/brute-walk-atlas.png','assets/images/warden-motion-atlas.png','assets/images/warden-walk-atlas.png','assets/images/warden-recover-atlas.png','assets/images/chaser-slash-atlas.png','assets/images/flower-reference-atlas.png','assets/images/prism-reference-atlas.png','assets/images/slime-reference-atlas.png','assets/images/astral-sniper-reference-atlas.png','assets/images/gravity-mage-reference-atlas.png','assets/images/star-knight-reference-atlas.png','assets/images/star-bearer-reference-atlas.png','assets/images/royal-guard-reference-atlas.png','assets/images/pulse-turret-reference-atlas.png','assets/images/rift-hunter-reference-atlas.png','assets/images/shadow-aura-atlas.png','assets/images/mordo-phase1-reference-atlas.png','assets/images/mordo-phase2-reference-atlas.png','assets/images/mordo-phase3-reference-atlas.png','assets/images/commander-phase1-reference-atlas.png','assets/images/commander-phase2-reference-atlas.png','assets/images/demon-hand-reference-atlas.png','assets/images/demon-foot-reference-atlas.png','assets/images/demon-eye-reference-atlas.png','assets/images/demon-nose-reference-atlas.png','assets/images/demon-mouth-reference-atlas.png','assets/images/demon-core-reference-atlas.png','assets/images/ambusher-reference-atlas.png','assets/images/ringcaster-reference-atlas.png','assets/images/strafer-reference-atlas.png','assets/images/demon-captain-reference-atlas.png','assets/images/demon-archer-reference-atlas.png','assets/images/demon-soldier-reference-atlas.png','assets/images/spike-nest-reference-atlas.png','assets/images/demon-bat-reference-atlas.png','assets/images/demon-bat-compact-v1.png','assets/images/brute-redesign-v1.png','assets/images/demon-core-body-atlas.png','assets/images/demon-core-arm-atlas.png','assets/images/demon-core-wall-atlas.png','assets/images/demon-core-foot-atlas.png','assets/fonts/pixel-font.woff2','assets/fonts/FONT-LICENSE.txt') -and
            $file -notmatch '^src/([a-z][a-z0-9-]*/)+[a-z][a-z0-9-]*\.js$' -and
            $file -notmatch '^styles/[a-z][a-z0-9-]*\.css$') {
            throw "Unexpected runtime file: $file"
        }
    }
    foreach ($required in @('index.html','src/game/game.js','styles/mobile.css','src/ui/mobile-ui.js')) {
        if ($required -notin $files) { throw "Required file missing: $required" }
    }
    $archive = Join-Path $stage 'site.tar.gz'
    Invoke-Checked 'tar.exe' (@('-czf',$archive,'-C',$projectRoot) + $files)
    $apiArchive = Join-Path $stage 'api.tar.gz'
    $apiFiles = @('config.json') + @(Get-ChildItem -LiteralPath (Join-Path $projectRoot 'api') -File -Filter '*.py' | ForEach-Object { $_.Name })
    Invoke-Checked 'tar.exe' (@('-czf',$apiArchive,'-C',(Join-Path $projectRoot 'api')) + $apiFiles)
    $remoteScript = Join-Path $stage 'deploy-remote.sh'
    $source = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'deploy-remote.sh')).Replace("`r`n","`n")
    [IO.File]::WriteAllText($remoteScript,$source,(New-Object Text.UTF8Encoding($false)))
    Write-Host "Packaged $($files.Count) runtime files: $archive"
    if ($PackageOnly) { exit 0 }
    $sshOptions = @('-i',$KeyPath,'-o','BatchMode=yes','-o','ConnectTimeout=15','-o','StrictHostKeyChecking=yes')
    $target = 'opc@' + $Server
    $remoteDir = '/tmp/spirebound-' + $release
    Invoke-Checked 'ssh.exe' ($sshOptions + @($target,"mkdir -m 700 '$remoteDir'"))
    Invoke-Checked 'scp.exe' ($sshOptions + @($archive,$apiArchive,$remoteScript,($target + ':' + $remoteDir + '/')))
    $httpsArgument = if ($EnableHttps) { 'true' } else { 'false' }
    Invoke-Checked 'ssh.exe' ($sshOptions + @($target,"bash -n '$remoteDir/deploy-remote.sh' && sudo -n bash '$remoteDir/deploy-remote.sh' '$remoteDir' '$release' '$Server' '$httpsArgument'"))
    $scheme = & ssh.exe @sshOptions $target 'if test -f /etc/spirebound-https-enabled; then printf https; else printf http; fi'
    if ($LASTEXITCODE -ne 0) { throw 'Failed to determine active service URL' }
    $serviceUrl = '{0}://{1}' -f $scheme.Trim(),$Server
    $expected = (Get-FileHash -LiteralPath (Join-Path $projectRoot 'index.html') -Algorithm SHA256).Hash
    $download = Join-Path $stage 'served-index.html'
    Invoke-Checked 'curl.exe' @('--fail','--silent','--show-error','--connect-timeout','15','--max-time','30',"$serviceUrl/?release=$release",'-o',$download)
    if ((Get-FileHash -LiteralPath $download -Algorithm SHA256).Hash -ne $expected) { throw 'Public HTTP content differs from the uploaded release. Check proxy/network before retrying.' }
    Invoke-Checked 'curl.exe' @('--fail','--silent','--show-error','--connect-timeout','15','--max-time','30',"$serviceUrl/api/health")
    Write-Host "Verified deployment: $serviceUrl/ ($release)" -ForegroundColor Green
} catch {
    Write-Error $_ -ErrorAction Continue
    exit 1
}



# 官网自动同步：由发布 tag 的 GitHub Actions「发布」工作流 run 触发，确认成功后用无头 pi 更新站点 → 验证 → 直接推 main 上线。
# 由 Dagu 工作流 airsnip-site-release-sync 传入 -RunId 调用；手动补跑：pwsh -NoProfile -File scripts\release-sync.ps1 -Tag v1.2.3
param(
  [string]$RunId = '',
  [string]$Tag = ''
)

$ErrorActionPreference = 'Stop'
$ProductRepo = 'bd-dxg/airsnip'
$SiteRepo = 'bd-dxg/airsnip-site'
$SiteUrl = 'https://airsnip.bddxg.top'
$RepoDir = Split-Path -Parent $PSScriptRoot
$PromptFile = Join-Path $PSScriptRoot 'release-sync-prompt.md'
Set-Location $RepoDir

function Write-Step([string]$Text) { Write-Host ""; Write-Host "==== $Text ====" }

# 1. 看「发布」工作流结果，确定目标 tag
Write-Step '校验发布工作流结果'
if ($RunId -and $RunId -notmatch '^\d+$') { throw "RunId 应为纯数字：$RunId" }
if ($Tag -and $Tag -notmatch '^v\d') { throw "Tag 形如 v1.2.3：$Tag" }
if ($RunId) {
  $run = gh run view $RunId -R $ProductRepo --json status,conclusion,workflowName,headBranch,event,url | ConvertFrom-Json
  if ($LASTEXITCODE -ne 0 -or -not $run) { throw "读取 run $RunId 失败" }
  Write-Host "run ${RunId}：status=$($run.status) conclusion=$($run.conclusion) workflow=$($run.workflowName) branch=$($run.headBranch) event=$($run.event) url=$($run.url)"
  if ($run.workflowName -ne '发布' -or $run.event -ne 'push' -or $run.headBranch -notmatch '^v\d') {
    Write-Host '跳过：该 run 不是 tag 触发的「发布」工作流，不同步官网'
    exit 0
  }
  if ($run.status -ne 'completed' -or $run.conclusion -ne 'success') {
    throw "「发布」工作流未成功（$($run.status) / $($run.conclusion)）：$($run.url)"
  }
  $Tag = $run.headBranch
} elseif ($Tag) {
  $runJson = gh run list -R $ProductRepo --workflow release.yml --limit 30 --json headBranch,status,conclusion,url
  if ($LASTEXITCODE -ne 0) { throw 'gh run list 失败' }
  $run = ($runJson | ConvertFrom-Json) | Where-Object { $_.headBranch -eq $Tag } | Select-Object -First 1
  if (-not $run) { throw "找不到 $Tag 的「发布」工作流运行记录" }
  if ($run.status -ne 'completed' -or $run.conclusion -ne 'success') {
    throw "$Tag 的「发布」工作流还没成功（$($run.status)/$($run.conclusion)）：$($run.url)"
  }
  Write-Host "发布工作流已成功：$($run.url)"
} else {
  throw '必须提供 -RunId（由 Dagu 工作流传入）或 -Tag（手动补跑）'
}
if (-not $Tag) { throw '拿不到目标 tag' }
if ($Tag -match '-') { Write-Host "tag $Tag 是预发布，不同步官网"; exit 0 }
# 保险：tag 不带 `-`、但 Release 被手动标为 pre-release 时同样不同步官网
$isPreRelease = gh release view $Tag -R $ProductRepo --json isPrerelease --jq '.isPrerelease' 2>$null
if ($LASTEXITCODE -ne 0) { throw "读取 Release $Tag 失败，无法确认是否预发布" }
if ($isPreRelease -eq 'true') { Write-Host "Release $Tag 标为预发布（isPrerelease），不同步官网"; exit 0 }

# 2. 对比 site.ts 当前版本
$siteTsPath = Join-Path $RepoDir 'docs/.vitepress/data/site.ts'
$siteTs = Get-Content -Path $siteTsPath -Raw -Encoding UTF8
if ($siteTs -notmatch "export const VERSION = '([^']+)'") { throw 'site.ts 读不到 VERSION' }
$current = $Matches[1]
if ($current -eq $Tag) { Write-Host "官网已是 $Tag，无需同步"; exit 0 }
if ([version]($Tag.TrimStart('v')) -le [version]($current.TrimStart('v'))) { Write-Host "官网 $current 不旧于 $Tag，跳过"; exit 0 }
Write-Host "官网 ${current} → ${Tag}"

# 3. 读取 Release 资产（发布工作流已成功，Release 与资产应已就绪）
$release = gh release view $Tag -R $ProductRepo --json tagName,body,assets | ConvertFrom-Json
if ($LASTEXITCODE -ne 0 -or -not $release) { throw "读取 Release $Tag 失败" }
$zipAsset = $release.assets | Where-Object { $_.name -eq "airsnip-$Tag-win-x64.zip" } | Select-Object -First 1
$exeAsset = $release.assets | Where-Object { $_.name -eq "airsnip-$Tag-win-x64.exe" } | Select-Object -First 1
if (-not $zipAsset -or -not $exeAsset) { throw "Release $Tag 缺少 zip 或 exe 资产" }
Write-Host "目标版本：$Tag"

# 4. 准备工作区
Write-Step '准备工作区'
$dirty = git status --porcelain
if ($LASTEXITCODE -ne 0) { throw 'git status 失败' }
if ($dirty) { throw "工作区有未提交改动，自动同步中止：`n$dirty" }
git fetch origin --prune
if ($LASTEXITCODE -ne 0) { throw 'git fetch 失败' }
git checkout main
if ($LASTEXITCODE -ne 0) { throw '切回 main 失败' }
git merge --ff-only origin/main
if ($LASTEXITCODE -ne 0) { throw 'main 无法快进到 origin/main（本地 main 可能分叉了）' }
$branch = "chore/site-sync-$Tag"
git checkout -B $branch origin/main
if ($LASTEXITCODE -ne 0) { throw '创建同步分支失败' }

try {

# 5. 算体积口径并填提示词
$zipMb = [math]::Round([double]$zipAsset.size / 1048576, 2, [MidpointRounding]::AwayFromZero).ToString('0.00', [Globalization.CultureInfo]::InvariantCulture)
$exeMb = [math]::Round([double]$exeAsset.size / 1048576, 2, [MidpointRounding]::AwayFromZero).ToString('0.00', [Globalization.CultureInfo]::InvariantCulture)
$oldFile = if ($siteTs -match "\{ key: 'fileSize', value: '([^']+)'") { $Matches[1] } else { '' }
$oldPkg = if ($siteTs -match "\{ key: 'packageSize', value: '([^']+)'") { $Matches[1] } else { '' }
$prompt = Get-Content -Path $PromptFile -Raw -Encoding UTF8
$prompt = $prompt.Replace('{{TAG}}', $Tag).Replace('{{PREV}}', $current).
  Replace('{{ZIP_BYTES}}', [string]$zipAsset.size).Replace('{{EXE_BYTES}}', [string]$exeAsset.size).
  Replace('{{NEW_PKG}}', $zipMb).Replace('{{NEW_FILE}}', $exeMb).
  Replace('{{OLD_FILE}}', $oldFile).Replace('{{OLD_PKG}}', $oldPkg)

# 6. 无头 pi 更新站点
Write-Step "调用无头 pi 同步站点（单文件 $exeMb MB / 下载包 $zipMb MB）"
$promptPath = Join-Path $env:TEMP 'airsnip-release-sync-prompt.md'
Set-Content -Path $promptPath -Value $prompt -Encoding UTF8
$piPrompt = "请读取并严格按文件 $promptPath 里的提示词完成任务。"
& pi -p --no-session --no-mcp $piPrompt
if ($LASTEXITCODE -ne 0) { throw "pi 退出码 $LASTEXITCODE" }

# 7. 校验
Write-Step '验证改动'
$siteTsAfter = Get-Content -Path $siteTsPath -Raw -Encoding UTF8
if ($siteTsAfter -notmatch "export const VERSION = '([^']+)'") { throw '同步后 site.ts 读不到 VERSION' }
if ($Matches[1] -ne $Tag) { throw "site.ts 的 VERSION 仍是 $($Matches[1])，未更新到 $Tag" }
$changed = git status --porcelain
if (-not $changed) { throw 'pi 没有产生任何改动' }
git --no-pager diff --stat
pnpm exec tsc --noEmit
if ($LASTEXITCODE -ne 0) { throw 'tsc --noEmit 未通过' }
pnpm build
if ($LASTEXITCODE -ne 0) { throw 'pnpm build 未通过' }

$assetUrl = "https://github.com/$ProductRepo/releases/download/$Tag/airsnip-$Tag-win-x64.zip"
foreach ($url in @($assetUrl, "https://v4.gh-proxy.org/$assetUrl")) {
  $resp = Invoke-WebRequest -Uri $url -Method Head -MaximumRedirection 5 -UseBasicParsing -TimeoutSec 60
  $len = @($resp.Headers['Content-Length']) | Select-Object -First 1
  if ($resp.StatusCode -ne 200 -or -not $len -or [long]$len -ne [long]$zipAsset.size) {
    throw "直链校验失败：$url → $($resp.StatusCode) / $len（应为 $($zipAsset.size)）"
  }
}
Write-Host "下载直链校验通过（官方与镜像都是 200，Content-Length=$($zipAsset.size)）"

# 8. 提交、合并 main、推送
Write-Step '提交并推送 main'
git add -A
if ($LASTEXITCODE -ne 0) { throw 'git add 失败' }
$msgFile = Join-Path $env:TEMP 'airsnip-release-sync-commit.txt'
$msg = "🚀 站点升到 ${Tag}（自动同步）`n`n" +
  "- 由 Dagu 工作流 airsnip-site-release-sync 自动同步：VERSION、downloadInfo.packageSize、stats`n" +
  "- 首页「这次更新了什么」三语 4 条卡片按 $Tag Release 说明更新`n" +
  "- 三语文档与 README 的体积/版本号同步到 $Tag（单文件 $exeMb MB、下载包 $zipMb MB）`n" +
  "- 验证：tsc --noEmit 与 pnpm build 零错误；官方与镜像直链 200 且 Content-Length 一致"
Set-Content -Path $msgFile -Value $msg -Encoding UTF8
git commit -F $msgFile
if ($LASTEXITCODE -ne 0) { throw 'git commit 失败' }
$sha = (git rev-parse HEAD).Trim()
git checkout main
if ($LASTEXITCODE -ne 0) { throw '切回 main 失败' }
git merge --ff-only $branch
if ($LASTEXITCODE -ne 0) { throw '合并同步分支失败' }
git push origin main
if ($LASTEXITCODE -ne 0) { throw 'push origin main 失败' }
git branch -D $branch | Out-Host

} catch {
  Write-Host "同步失败，清理本地同步分支：$($_.Exception.Message)"
  git checkout -f main
  git clean -fd
  git branch -D $branch 2>$null | Out-Host
  throw
}

# 9. 等部署工作流跑完并确认线上
Write-Step '等待部署上线'
$deployRunId = ''
for ($i = 0; $i -lt 20; $i++) {
  $list = gh run list -R $SiteRepo --workflow deploy.yml --limit 10 --json databaseId,headSha,status | ConvertFrom-Json
  $match = $list | Where-Object { $_.headSha -eq $sha } | Select-Object -First 1
  if ($match) { $deployRunId = $match.databaseId; break }
  Start-Sleep -Seconds 6
}
if (-not $deployRunId) { throw "没找到 $sha 对应的「部署官网」运行记录" }
gh run watch $deployRunId -R $SiteRepo --exit-status
if ($LASTEXITCODE -ne 0) { throw "部署工作流 $deployRunId 失败" }
$liveOk = $false
for ($i = 0; $i -lt 5; $i++) {
  try {
    $html = (Invoke-WebRequest -Uri "$SiteUrl/" -UseBasicParsing -TimeoutSec 30).Content
    if ($html -match [regex]::Escape($Tag)) { $liveOk = $true; break }
  } catch { Write-Host "读取线上首页失败（将重试）：$_" }
  Start-Sleep -Seconds 10
}
if (-not $liveOk) { throw "线上首页仍未出现 $Tag" }
Write-Host "同步完成：$Tag 已上线（commit $sha，部署 run $deployRunId）"

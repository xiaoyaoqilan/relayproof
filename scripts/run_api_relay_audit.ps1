$ErrorActionPreference = "Stop"
param(
  [Parameter(Mandatory=$true)][string]$Key,
  [Parameter(Mandatory=$true)][string]$Url,
  [string]$Profile = "standard",
  [string]$Output = "report.md"
)
$audit = Join-Path $PSScriptRoot "audit.py"
if (!(Test-Path $audit)) {
  Invoke-WebRequest -Uri "https://raw.githubusercontent.com/toby-bridges/api-relay-audit/master/audit.py" -OutFile $audit
}
$args = @($audit, "--key", $Key, "--url", $Url, "--output", $Output)
if ($Profile -eq "web3") { $args += @("--profile", "web3") }
python @args

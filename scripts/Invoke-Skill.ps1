<#
.SYNOPSIS
PowerShell runner for ai-email-assistant.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-email-assistant'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Soạn email mới / Draft from scratch: Cold outreach, stakeholder updates, project proposals, apology/escalation notices, or formal requests',
    'Phản hồi chuỗi email / Thread reply & summary: Long email threads needing a 3-bullet TL;DR, extracted action items, and a concise reply',
    'Chuẩn hóa giọng văn / Tone calibration: Rewriting rough drafts into Executive, Warm, Assertive, or Diplomatic registers'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Email Assistant - Draft, reply, summarize, and polish professional emails across tones | Soạn thảo, phản hồi, tóm tắt và chuẩn hóa email chuyên nghiệp'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}

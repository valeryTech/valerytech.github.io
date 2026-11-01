{{- /* A collection map: a short outline of its sections first, so it survives clients that cut long
  pages, then every note with its description. */ -}}
{{- $title := partial "agent-map/text.html" (.Title | plainify | htmlUnescape) -}}
{{- $description := "" -}}
{{- if and (ne .Params.agent_map_descriptions false) (ne .Description "Default Description") }}{{ $description = .Description }}{{ end -}}
{{- printf "# %s: section map for agents\n\n" $title -}}
{{- if $description }}{{ printf "%s\n\n" (partial "agent-map/text.html" (partial "agent-map/first-sentence.html" .)) }}{{ end -}}
{{- printf "[Main map](%s) · [This map](%s)" (partial "agent-map/url.html" site.Home) (partial "agent-map/url.html" .) -}}
{{- with .OutputFormats.Get "agentText" }}{{ printf " · [Plain text](%s)" .RelPermalink }}{{ end -}}
{{- printf " · [Section overview](%s)\n\n" .RelPermalink -}}
{{- if .Sections -}}
  {{- printf "## Outline\n\nThe sections of this collection. All notes follow, grouped by these sections.\n\n" -}}
  {{- partial "agent-map/outline.md" (dict "pages" .Sections.ByTitle) -}}
{{- end -}}
{{- printf "\n## All notes\n\n" -}}
{{- with $description }}{{ printf "%s\n\n" (partial "agent-map/text.html" (partial "utils/clip-description.html" .)) }}{{ end -}}
{{- partial "agent-map/status-key.md" . -}}
{{- partial "agent-map/contents.md" (dict "section" . "level" 2) -}}
{{- printf "\nUse the main map to explore other collections. Descriptions come from note metadata or the page summary; working notes and versions retain their own scope.\n" -}}

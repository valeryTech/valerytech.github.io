{{- /* Sections as a nested list with the first sentence of each description. `expanded` holds the
  paths that also list their subsections; without it every section does, one level down. */ -}}
{{- $indent := .indent | default "" -}}
{{- $expanded := .expanded -}}
{{- $complete := not (isset . "expanded") -}}
{{- $nested := gt (len $indent) 0 -}}
{{- range .pages -}}
  {{- $title := .Title | plainify | htmlUnescape -}}
  {{- printf "%s- [%s](%s)" $indent (partial "agent-map/text.html" $title) .RelPermalink -}}
  {{- with partial "agent-map/status.html" . }}{{ printf " **[%s]**" . }}{{ end -}}
  {{- if ne .Params.agent_map_descriptions false -}}
    {{- with partial "agent-map/first-sentence.html" . }}{{ printf " — %s" (partial "agent-map/text.html" .) }}{{ end -}}
  {{- end -}}
  {{- printf "\n" -}}
  {{- if and (not $nested) .Sections (or $complete (in $expanded .Path)) -}}
    {{- $children := partial "agent-map/outline-sections.html" . -}}
    {{- if $complete }}{{ $children = .Sections.ByTitle }}{{ end -}}
    {{- partial "agent-map/outline.md" (dict "pages" $children "expanded" slice "indent" "  ") -}}
  {{- end -}}
{{- end -}}

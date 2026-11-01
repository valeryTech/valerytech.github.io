{{- /* The short main map, also served as /llms.txt: the main collections in detail, the notes to
  read first, the other collections with their sections, then site pages. Collections without a
  map of their own list all their notes here. */ -}}
{{- $config := hugo.Data.agent_navigation -}}
{{- $listed := slice -}}
{{- $collections := partial "agent-map/collections.html" . -}}
{{- $names := slice -}}
{{- range $collections.main -}}
  {{- $names = $names | append (printf "[%s](%s)" (partial "agent-map/text.html" (.Title | plainify | htmlUnescape)) .RelPermalink) -}}
{{- end -}}
{{- $documents := slice -}}
{{- range $config.main_documents }}{{ with site.GetPage . }}{{ $documents = $documents | append . }}{{ end }}{{ end -}}
{{- printf "# %s: website map for agents\n\n" site.Title -}}
{{- with site.Home.Description }}{{ printf "%s\n\n" (partial "agent-map/text.html" .) }}{{ end -}}
{{- with $names }}{{ printf "The main collections are %s. Start with them.\n\n" (delimit . ", " " and ") }}{{ end -}}
{{- printf "This map shows every collection and its main sections. Most collections also have a map of their own that lists all their sections and notes with descriptions, as a web page and as plain text.\n\n" -}}
{{- printf "[Website](%s) · [Main map](%s)" site.Home.RelPermalink (partial "agent-map/url.html" site.Home) -}}
{{- with site.Home.OutputFormats.Get "agentText" }}{{ printf " · [Plain text](%s)" .RelPermalink }}{{ end -}}
{{- printf "\n" -}}
{{- range $group := slice (dict "heading" "Main collections" "pages" $collections.main "main" true) (dict "heading" "Other collections" "pages" $collections.other "main" false) -}}
  {{- printf "\n## %s\n" $group.heading -}}
  {{- range $collection := $group.pages -}}
    {{- $title := partial "agent-map/text.html" (.Title | plainify | htmlUnescape) -}}
    {{- $sections := partial "agent-map/outline-sections.html" . -}}
    {{- $expanded := $config.outline_expanded | default slice -}}
    {{- $summary := partial "agent-map/first-sentence.html" . -}}
    {{- if $group.main -}}
      {{- $summary = .Description | plainify | htmlUnescape -}}
      {{- $expanded = slice -}}
      {{- range $sections }}{{ $expanded = $expanded | append .Path }}{{ end -}}
    {{- end -}}
    {{- printf "\n### [%s](%s)\n\n" $title .RelPermalink -}}
    {{- with $summary }}{{ printf "%s\n\n" (partial "agent-map/text.html" .) }}{{ end -}}
    {{- with .OutputFormats.Get "agentText" -}}
      {{- printf "All notes: [%s map](%s) · [plain text](%s)\n\n" $title (partial "agent-map/url.html" $collection) .RelPermalink -}}
    {{- end -}}
    {{- partial "agent-map/outline.md" (dict "pages" $sections "expanded" $expanded) -}}
    {{- $listed = $listed | append .RelPermalink -}}
    {{- range $sections }}{{ $listed = $listed | append .RelPermalink }}{{ end -}}
  {{- end -}}
  {{- if $group.main -}}
    {{- printf "\n## Main documents\n\nThe notes to read first, in the same order.\n\n" -}}
    {{- partial "agent-map/outline.md" (dict "pages" $documents "expanded" slice) -}}
    {{- range $documents }}{{ $listed = $listed | append .RelPermalink }}{{ end -}}
  {{- end -}}
{{- end -}}
{{- printf "\n## Website information\n\n" -}}
{{- partial "agent-map/entry.md" (dict "page" site.Home "compact" true) -}}
{{- range site.Home.RegularPages.ByTitle -}}
  {{- partial "agent-map/entry.md" (dict "page" . "compact" true) -}}
{{- end -}}
{{- range site.Sections.ByTitle -}}
  {{- if or (eq .Section "agent-map") (.OutputFormats.Get "agentText") }}{{ continue }}{{ end -}}
  {{- range where site.Pages "Section" .Section -}}
    {{- if not (in $listed .RelPermalink) }}{{ partial "agent-map/entry.md" (dict "page" . "compact" true) }}{{ end -}}
  {{- end -}}
{{- end -}}
{{- range where site.Pages "Kind" "in" (slice "taxonomy" "term") -}}
  {{- partial "agent-map/entry.md" (dict "page" . "compact" true) -}}
{{- end -}}
{{- with site.GetPage "/reading-and-evaluating" -}}
  {{- printf "\n[%s](%s) describes the notes and published model conversations.\n" .Title .RelPermalink -}}
{{- end -}}
{{- printf "\nGenerated from the published pages.\n" -}}

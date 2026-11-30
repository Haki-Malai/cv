#!/usr/bin/env bash
# Both jobs recreate the same commit from the source checkout and checked site.
set -euo pipefail
case "${1:-}" in
  --prepare|--publish) ;;
  *) echo "Usage: $0 --prepare|--publish" >&2; exit 2 ;;
esac

source_sha=$(git rev-parse HEAD)
pdf=pdf/haki-malai-resume.pdf
cp "dist/$pdf" "public/$pdf"
git add -- "public/$pdf"
if ! git diff --cached --quiet -- "public/$pdf"; then
  # Re-running the original workflow must reproduce the same child commit.
  date=$(git show -s --format=%cI "$source_sha")
  GIT_AUTHOR_DATE="$date" GIT_COMMITTER_DATE="$date" \
    git -c user.name='github-actions[bot]' \
        -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
        commit --only -m 'chore: update generated résumé PDF' -- "public/$pdf"
fi

sha=$(git rev-parse HEAD)
if [[ "$1" == "--prepare" ]]; then exit 0; fi
jq -e --arg sha "$sha" '.sha == $sha and .stage == "prod"' dist/deployment.json > /dev/null

main_head() {
  git ls-remote --exit-code origin refs/heads/main | cut -f1
}

latest=$(main_head)
if [[ "$latest" == "$source_sha" && "$sha" != "$source_sha" ]]; then
  # A normal push fails safely if another commit lands after the ref check.
  status=0
  git push origin HEAD:refs/heads/main || status=$?
  latest=$(main_head)
  if [[ "$latest" == "$source_sha" && "$status" != 0 ]]; then exit "$status"; fi
fi
if [[ "$latest" == "$sha" ]]; then
  echo "sha=$sha" >> "$GITHUB_OUTPUT"
else
  echo "::notice::Skipping superseded source $source_sha (main is $latest)"
fi

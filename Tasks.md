## TODOs

Design:
- need to copy 1:1 from the design or redesign from scratch.

Home page:
- refactoring the UX of left corner 'three dots' use a better approach
- refactoring Mochi
- use different icons, customized with best practice. Do not just use basic emoji
- change the FAB button so that I won't block or over lap other elements. Check multiple places (screens).

Library Page:
- add real data of notes, use front end database like firebase
- assign notes to categories and tags
- add auto tagging and categorising on "Import" or "Add New" events.
- The FAB looks non-consistent. (Not the same style as other FAB, fix it)
- Make search working: User click search button on right corner, a screen popup to allow more filters
    - search content and title of notes
    - search tag and tag shoud come up in result like '#{TAG}', so very effecient to come from top to down.
    - if tag is selected, all notes will show, then the search should have some local filter ability as well
        - this time it should act like a filter input, notes should dynamically be narrowed down. (make it more efficient, list reorder animation should use best react practice if 1k notes in the app)

Import notes:
- should be able to replicate image (filter out ads and rubbish)
- should test how image is saved, we would prompt to user if notes use full quality or efficient quality.


Make summary:
- Describe all interactive points, e.g. button, link, card
- Check all the links to make sure that are working. If It doesn't link to anywhere, just write a file to log it.

Test:
- write proper test about functionality
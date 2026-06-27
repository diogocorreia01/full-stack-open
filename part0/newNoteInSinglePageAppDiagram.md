sequenceDiagram
    participant browser
    participant server

    Note right of browser: User writes the note and click save button

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server
    server-->>browser: HTTP 201 Created
    deactivate server

    Note right of browser: The browser does not reload the page or send further requests
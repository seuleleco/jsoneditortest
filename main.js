import { createJSONEditor } from 'vanilla-jsoneditor';

const container = document.getElementById('jsoneditor');

createJSONEditor({
    target: container,
    props: {
        content: {
            json: {
                "title": "",
                "id": "",
                "display_mode": "scroll",
                "total_rating": "",
                "stars": {
                    "show_custom": false,
                    "custom_star_number": 5
                },
                "show_google_logo": false,
                "fields": {
                    "name1": {
                        "required": false,
                        "label": "Titulo",
                        "type": "text"
                    },
                    "text1": {
                        "required": false,
                        "label": "Texto",
                        "type": "editor"
                    },
                    "route_name": {
                        "label": "Texto do botão",
                        "type": "text",
                        "required": false
                    },
                    "route": {
                        "label": "Link do botão",
                        "type": "text",
                        "required": false
                    },
                    "route_target": {
                        "label": "Abrir em",
                        "type": "select",
                        "required": false,
                        "options": [
                            {
                                "value": "_top",
                                "text": "mesma página"
                            },
                            {
                                "value": "_blank",
                                "text": "nova página"
                            }
                        ]
                    },
                    "contents1": {
                        "label": "Listagem de avaliações",
                        "type": "subcontent",
                        "fields": {
                            "image1": {
                                "required": false,
                                "label": "Imagem",
                                "type": "image"
                            },
                            "name1": {
                                "required": true,
                                "label": "Nome",
                                "type": "text"
                            },
                            "name2": {
                                "required": false,
                                "label": "Data",
                                "type": "text"
                            },
                            "name3": {
                                "required": true,
                                "label": "Avaliação",
                                "type": "select",
                                "options": [
                                    {
                                        "value": "5",
                                        "text": "5"
                                    },
                                    {
                                        "value": "4",
                                        "text": "4"
                                    },
                                    {
                                        "value": "3",
                                        "text": "3"
                                    },
                                    {
                                        "value": "2",
                                        "text": "2"
                                    },
                                    {
                                        "value": "1",
                                        "text": "1"
                                    }
                                ]
                            },
                            "text1": {
                                "required": false,
                                "label": "Texto",
                                "type": "editor"
                            }
                        }
                    }
                },
                "style": {
                    "pmc-background": {
                        "property": "background",
                        "value": ""
                    },
                    "pmc-text-align": {
                        "property": "text-align",
                        "value": ""
                    },
                    "pmc-color": {
                        "property": "color",
                        "value": ""
                    },
                    "pmc-title-color": {
                        "property": "color",
                        "value": ""
                    },
                    "pmc-title-text-align": {
                        "property": "text-align",
                        "value": ""
                    },
                    "pmc-btn-justify-content": {
                        "property": "justify-content",
                        "value": ""
                    },
                    "pmc-btn-color": {
                        "property": "color",
                        "value": ""
                    },
                    "pmc-btn-background": {
                        "property": "background",
                        "value": ""
                    },
                    "pmc-btn-background-hover": {
                        "property": "background",
                        "value": ""
                    },
                    "pmc-item-text-align": {
                        "property": "text-align",
                        "value": ""
                    },
                    "pmc-item-color": {
                        "property": "color",
                        "value": ""
                    },
                    "pmc-item-background": {
                        "property": "background",
                        "value": ""
                    },
                    "pmc-item-shadow": {
                        "property": "box-shadow",
                        "value": ""
                    },
                    "pmc-item-border": {
                        "property": "border",
                        "value": ""
                    },
                    "pmc-item-title-color": {
                        "property": "color",
                        "value": ""
                    },
                    "pmc-item-radius": {
                        "property": "border-radius",
                        "value": ""
                    },
                    "pmc-item-date-color": {
                        "property": "color",
                        "value": ""
                    },
                    "pmc-item-date-font-size": {
                        "property": "font-size",
                        "value": ""
                    }
                }
            }
        },
        mode: 'tree',
        mainMenuBar: true,
        navigationBar: true,
        statusBar: true
    }
});

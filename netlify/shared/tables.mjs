// キッチンノート（kitchen）のテーブル定義【第3版】（詳細設計書 第3版 4章・supabase/schema.sql と同じ内容）
// API（入力チェック・テーブル名の確認）と画面（変換・差分）の両方が読み込む。
export const APP_ID = 'kitchen';

export const TABLES = [
  {
    "table": "kitchen_foods",
    "label": "食材",
    "key": "foods",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "name",
        "field": "name",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "cat",
        "field": "cat",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "qty",
        "field": "qty",
        "type": "numeric",
        "nullable": false,
        "default": 0
      },
      {
        "name": "unit",
        "field": "unit",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "place",
        "field": "place",
        "type": "text",
        "nullable": false,
        "enum": [
          "冷蔵",
          "冷凍",
          "常温"
        ]
      },
      {
        "name": "expiry",
        "field": "expiry",
        "type": "date",
        "nullable": true,
        "default": null
      },
      {
        "name": "bought_at",
        "field": "boughtAt",
        "type": "date",
        "nullable": true,
        "default": null
      }
    ]
  },
  {
    "table": "kitchen_shopping",
    "label": "買い物リスト",
    "key": "shopping",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "name",
        "field": "name",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "done",
        "field": "done",
        "type": "boolean",
        "nullable": false,
        "default": false
      }
    ]
  },
  {
    "table": "kitchen_recipes",
    "label": "レシピ",
    "key": "recipes",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "name",
        "field": "name",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "cat",
        "field": "cat",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "servings",
        "field": "servings",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "minutes",
        "field": "minutes",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "ingredients",
        "field": "ingredients",
        "type": "jsonb_array",
        "nullable": false,
        "default": []
      },
      {
        "name": "steps",
        "field": "steps",
        "type": "jsonb_array",
        "nullable": false,
        "default": []
      },
      {
        "name": "tags",
        "field": "tags",
        "type": "jsonb_array",
        "nullable": false,
        "default": []
      },
      {
        "name": "fav",
        "field": "fav",
        "type": "boolean",
        "nullable": false,
        "default": false
      },
      {
        "name": "rating",
        "field": "rating",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "cooked",
        "field": "cooked",
        "type": "jsonb_array",
        "nullable": false,
        "default": []
      }
    ]
  }
];

export const tableByName = (name) => TABLES.find((t) => t.table === name);

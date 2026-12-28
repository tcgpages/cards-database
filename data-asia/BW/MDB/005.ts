import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "レシラム" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "神話に 登場する ポケモン。 しっぽから 炎を 吹き上げて すべての ものを 焼きつくす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げきりん" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
		{
			name: { ja: "あおいほのお" },
			damage: 120,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568200 },
		},
	],
	rarity: "None",
	dexId: [643],
}

export default card

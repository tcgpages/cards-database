import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "ケンタロス" },
	illustrator: "Yasuda Shuhei",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "世界の 各地に ケンタロスに 乗り 生活 してきた 歴史が あるが その始まりは アローラ だという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 561355 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [128],
}

export default card

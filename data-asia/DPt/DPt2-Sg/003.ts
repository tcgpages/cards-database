import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ゴウカザル四" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],
	stage: "Basic",
	level: 55,

	attacks: [
		{
			name: { ja: "ばくれつだん" },
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手のポケモン2匹に、それぞれ20ダメージ。" },
		},
		{
			name: { ja: "とびひざげり" },
			damage: 50,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608776 },
		},
	],
	rarity: "None",
	dexId: [392],
	suffix: "SP",
}

export default card

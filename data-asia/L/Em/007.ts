import { Card } from "../../../interfaces"
import Set from "../Em"

const card: Card = {
	set: Set,
	name: { ja: "ノコッチ" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おんがえし" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分の手札が6枚になるように、自分の山札からカードを引く。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669160,
				tcgplayer: 608726,
			},
		},
	],
	rarity: "None",
	dexId: [206],
}

export default card

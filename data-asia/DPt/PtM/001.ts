import { Card } from "../../../interfaces"
import Set from "../PtM"

const card: Card = {
	set: Set,
	name: { ja: "ミノムッチ すなちのミノ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "たたかいで ミノが こわれてしまうと ちかくにある ざいりょうで ミノを すぐに つくりなおす。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "てっぺき" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676429,
				tcgplayer: 607907,
			},
		},
	],
	rarity: "None",
	dexId: [412],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "グルトン" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "一日中 エサを 探す。 優れた 嗅覚を 持つが エサ探し 以外に 使わない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744990,
				tcgplayer: 589042,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [915],
}

export default card

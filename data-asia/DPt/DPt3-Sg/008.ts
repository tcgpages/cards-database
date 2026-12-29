import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "トゲキッスC" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",
	level: 60,

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: [],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "とつげき" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676476 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676476 },
		},
	],
	rarity: "None",
	dexId: [468],
	suffix: "SP",
}

export default card

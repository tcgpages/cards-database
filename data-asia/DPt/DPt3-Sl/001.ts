import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "リザードンG" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Basic",
	level: 65,

	attacks: [
		{
			name: { ja: "かえんひこう" },
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン1匹に40ダメージ。" },
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 50,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676453,
				tcgplayer: 608731,
			},
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676453 },
		},
	],
	rarity: "None",
	dexId: [6],
	suffix: "SP",
}

export default card

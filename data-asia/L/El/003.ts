import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "マスキッパ" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ドローアップ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札のエネルギーを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "はきだす" },
			damage: 20,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669141,
				tcgplayer: 608698,
			},
		},
	],
	rarity: "None",
	dexId: [455],
}

export default card

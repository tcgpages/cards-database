import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "カイロス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Basic",
	level: 32,

	attacks: [
		{
			name: { ja: "はさみとばす" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手と相手についているすべてのカードを、相手プレイヤーの手札にもどす。" },
		},
		{
			name: { ja: "ぶったぎる" },
			damage: "50+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手が「2進化ポケモン」なら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677529,
				tcgplayer: 607389,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677529 },
		},
	],
	rarity: "Common",
	dexId: [127],
}

export default card

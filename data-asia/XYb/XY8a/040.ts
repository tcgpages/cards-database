import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "フラベベ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 30,
	types: ["Fairy"],

	description: { ja: "気に入った 花を 見つけると 一生 その花と 暮らす。 風に 乗って 気ままに 漂う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねがいごと" },
			cost: ["Fairy"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563358,
				tcgplayer: 604005,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563358 },
		},
	],
	rarity: "Common",
	dexId: [669],
}

export default card

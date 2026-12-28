import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "コジョフー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "技を繰り出す スピードが 自慢。 たとえ パワーは 低くても 手数の 多さで カバーする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねまわる" },
			damage: 10,
			cost: ["Fighting"],
		},
		{
			name: { ja: "とびかかる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564109,
				tcgplayer: 603504,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564109 },
		},
	],
	rarity: "Common",
	dexId: [619],
}

export default card

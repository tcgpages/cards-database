import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "マクノシタ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "ふとい きのみきに ぶつかって からだを きたえる。すみかの そばは へしおられた きが たくさんある。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "パンチ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "つっぱり" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698700,
				tcgplayer: 606773,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698700,
				tcgplayer: 606773,
			},
		},
	],
	rarity: "Common",
	dexId: [296],
}

export default card

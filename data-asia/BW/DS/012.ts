import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "キバゴ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 40,
	types: ["Dragon"],

	description: { ja: "木の実を キバで 砕いて 食べる。 何回も 生え変わることで 強く 鋭い キバに なる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しんかのきざし" },
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札から「オノンド」を1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Metal"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569199,
				tcgplayer: 602833,
			},
		},
	],
	rarity: "None",
	dexId: [610],
}

export default card

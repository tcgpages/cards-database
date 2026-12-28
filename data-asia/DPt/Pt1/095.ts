import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "エレブー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "つよい でんきが だいこうぶつで おおきな はつでんしょ などに  しばしば あらわれる。" },
	stage: "Basic",
	level: 35,

	attacks: [
		{
			name: { ja: "でんきショック" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "かみなりパンチ" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。ウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678698,
				tcgplayer: 607086,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678698,
				tcgplayer: 607086,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [125],
}

export default card

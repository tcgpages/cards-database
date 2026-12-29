import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "モノズ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Dragon"],

	description: { ja: "まわりの 様子が わからないので 手当り次第に ぶつかっては 動くものに かみつき 食べまくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほえる" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。[バトル場に出すポケモンは相手が選ぶ。]" },
		},
		{
			name: { ja: "とびだしヘッド" },
			damage: 20,
			cost: ["Psychic", "Darkness"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562599,
				tcgplayer: 603274,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562599 },
		},
	],
	rarity: "Common",
	dexId: [633],
}

export default card

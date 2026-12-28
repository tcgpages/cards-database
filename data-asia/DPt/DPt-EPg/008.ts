import { Card } from "../../../interfaces"
import Set from "../DPt-EPg"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナ" },
	illustrator: "Yusuke Ishikawa",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "あばれもの ゆえ おいだされたが やぶれたせかいと いわれる ばしょで しずかに もとのせかいを みていた。" },
	stage: "Basic",
	level: 70,

	attacks: [
		{
			name: { ja: "ドラゴンクロー" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "りゅうのいぶき" },
			damage: 80,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+30" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 678505 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678505,
				tcgplayer: 609048,
			},
		},
	],
	rarity: "None",
	dexId: [487],
}

export default card

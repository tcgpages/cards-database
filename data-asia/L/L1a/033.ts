import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "デンリュウ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "シッポのさきが ひかりかがやく。 ひかりは はるか とおくまで とどき まよったものの みちしるべとなる。" },
	stage: "Stage2",
	evolveFrom: { ja: "モココ" },

	attacks: [
		{
			name: { ja: "アクセルボルト" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "自分の山札の基本エネルギーを2枚まで、自分のポケモン1匹につける。そして山札を切る。" },
		},
		{
			name: { ja: "かみなり" },
			damage: 80,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669947,
				tcgplayer: 608035,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669947,
				tcgplayer: 608106,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [181],
}

export default card

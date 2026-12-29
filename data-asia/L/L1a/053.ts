import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ハピナス" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "ハピナスが うんだ タマゴを ひとくちでも たべた ひとは だれにでも やさしく なれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラッキー" },

	attacks: [
		{
			name: { ja: "エナジーコネクター" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュのエネルギーを1枚、このポケモンにつける。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669967,
				tcgplayer: 608055,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669967 },
		},
	],
	rarity: "Uncommon",
	dexId: [242],
}

export default card

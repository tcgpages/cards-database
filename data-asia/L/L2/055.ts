import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ラッタ" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "ヒゲで バランスを とっている。 キバは どんどん のびるので なんでも かじって けずっている。" },
	stage: "Stage1",
	evolveFrom: { ja: "コラッタ" },

	attacks: [
		{
			name: { ja: "くいこむまえば" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージ。" },
		},
		{
			name: { ja: "かじりこわす" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669057,
				tcgplayer: 608849,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669057 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669057 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669057 },
		},
	],
	rarity: "Common",
	dexId: [20],
}

export default card

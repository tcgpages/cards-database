import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "アーボック" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "お腹の 模様が 怖い 顔に 見える。 弱い 敵は その模様を 見ただけで 逃げ出してしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "アーボ" },

	attacks: [
		{
			name: { ja: "いえき" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "次の自分の番の終わりまで、このワザを受けたポケモンが持つ特性はなくなる。" },
		},
		{
			name: { ja: "どくづき" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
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
				cardmarket: 564515,
				tcgplayer: 603103,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564515,
				tcgplayer: 603103,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [24],
}

export default card

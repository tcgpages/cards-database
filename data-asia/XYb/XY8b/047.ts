import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "フレフワン" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "においが 強すぎるため よほど 好きな トレーナーでなければ 連れて 歩くのは キツイのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "シュシュプ" },

	attacks: [
		{
			name: { ja: "ヘビーパフューム" },
			cost: ["Fairy"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。このこんらんでのせるダメカンの数は6個になる。" },
		},
		{
			name: { ja: "だきつく" },
			damage: 30,
			cost: ["Fairy"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563430,
				tcgplayer: 604061,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563430 },
		},
	],
	rarity: "Uncommon",
	dexId: [683],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "フレフワン" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "においが 強すぎるため よほど 好きな トレーナーでなければ 連れて 歩くのは キツイのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "シュシュプ" },

	attacks: [
		{
			name: { ja: "クラクラコロン" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンEX」なら、40ダメージを追加。" },
		},
		{
			name: { ja: "ようせいのかぜ" },
			damage: 40,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563461,
				tcgplayer: 605289,
			},
		},
	],
	rarity: "None",
	dexId: [683],
}

export default card

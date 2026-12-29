import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ガメノデス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "進化のとき ２匹の カメテテが ７匹に 分裂した ポケモン。 ７匹分の パワーで 戦う。" },
	stage: "Stage1",
	evolveFrom: { ja: "カメテテ" },

	attacks: [
		{
			name: { ja: "がんせきラッシュ" },
			damage: "30×",
			cost: ["Fighting", "Fighting"],
			effect: { ja: "自分の手札から闘エネルギーを好きなだけトラッシュし、トラッシュしたエネルギーの枚数×30ダメージ。" },
		},
		{
			name: { ja: "ロックスマッシュ" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564347,
				tcgplayer: 603327,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564347,
				tcgplayer: 603327,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [689],
}

export default card

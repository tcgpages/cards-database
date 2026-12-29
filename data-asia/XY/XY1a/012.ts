import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "マグカルゴ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "背中の 殻は 崩れやすいが ときどき 体内を 巡っている 高熱の 炎が 噴き出す。" },
	stage: "Stage1",
	evolveFrom: { ja: "マグマッグ" },

	attacks: [
		{
			name: { ja: "マグマントル" },
			damage: "30+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "のぞむなら、自分の山札を上から1枚トラッシュしてよい。その場合、トラッシュしたカードが炎エネルギーなら、50ダメージを追加。" },
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564502,
				tcgplayer: 603090,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564502,
				tcgplayer: 603090,
			},
		},
	],
	rarity: "Common",
	dexId: [219],
}

export default card

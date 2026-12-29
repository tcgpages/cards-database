import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "オオタチ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "母親は 細長い 体で 子供を 包みこみ 眠らせる。 速い 動きで 敵を 追いこむ。" },
	stage: "Stage1",
	evolveFrom: { ja: "オタチ" },

	attacks: [
		{
			name: { ja: "ここほれサーチ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から4枚見て、その中から2枚選び、手札に加える。残りのカードはトラッシュする。" },
		},
		{
			name: { ja: "たたきつける" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564371,
				tcgplayer: 603354,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564371 },
		},
	],
	rarity: "Common",
	dexId: [162],
}

export default card

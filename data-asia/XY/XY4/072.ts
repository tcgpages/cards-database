import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ドゴーム" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "思い切り 吸いこんだ 空気を 発達した 腹筋を 使って 吐き出すことで 大声を 出す。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴニョニョ" },

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "エナジープレス" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564030,
				tcgplayer: 603598,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564030 },
		},
	],
	rarity: "Common",
	dexId: [294],
}

export default card

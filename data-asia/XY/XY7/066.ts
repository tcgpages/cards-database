import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴンZ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "異次元空間を 自由に 移動できるように プログラムを 修正したが ミスした らしい。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポリゴン2" },

	attacks: [
		{
			name: { ja: "サイバークラッシュ" },
			cost: ["Colorless"],
			effect: { ja: "相手の場のポケモンについている特殊エネルギーをすべてトラッシュする。" },
		},
		{
			name: { ja: "スロービーム" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザに必要なエネルギーは、無エネルギー1個ぶん多くなる。" },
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
				cardmarket: 563578,
				tcgplayer: 603958,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563578 },
		},
	],
	rarity: "Uncommon",
	dexId: [474],
}

export default card

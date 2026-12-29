import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "カブトプス" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "細い 体で 素早く 泳ぐ。 捕らえた 獲物は カマで 切り裂き 体液を 吸っていたらしい。" },
	stage: "Stage1",
	evolveFrom: { ja: "カブト" },

	attacks: [
		{
			name: { ja: "すいつく" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "シザークロス" },
			damage: "80+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、60ダメージを追加。" },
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
				cardmarket: 562976,
				tcgplayer: 602918,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562976 },
		},
	],
	rarity: "Uncommon",
	dexId: [141],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ウソハチ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Fighting"],

	description: { ja: "いつも ないているように みえるが たいないの すいぶんを そとに だして ちょうせつしているのだ。" },
	stage: "Basic",
	level: 6,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「ウソッキー」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "うそなき" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手プレイヤーは、手札から「トレーナー」を出して使えず、自分が受けるワザによるダメージは、「-30」される。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699353 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 699353 },
		},
	],
	rarity: "Uncommon",
	dexId: [438],
}

export default card

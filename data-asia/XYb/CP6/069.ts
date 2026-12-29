import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン" },
	illustrator: "Tomoaki Imakuni",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "最高の 科学力を つかい ついに 人工の ポケモンを つくることに 成功した。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "テクスチャー3" },
			cost: ["Colorless"],
			effect: {
				ja: "草\n炎\n水\n雷\n超\n闘\n悪\n鋼\n妖\n竜の中からタイプを1つ選ぶ。次の自分の番の終わりまで、このワザを受けたポケモンの弱点は選ばれたタイプになる。［弱点は「×2」でダメージ計算をする。］",
			},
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
				cardmarket: 562525,
				tcgplayer: 606151,
			},
		},
	],
	rarity: "Common",
	dexId: [137],
}

export default card

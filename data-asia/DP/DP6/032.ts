import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガー" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴースト" },
	level: 43,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しのせんこく" },
			effect: { ja: "相手の番に、ワザのダメージで、このポケモンの残りHPがなくなったとき、1回使える。コインを1回投げオモテなら、そのワザを使ったポケモンをきぜつさせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "シャドールーム" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン1匹に、ダメージカウンターを3個のせる。そのポケモンがポケパワーを持っているなら、さらにダメージカウンターを3個のせる。" },
		},
		{
			name: { ja: "ポルターガイスト" },
			damage: "30×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の手札を見て、その中の「トレーナーのカード」の枚数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+30" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690591 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 690591 },
		},
	],
	rarity: "Rare",
	dexId: [94],
}

export default card

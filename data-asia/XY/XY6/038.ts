import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "トゲキッス" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 140,
	types: ["Fairy"],

	description: { ja: "お互いの 存在を 認め合い 無駄に 争わない 人のために さまざまな 恵みを 分け与える。" },
	stage: "Stage2",
	evolveFrom: { ja: "トゲチック" },

	attacks: [
		{
			name: { ja: "パワフルビンタ" },
			damage: "50×",
			cost: ["Colorless"],
			effect: { ja: "このポケモンについているエネルギーの数ぶんコインを投げ、オモテの数×50ダメージ。" },
		},
		{
			name: { ja: "はどうだん" },
			damage: 70,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563647,
				tcgplayer: 603876,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563647 },
		},
	],
	rarity: "Uncommon",
	dexId: [468],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "hatachu",
	category: "Pokemon",
	hp: 160,
	types: ["Fire"],

	description: { ja: "苦しい 戦いを 経験した リザードンほど 炎の 温度が 高くなると 言われている。" },
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },

	attacks: [
		{
			name: { ja: "ばくれつだん" },
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモンを2匹選び、それぞれに40ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "バーンアウト" },
			damage: 150,
			cost: ["Fire", "Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568548,
				tcgplayer: 601575,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568548,
				tcgplayer: 601575,
			},
		},
	],
	rarity: "Rare",
	dexId: [6],
}

export default card

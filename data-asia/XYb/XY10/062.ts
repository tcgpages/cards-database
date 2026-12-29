import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "バクオング" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "戦いのときに 出す うなり声は まるで 地震の ように 地面を グラグラと 揺らす。" },
	stage: "Stage2",
	evolveFrom: { ja: "ドゴーム" },

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "80+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
		{
			name: { ja: "だいそうおん" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番の終わりに、このワザを受けたポケモンと、ついているカードをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563004,
				tcgplayer: 602946,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563004 },
		},
	],
	rarity: "Uncommon",
	dexId: [295],
}

export default card

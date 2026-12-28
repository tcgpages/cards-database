import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ハーデリア" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "トレーナーを 助けながら 他の ポケモンの 世話もする とても 忠実な ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨーテリー" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "とっしん" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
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
				cardmarket: 568500,
				tcgplayer: 601617,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568500,
				tcgplayer: 601617,
			},
		},
	],
	rarity: "Common",
	dexId: [507],
}

export default card

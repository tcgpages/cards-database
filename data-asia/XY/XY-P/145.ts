import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ラティアス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "テレパシーで 人間と 気持ちを 通わせる。光を 屈折させる 羽毛で 別の 姿に 変わる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねんどうだん" },
			damage: 20,
			cost: ["Psychic"],
		},
		{
			name: { ja: "サイコプリズム" },
			damage: "60+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602050,
				cardmarket: 553444,
			},
		},
	],
	rarity: "Promo",
	dexId: [380],
}

export default card

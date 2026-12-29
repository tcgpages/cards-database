import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "リザードが 暮らす 岩山を 夜中に 見上げると しっぽの 炎が 星のように 見える。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },

	attacks: [
		{
			name: { ja: "ほのお" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "いかりのツメ" },
			damage: "50+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568547,
				tcgplayer: 601550,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568547,
				tcgplayer: 601550,
			},
		},
	],
	rarity: "Common",
	dexId: [5],
}

export default card

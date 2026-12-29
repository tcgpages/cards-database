import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "エアームド" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "頑丈で 重そうな 鉄の 体だが 薄くて 軽いので 時速３００キロで とべる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きんぞくおん" },
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "スピードスター" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、弱点・抵抗力と、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568487,
				tcgplayer: 601629,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568487,
				tcgplayer: 601629,
			},
		},
	],
	rarity: "Common",
	dexId: [227],
}

export default card

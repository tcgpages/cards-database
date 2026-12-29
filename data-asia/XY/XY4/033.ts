import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガーEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "シャドーアタック" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、ダメカンを3個のせる。" },
		},
		{
			name: { ja: "やみのかいろう" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563991 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563991 },
		},
	],
	rarity: "Double rare",
	dexId: [94],
}

export default card

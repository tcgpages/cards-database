import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "レックウザ&デオキシスLEGEND" },
	illustrator: "Shinji Higuchi & Sachiko Eba",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless", "Psychic"],
	stage: "Basic",
	suffix: "Legend",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "うちゅうウイルス" },
			effect: { ja: "このポケモンがワザのダメージで、相手のポケモンをきぜつさせたなら、自分がサイドをとるとき、さらにサイドを1枚とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "オゾンクライマックス" },
			damage: 150,
			cost: ["Fire", "Fire", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }, { type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668859,
				tcgplayer: 608450,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668859,
				tcgplayer: 608450,
			},
		},
	],
	rarity: "LEGEND",
	dexId: [384, 386],
}

export default card

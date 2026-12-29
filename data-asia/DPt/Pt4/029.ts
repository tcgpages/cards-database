import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "うちゅうが まだ ない ころに さいしょに うまれた ポケモンと しんわの なかで かたられている。" },
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "スピードウェーブ" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676162,
				tcgplayer: 607646,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676162,
				tcgplayer: 607646,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [493],
}

export default card

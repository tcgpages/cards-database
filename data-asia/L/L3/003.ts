import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ウツボット" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "たくさんの エサを とかした ようかいえきは あまさが まして もっと エサを あつめやすくなる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ウツドン" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "からまるつる" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のバトルポケモンの「にげるエネルギー」は、2個ぶん多くなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ドレインアシッド" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとやけどにする。このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668787,
				tcgplayer: 608379,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668787 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668787 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668787 },
		},
	],
	rarity: "Holo Rare",
	dexId: [71],
}

export default card

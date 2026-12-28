import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ププリン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 30,
	types: ["Colorless"],

	description: { ja: "だんりょくせい あふれる からだの もちぬしで どこでも どんなときでも はずんでいる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "てんしのねがお" },
			effect: { ja: "このポケモンは、ねむりならワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "らくがき" },
			cost: [],
			effect: { ja: "このポケモンをねむりにする。次の相手の番、このワザを受けた相手のバトルポケモンのワザに必要なエネルギーは、無1個ぶん多くなる。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670043,
				tcgplayer: 608285,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670043,
				tcgplayer: 608356,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [174],
}

export default card

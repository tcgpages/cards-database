import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ピィ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 30,
	types: ["Colorless"],

	description: { ja: "おほしさまのような シルエット。 そのすがたから ながれぼしにのって やってくると しんじられている。" },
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
			name: { ja: "ピピピ" },
			cost: [],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、山札からカードを6枚引く。このポケモンをねむりにする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669963,
				tcgplayer: 608051,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669963,
				tcgplayer: 608146,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [173],
}

export default card

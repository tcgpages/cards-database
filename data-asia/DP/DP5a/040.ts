import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ユクシー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	level: 55,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "セットアップ" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分の手札が7枚になるように、自分の山札からカードを引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコリストア" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、自分と自分についているすべてのカードを、好きな順番にして、自分の山札の一番下にもどしてよい。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698489,
				tcgplayer: 606941,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698489,
				tcgplayer: 606941,
			},
		},
	],
	rarity: "Rare",
	dexId: [480],
}

export default card

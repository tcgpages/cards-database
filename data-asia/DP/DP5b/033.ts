import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "アグノム" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	level: 55,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "タイムウォーク" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。ウラになっている自分のサイドのオモテをすべて見て、ウラにもどす。のぞむなら、その中の「ポケモン」を1枚、相手プレイヤーに見せてから、手札に加えてよい。手札に加えた場合、自分の手札を1枚、ウラにして自分のサイドにおく。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "とじこめる" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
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
				cardmarket: 698389,
				tcgplayer: 606950,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698389,
				tcgplayer: 606950,
			},
		},
	],
	rarity: "Rare",
	dexId: [482],
}

export default card

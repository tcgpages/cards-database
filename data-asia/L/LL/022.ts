import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ミカルゲ" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "どろどろうずまき" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。相手は手札をすべて山札にもどし、山札を切る。その後、相手は山札からカードを6枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "いろおに" },
			cost: ["Psychic"],
			effect: { ja: "草\n炎\n水\n雷\n超\n闘\n悪\n鋼\n無の中から1つを選び、選ばれたタイプの相手のポケモン全員に、ダメカンをそれぞれ1個ずつのせる。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668956,
				tcgplayer: 608641,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [442],
}

export default card

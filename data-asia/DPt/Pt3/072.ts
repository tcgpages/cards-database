import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ドードリオ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ドードー" },
	level: 32,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "がんがんドロー" },
			effect: { ja: "自分の番に1回使える。自分の山札からカードを1枚引く。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ドリルくちばし" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677623,
				tcgplayer: 607417,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677623,
				tcgplayer: 607417,
			},
		},
	],
	rarity: "Rare",
	dexId: [85],
}

export default card

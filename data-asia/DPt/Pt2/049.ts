import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "プテラGL" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",
	level: 62,

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを2枚引く。" },
		},
		{
			name: { ja: "げんしのいぶき" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、手札から「ポケモンのカード」を出すことによる進化・レベルアップができない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678129,
				tcgplayer: 607206,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678129,
				tcgplayer: 607206,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [142],
	suffix: "SP",
}

export default card

import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "アメモース" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "アメタマ" },
	level: 36,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "いかくのもよう" },
			effect: { ja: "相手のワザのダメージは、このポケモンがバトル場にいるかぎり、すべて「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "すいすいアタック" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "自分の山札からカードを2枚引く。" },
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
				cardmarket: 677535,
				tcgplayer: 607455,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677535 },
		},
	],
	rarity: "Uncommon",
	dexId: [284],
}

export default card

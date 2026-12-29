import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ウツドン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "ようかいえきの ききめを なくす えきたいも ぶんぴつ しているので じぶんは とけたり しないのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "マダツボミ" },

	attacks: [
		{
			name: { ja: "どくのこな" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "ねらってとかす" },
			damage: 10,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手の手札を見て、その中のカードを1枚トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668786,
				tcgplayer: 608378,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668786 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668786 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668786 },
		},
	],
	rarity: "Uncommon",
	dexId: [70],
}

export default card

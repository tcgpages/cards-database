import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 160,
	types: ["Fire"],

	description: { ja: "どんなことがあっても ふたりの きずながあれば 乗り越えられる。 これからも ずっと ずっと。" },
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },

	attacks: [
		{
			name: { ja: "おもいだす" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンが進化前に持っていたワザを1つ選び、このワザとして使う。" },
		},
		{
			name: { ja: "かえんばく" },
			damage: 130,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「かえんばく」が使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563120,
				tcgplayer: 605453,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [6],
}

export default card

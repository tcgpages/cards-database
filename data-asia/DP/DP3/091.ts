import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "カモネギ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "クキが なくなると いきていけない。 だから クキを ねらう あいてとは いのちがけで たたかうのだ。" },
	stage: "Basic",
	level: 26,

	attacks: [
		{
			name: { ja: "つるぎのまい" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、自分が使う「ネギでたたく」のダメージは「60」になる。" },
		},
		{
			name: { ja: "ネギでたたく" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、自分は「ネギでたたく」を使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698874,
				tcgplayer: 605912,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698874,
				tcgplayer: 605912,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [83],
}

export default card

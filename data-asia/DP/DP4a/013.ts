import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ヤドラン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ぼんやりしている ヤドランだが シェルダーが つよく しっぽを かむとき なにかが ひらめくらしい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },
	level: 39,

	attacks: [
		{
			name: { ja: "ドわすれ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のワザを1つ選ぶ。次の相手の番、このワザを受けた相手は、そのワザを使えない。" },
		},
		{
			name: { ja: "しねんのずつき" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698673 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698673,
				tcgplayer: 606793,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [80],
}

export default card

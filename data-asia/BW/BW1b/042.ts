import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ヨーテリー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "顔を おおう 長い 毛は 優れた レーダー。 周囲の 様子を 敏感に 察知する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569976,
				tcgplayer: 600865,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569976,
				tcgplayer: 600865,
			},
		},
	],
	rarity: "Common",
	dexId: [506],
}

export default card

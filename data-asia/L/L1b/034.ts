import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ズバット" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "くらいところも とびまわれるのは ちょうおんぱを だして まわりの じょうきょうを しらべるからだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かっくう" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダブルショット" },
			cost: ["Psychic"],
			effect: { ja: "相手のベンチポケモン2匹に、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670027,
				tcgplayer: 608269,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670027,
				tcgplayer: 608340,
			},
		},
	],
	rarity: "Common",
	dexId: [41],
}

export default card

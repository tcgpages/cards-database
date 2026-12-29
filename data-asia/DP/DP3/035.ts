import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ウパー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "つめたい みずの なかで くらす。 みずぞこの どろに からだを はんぶん うずめて ねむる。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "あくび" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "みずとばし" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン1匹に、弱点・抵抗力に関係なく、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698803,
				tcgplayer: 605998,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698803,
				tcgplayer: 605998,
			},
		},
	],
	rarity: "Common",
	dexId: [194],
}

export default card

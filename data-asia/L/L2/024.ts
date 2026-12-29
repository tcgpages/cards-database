import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "エーフィ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "ぜんしんの こまかな たいもうで くうきの ながれを かんじとり あいての こうどうを よそくする。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "たいようのあんじ" },
			cost: ["Psychic"],
			effect: { ja: "自分のポケモンにのっているダメカンを4個まで選び、相手のポケモンに好きなようにのせ替える。" },
		},
		{
			name: { ja: "サイケこうせん" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669024,
				tcgplayer: 608818,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669024 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669024 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669024 },
		},
	],
	rarity: "Holo Rare",
	dexId: [196],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ハーデリア" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "トレーナーの 指示に 忠実。 大昔から ポケモンを 育てる トレーナーの 手伝いを してきた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨーテリー" },

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札を3枚引く。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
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
				cardmarket: 569977,
				tcgplayer: 600859,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569977,
				tcgplayer: 600859,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [507],
}

export default card

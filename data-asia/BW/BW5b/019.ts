import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ゴチム" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "ポケモンや トレーナーを じっと 観察する。 ゴチムにしか 見えない なにかを 見つめているらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みらいよち" },
			cost: ["Psychic"],
			effect: { ja: "自分の山札を上から5枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569093,
				tcgplayer: 601498,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569093 },
		},
	],
	rarity: "Common",
	dexId: [574],
}

export default card

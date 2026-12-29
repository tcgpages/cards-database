import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ゴースト" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ゴース" },
	level: 35,

	attacks: [
		{
			name: { ja: "スモッグ" },
			cost: [],
			effect: { ja: "相手をどくにする。" },
		},
		{
			name: { ja: "デスチャージ" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "のぞむなら、相手のトラッシュの「トレーナーのカード」を3枚まで選び、相手の手札に加えてよい。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690590,
				tcgplayer: 608163,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690590,
				tcgplayer: 608163,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [93],
}

export default card

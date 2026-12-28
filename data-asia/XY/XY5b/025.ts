import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "トドグラー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "まるければ モンスターボールでも タマザラシでも 鼻の上に 乗せて 自由自在に くるくる 回すぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマザラシ" },

	attacks: [
		{
			name: { ja: "いてつくずつき" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "オーロラビーム" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563779,
				tcgplayer: 603781,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563779,
				tcgplayer: 603781,
			},
		},
	],
	rarity: "Common",
	dexId: [364],
}

export default card

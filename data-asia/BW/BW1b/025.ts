import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ユニラン" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 30,
	types: ["Psychic"],

	description: { ja: "特殊な 液体で 体が 包まれているため どんな 環境でも 生きられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ばいよう" },
			cost: ["Psychic"],
			effect: { ja: "自分の山札から「ユニラン」を1枚選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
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
				cardmarket: 569959,
				tcgplayer: 600888,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569959,
				tcgplayer: 600888,
			},
		},
	],
	rarity: "Common",
	dexId: [577],
}

export default card

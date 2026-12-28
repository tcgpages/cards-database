import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "サマヨール" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "さ迷っている 人魂を 見つけ からっぽの 体内に 吸い込む。 吸い込まれて どうなるかは ナゾ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨマワル" },

	attacks: [
		{
			name: { ja: "おどろかす" },
			cost: ["Psychic"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "サイコショット" },
			damage: 40,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568472,
				tcgplayer: 601663,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568472,
				tcgplayer: 601663,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [356],
}

export default card

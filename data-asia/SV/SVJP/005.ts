import { Card } from "../../../interfaces"
import Set from "../SVJP"

const card: Card = {
	set: Set,
	name: { ja: "セゴール" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "まわりの 空気を 凍らせて 氷のマスクで 顔を 守り 背びれを 氷の剣に 変える。" },
	stage: "Stage1",
	evolveFrom: { ja: "セビエ" },

	attacks: [
		{
			name: { ja: "するどいひれ" },
			damage: 40,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "フロストスマッシュ" },
			damage: 80,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770908,
				tcgplayer: 588616,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [997],
}

export default card

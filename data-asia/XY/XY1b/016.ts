import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "シェルダー" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "硬い 殻は どんな 攻撃も 跳ね返す。 開いたときに 中を 攻撃されると 弱い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564443,
				tcgplayer: 603189,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564443,
				tcgplayer: 603189,
			},
		},
	],
	rarity: "Common",
	dexId: [90],
}

export default card

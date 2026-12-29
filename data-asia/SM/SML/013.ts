import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "コダック" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "念力を 使うと 頭痛が するので 普段は なるべく 何も しないで ボーっと 過ごしているよ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつう" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564707,
				tcgplayer: 596495,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [54],
}

export default card

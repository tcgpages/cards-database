import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "コダック" },
	illustrator: "Framestore",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "念力を 使うと 頭痛が するので 普段は なるべく 何も しないで ボーっと 過ごしているよ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パニくる" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "このポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596449 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [54],
}

export default card

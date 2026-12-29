import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "サシカマス" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "鋭く 尖った 顎が 自慢。 少しでも 動くものを 見つけると 一直線に 突撃する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570208 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [846],
}

export default card

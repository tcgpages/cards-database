import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "カブルモ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "チョボマキを 襲っているときに 電気エネルギーを 浴びると なぜだか 進化 してしまうのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567518,
				tcgplayer: 602741,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567518,
				tcgplayer: 602741,
			},
		},
	],
	rarity: "Common",
	dexId: [588],
}

export default card

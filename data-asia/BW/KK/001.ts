import { Card } from "../../../interfaces"
import Set from "../KK"

const card: Card = {
	set: Set,
	name: { ja: "ゼニガメ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "甲羅に 閉じこもり 身を守る。 相手の すきを 見逃さず 水を 吹き出して 反撃する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あわ" },
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "みずでっぽう" },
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
			thirdParty: {
				tcgplayer: 604730,
				cardmarket: 567494,
			},
		},
	],
	rarity: "None",
	dexId: [7],
}

export default card

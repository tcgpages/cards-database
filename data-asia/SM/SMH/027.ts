import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ホエルコ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "人を 驚かせるのが 好き。 海水を 飲み込んで ボールの ように ふくらみ 弾んで 遊ぶ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねる" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "なみのり" },
			damage: 70,
			cost: ["Water", "Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564905,
				tcgplayer: 599242,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [320],
}

export default card

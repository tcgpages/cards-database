import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドスV" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "いきりたつ" },
			damage: "20×",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×20ダメージ。" },
		},
		{
			name: { ja: "ヘビーストーム" },
			damage: 180,
			cost: ["Water", "Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569482 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [130],
}

export default card

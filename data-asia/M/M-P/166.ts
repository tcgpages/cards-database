import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴビット" },
	illustrator: "Satoshi Ito",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "古代人が しもべに するため 粘土を こねて こしらえたらしいが エネルギー源は 不明だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なぐる" },
			damage: 50,
			cost: ["Psychic", "Psychic"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735439 },
		},
	],
	regulationMark: "J",
	rarity: "Promo",
	dexId: [622],
}

export default card

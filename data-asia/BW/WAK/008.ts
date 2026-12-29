import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ビクティニ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "ビクティニが 無限に 生みだす エネルギーを わけあたえてもらうと 全身に パワーが あふれだす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "Vフレイム" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567910 },
		},
	],
	rarity: "None",
	dexId: [494],
}

export default card
